import React, { useState, useMemo, useEffect, useRef } from "react";
import { MarkedDaysMap, RecurrenceOptions } from "./types";
import {
  useCalendarStore,
} from "./store/useCalendarStore";
import { generateYearData } from "./utils/calendarHelper";
import { calculateRecurringDays } from "./utils/recurrenceHelper";
import { removeDayMark, removeSeriesMarks } from "./utils/markOperations";
import { getMonthNames } from "./utils/i18n";
import { monthIndexFromName } from "./utils/monthIndex";
import { ControlToolbar } from "./components/ControlToolbar";
import { CalendarCanvas } from "./components/CalendarCanvas";
import { DayColorModal } from "./components/DayColorModal";
import { HolidaysModal } from "./components/HolidaysModal";
import { Info, CheckCircle2, AlertCircle } from "lucide-react";

export default function App() {
  const { year, weekStart, markedDays, setMarkedDays, monthRange, locale, palette } =
    useCalendarStore();

  const [isHolidaysModalOpen, setIsHolidaysModalOpen] =
    useState<boolean>(false);
  const [activeDayModal, setActiveDayModal] = useState<{
    dayKey: string;
    dayNumber: number;
    monthName: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);
  const closedByPopRef = useRef(false);
  const anyModalOpen = Boolean(activeDayModal) || isHolidaysModalOpen;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }

      const isModifier = e.ctrlKey || e.metaKey;
      if (!isModifier) return;

      if (e.key.toLowerCase() === "z") {
        if (e.shiftKey) {
          e.preventDefault();
          useCalendarStore.temporal.getState().redo();
        } else {
          e.preventDefault();
          useCalendarStore.temporal.getState().undo();
        }
      } else if (e.key.toLowerCase() === "y") {
        e.preventDefault();
        useCalendarStore.temporal.getState().redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!anyModalOpen) return;

    closedByPopRef.current = false;
    window.history.pushState({ printCalendarModal: true }, "");

    const handlePopState = () => {
      closedByPopRef.current = true;
      setActiveDayModal(null);
      setIsHolidaysModalOpen(false);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      if (!closedByPopRef.current && window.history.state?.printCalendarModal) {
        window.history.back();
      }
    };
  }, [anyModalOpen]);

  const monthsData = useMemo(() => {
    return generateYearData(year, weekStart, locale);
  }, [year, weekStart, locale]);

  const visibleMonthsData = useMemo(() => {
    return monthsData.filter((m) => {
      const monthNum = m.monthIndex + 1;
      return monthNum >= monthRange.start && monthNum <= monthRange.end;
    });
  }, [monthsData, monthRange.start, monthRange.end]);

  const showToast = (
    text: string,
    type: "success" | "info" | "error" = "info",
  ) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage((current) => (current?.text === text ? null : current));
    }, 4500);
  };

  const handlePositionAdjustmentNotification = (
    numPos: string,
    notePos: string,
  ) => {
    let message = "";
    if (numPos === "top-right") {
      message += "Número de día movido a superior derecha. ";
    }
    if (notePos === "bottom-left") {
      message += "Nota movida a inferior izquierda. ";
    }
    if (message) {
      showToast(
        `${message}Los festivos o etiquetas ocupan la fila central.`,
        "info",
      );
    }
  };

  const handleOpenDayModal = (
    dayKey: string,
    dayNumber: number,
    monthName: string,
  ) => {
    setActiveDayModal({ dayKey, dayNumber, monthName });
  };

  const handleConfirmMarkDay = (
    color: string,
    label?: string,
    note?: string,
    recurrence?: RecurrenceOptions,
  ) => {
    if (!activeDayModal) return;
    const { dayKey, dayNumber, monthName } = activeDayModal;
    const monthNames = getMonthNames(locale);
    const monthIndex = monthIndexFromName(monthName, monthNames);

    if (recurrence && recurrence.pattern !== "none" && monthIndex !== null) {
      const seriesId = `series_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const targetKeys = calculateRecurringDays(
        year,
        monthIndex,
        dayNumber,
        recurrence,
        markedDays,
      );

      setMarkedDays(
        (prev) => {
          const updates: MarkedDaysMap = {};
          for (const key of targetKeys) {
            const existing = prev[key];
            const nextLabel =
              label !== undefined
                ? label.trim() !== ""
                  ? label.trim()
                  : undefined
                : existing?.label;
            const nextNote =
              note !== undefined
                ? note.trim() !== ""
                  ? note.trim()
                  : undefined
                : existing?.note;

            updates[key] = {
              color,
              label: nextLabel,
              note: nextNote,
              seriesId,
              isHoliday: existing?.isHoliday,
            };
          }

          return {
            ...prev,
            ...updates,
          };
        },
        handlePositionAdjustmentNotification,
      );

      showToast(`Se han marcado ${targetKeys.length} días`, "success");
      setActiveDayModal(null);
    } else {
      setMarkedDays(
        (prev) => {
          const existing = prev[dayKey];
          const nextLabel =
            label !== undefined
              ? label.trim() !== ""
                ? label.trim()
                : undefined
              : existing?.label;
          const nextNote =
            note !== undefined
              ? note.trim() !== ""
                ? note.trim()
                : undefined
              : existing?.note;

          return {
            ...prev,
            [dayKey]: {
              color,
              label: nextLabel,
              note: nextNote,
              isHoliday: existing?.isHoliday,
            },
          };
        },
        handlePositionAdjustmentNotification,
      );

      showToast(`Día ${dayNumber} de ${monthName} guardado`, "success");
      setActiveDayModal(null);
    }
  };

  const handleRemoveMarkDay = () => {
    if (!activeDayModal) return;
    const { dayKey, dayNumber } = activeDayModal;

    setMarkedDays((prev) => removeDayMark(prev, dayKey));

    showToast(`Marca del día ${dayNumber} eliminada`, "info");
    setActiveDayModal(null);
  };

  const handleRemoveSeries = (seriesId: string) => {
    let finalCount = 0;
    setMarkedDays((prev) => {
      const result = removeSeriesMarks(prev, seriesId);
      finalCount = result.removedCount;
      return result.markedDays;
    });
    showToast(`Serie eliminada (${finalCount} días)`, "info");
    setActiveDayModal(null);
  };

  const handleClearSelectedDays = () => {
    setMarkedDays({});
    showToast("Todas las fechas marcadas han sido eliminadas", "info");
  };

  const handleApplyHolidays = (
    holidaysMap: MarkedDaysMap,
    append: boolean,
    countryLabel: string,
    count: number,
  ) => {
    setMarkedDays(
      (prev) => (append ? { ...prev, ...holidaysMap } : holidaysMap),
      handlePositionAdjustmentNotification,
    );

    showToast(
      `Se han cargado ${count} días festivos de ${countryLabel} en el calendario`,
      "success",
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      data-theme={palette === 'nocturno' ? 'dark' : 'light'}
      className={`min-h-screen md:h-screen flex flex-col md:flex-row ${
        palette === 'nocturno' ? 'bg-slate-900' : 'bg-slate-100'
      } selection:bg-blue-100 relative overflow-x-hidden md:overflow-hidden print:h-auto print:overflow-visible`}
    >
      {/* Área Principal de Visualización del Calendario */}
      <main
        inert={anyModalOpen || undefined}
        className="flex-1 min-w-0 flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 print:p-0 print:w-full print:overflow-visible overflow-auto"
      >
        <CalendarCanvas
          months={visibleMonthsData}
          onSelectDay={handleOpenDayModal}
        />

        {/* Guía rápida inferior (no-print) */}
        <footer className={`no-print w-full max-w-280 text-center text-xs flex flex-col sm:flex-row items-center justify-between gap-2 font-medium ${
          palette === "nocturno" ? "app-footer-dark" : "app-footer-light"
        }`}>
          <div className="flex items-center gap-1.5">
            <Info className={`size-3.5 sm:size-4 shrink-0 ${palette === "nocturno" ? "text-slate-300" : "text-slate-600"}`} />
            <span className="text-[clamp(9.5px,2.2vw,12px)]">
              Haz clic en cualquier día para elegir su color o usa «Festivos
              Oficiales (API)» para cargar festivos nacionales y autonómicos.
            </span>
          </div>
          <div>
            <span className="text-[clamp(9.5px,2.2vw,12px)]">
              Diseñado para hoja A4 horizontal (297 × 210 mm) · Año {year}
            </span>
          </div>
        </footer>
      </main>

      <ControlToolbar
        onPrint={handlePrint}
        onClearSelectedDays={handleClearSelectedDays}
        onOpenHolidaysModal={() => setIsHolidaysModalOpen(true)}
        onShowToast={showToast}
        inertBackground={anyModalOpen}
      />

      {/* Modal para cargar festivos desde API externa */}
      <HolidaysModal
        isOpen={isHolidaysModalOpen}
        year={year}
        onClose={() => setIsHolidaysModalOpen(false)}
        onApplyHolidays={handleApplyHolidays}
      />

      {/* Modal para elegir color del día antes de confirmar */}
      {activeDayModal && (
        <DayColorModal
          isOpen={Boolean(activeDayModal)}
          dayNumber={activeDayModal.dayNumber}
          monthName={activeDayModal.monthName}
          year={year}
          currentMark={markedDays[activeDayModal.dayKey]}
          onConfirm={handleConfirmMarkDay}
          onRemove={handleRemoveMarkDay}
          onRemoveSeries={handleRemoveSeries}
          onClose={() => setActiveDayModal(null)}
        />
      )}

      {/* Toast Notification with DaisyUI toast + alert */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="toast toast-end toast-bottom z-50 no-print"
        >
          <div
            className={`alert text-xs font-semibold py-2 px-4 shadow-xl border ${
              toastMessage.type === "success"
                ? "alert-success text-white"
                : toastMessage.type === "error"
                  ? "alert-error text-white"
                  : "alert-neutral text-white"
            }`}
          >
            {toastMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-white shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}
    </div>
  );
}
