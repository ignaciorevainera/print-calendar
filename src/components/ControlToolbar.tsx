import React, { useState, useEffect, useRef } from 'react';
import { PaletteKey, FontFamilyKey, LayoutType, DayNumberSize, DayTextSize, HeaderTitleSize, MonthTitleSize, CalendarLocale, SIZE_OPTIONS } from '../types';
import { useCalendarStore, hasHolidayOrLabelMarked } from '../store/useCalendarStore';
import { DayPositionPicker } from './DayPositionPicker';
import { MIDDLE_POSITIONS } from '../utils/dayPosition';
import { LOCALE_OPTIONS, getMonthNames } from '../utils/i18n';
import { 
  Printer, 
  Palette, 
  CalendarDays, 
  Sparkles, 
  Eraser, 
  Globe2, 
  SlidersHorizontal,
  RotateCcw,
  Undo2,
  Redo2,
  Bold
} from 'lucide-react';

interface ControlToolbarProps {
  onPrint: () => void;
  onClearSelectedDays: () => void;
  onOpenHolidaysModal: () => void;
  onShowToast?: (text: string, type?: 'success' | 'info' | 'error') => void;
  inertBackground?: boolean;
}

const BG_PRESET_COLORS = [
  { name: 'Blanco', hex: '#ffffff' },
  { name: 'Crema', hex: '#fefce8' },
  { name: 'Menta', hex: '#f0fdf4' },
  { name: 'Lavanda', hex: '#faf5ff' },
  { name: 'Hielo', hex: '#f0f9ff' },
  { name: 'Gris', hex: '#f1f5f9' },
  { name: 'Oscuro', hex: '#1e293b' }
];

export const ControlToolbar: React.FC<ControlToolbarProps> = ({
  onPrint,
  onClearSelectedDays,
  onOpenHolidaysModal,
  onShowToast,
  inertBackground = false,
}) => {
  const {
    year,
    setYear,
    palette,
    setPalette,
    fontFamily,
    setFontFamily,
    subtitle,
    setSubtitle,
    weekStart,
    setWeekStart,
    highlightWeekends,
    setHighlightWeekends,
    layout,
    setLayout,
    headerTitleSize,
    setHeaderTitleSize,
    monthTitleSize,
    setMonthTitleSize,
    dayNumberSize,
    setDayNumberSize,
    dayTextSize,
    setDayTextSize,
    dayNumberPosition,
    setDayNumberPosition,
    dayNotePosition,
    setDayNotePosition,
    monthRange,
    setMonthRange,
    markedDays,
    locale,
    setLocale,
    showPageNumber,
    setShowPageNumber,
    calendarBgColor,
    setCalendarBgColor
  } = useCalendarStore();

  const dayNoteBold = useCalendarStore((state) => state.dayNoteBold);
  const setDayNoteBold = useCalendarStore((state) => state.setDayNoteBold);

  const monthLabels = getMonthNames(locale);

  const temporalStore = useCalendarStore.temporal;
  const canUndo = React.useSyncExternalStore(
    temporalStore.subscribe,
    () => temporalStore.getState().pastStates.length > 0
  );
  const canRedo = React.useSyncExternalStore(
    temporalStore.subscribe,
    () => temporalStore.getState().futureStates.length > 0
  );
  const undo = () => temporalStore.getState().undo();
  const redo = () => temporalStore.getState().redo();

  const selectedCount = Object.keys(markedDays).length;
  const hasHolidaysOrLabels = hasHolidayOrLabelMarked(markedDays);

  const visibleMonthsCount = monthRange.end - monthRange.start + 1;
  let chunkSize = 12;
  if (layout === 'semestral') chunkSize = 6;
  if (layout === 'trimestral') chunkSize = 3;
  if (layout === 'mensual') chunkSize = 1;
  const isSinglePage = Math.ceil(visibleMonthsCount / chunkSize) === 1;

  const [tempYear, setTempYear] = useState<string>(String(year));
  const [width, setWidth] = useState<number>(360);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [armClear, setArmClear] = useState<boolean>(false);
  const armClearTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (armClearTimer.current !== null) window.clearTimeout(armClearTimer.current);
    };
  }, []);

  useEffect(() => {
    if (selectedCount === 0) setArmClear(false);
  }, [selectedCount]);

  const startDragging = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const originalCursor = document.body.style.cursor;
    const originalUserSelect = document.body.style.userSelect;

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = window.innerWidth - e.clientX;
      const clampedWidth = Math.max(360, Math.min(600, newWidth));
      setWidth(clampedWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.body.style.cursor = originalCursor;
      document.body.style.userSelect = originalUserSelect;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  useEffect(() => {
    setTempYear(String(year));
  }, [year]);

  const handleYearCommit = () => {
    const trimmed = tempYear.trim();
    const parsed = parseInt(trimmed, 10);
    if (isNaN(parsed) || trimmed.length < 4) {
      setTempYear(String(year));
      return;
    }
    const validYear = Math.min(2100, Math.max(1900, parsed));
    setYear(validYear);
    setTempYear(String(validYear));
  };

  const handleClearClick = () => {
    if (!armClear) {
      setArmClear(true);
      if (armClearTimer.current !== null) window.clearTimeout(armClearTimer.current);
      armClearTimer.current = window.setTimeout(() => setArmClear(false), 4000);
      return;
    }
    if (armClearTimer.current !== null) window.clearTimeout(armClearTimer.current);
    setArmClear(false);
    onClearSelectedDays();
  };

  return (
    <aside
      style={{ "--sidebar-width": `${width}px` } as React.CSSProperties}
      inert={inertBackground || undefined}
      className={`no-print w-full md:w-(--sidebar-width) h-auto md:h-screen sticky top-0 bg-base-100 border-t md:border-t-0 md:border-l border-base-300 shadow-sm flex flex-col z-40 shrink-0 ${isDragging ? 'transition-none' : 'transition-all duration-300 ease-in-out'}`}
    >
      <div
        onMouseDown={startDragging}
        className="hidden md:block absolute left-0 top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-primary/40 active:bg-primary transition-colors z-50"
        style={{ touchAction: 'none' }}
      />
      <div className="p-3 sm:p-4 border-b border-base-300 flex items-center justify-between gap-2 shrink-0 bg-base-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 bg-primary/10 text-primary rounded-lg border border-primary/20 flex items-center justify-center shrink-0">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-base-content leading-tight truncate">
              Print Calendar {year}
            </h1>
            <p className="text-[11px] text-base-content/70 font-medium truncate">
              A4 Horizontal · Imprimible
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 min-h-0">
        <div className="bg-base-200/40 border border-base-300/60 rounded-xl p-4 flex flex-col gap-3 text-xs relative focus-within:z-30">
          <div className="font-bold text-base-content/75 uppercase tracking-wider text-[clamp(9.5px,2vw,10.5px)] flex items-center gap-2 select-none pb-1.5 border-b border-base-300/40">
            <Palette className="w-3.5 h-3.5 text-base-content/50" />
            <span>Diseño General</span>
          </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="select-palette" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Paleta de colores</label>
              <select
                id="select-palette"
                value={palette}
                onChange={(e) => setPalette(e.target.value as PaletteKey)}
                className="select select-bordered select-sm w-full font-medium"
              >
                <option value="gris">Gris Minimalista</option>
                <option value="monocromo">Monocromo / Negro</option>
                <option value="azul">Azul Ejecutivo</option>
                <option value="oliva">Verde Oliva</option>
                <option value="terracota">Terracota</option>
                <option value="esmeralda">Verde Esmeralda</option>
                <option value="purpura">Púrpura Elegante</option>
                <option value="rosa">Rosa Salmón</option>
                <option value="amber">Ámbar Cálido</option>
                <option value="marino">Azul Marino</option>
                <option value="nocturno">Tema Nocturno</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Fondo del calendario</label>
                {calendarBgColor && (
                  <button
                    type="button"
                    id="btn-reset-calendar-bg"
                    onClick={() => setCalendarBgColor('')}
                    className="text-[10px] font-bold text-primary hover:underline cursor-pointer flex items-center gap-0.5"
                    title="Restablecer fondo por defecto"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    Restablecer
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {BG_PRESET_COLORS.map((c) => {
                  const isSelected = calendarBgColor.toLowerCase() === c.hex.toLowerCase();
                  return (
                    <button
                      key={c.hex}
                      type="button"
                      id={`btn-bg-preset-${c.hex.replace('#', '')}`}
                      onClick={() => setCalendarBgColor(c.hex)}
                      title={`${c.name} (${c.hex})`}
                      className={`w-6 h-6 rounded-full border border-base-300 transition-all cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-primary ring-offset-1 scale-110'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      aria-label={c.name}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="select-font" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Tipografía</label>
              <select
                id="select-font"
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value as FontFamilyKey)}
                className="select select-bordered select-sm w-full font-medium"
              >
                <option value="jakarta">Plus Jakarta Sans</option>
                <option value="inter">Inter</option>
                <option value="playfair">Playfair Display</option>
                <option value="roboto">Roboto</option>
                <option value="lora">Lora</option>
                <option value="fira">Fira Code</option>
                <option value="jetbrains">JetBrains Mono</option>
              </select>
            </div>

            <label className="form-control w-full" htmlFor="select-locale">
              <div className="label pb-1">
                <span className="label-text text-xs font-semibold flex items-center gap-1.5 select-none">
                  <Globe2 className="w-3.5 h-3.5 shrink-0 text-base-content/70" />
                  Idioma del calendario (meses y días)
                </span>
              </div>
              <select
                id="select-locale"
                className="select select-bordered select-sm w-full font-medium"
                value={locale}
                onChange={(e) => setLocale(e.target.value as CalendarLocale)}
              >
                {LOCALE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-1">
              <label htmlFor="select-layout" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Formato / Layout</label>
              <select
                id="select-layout"
                value={layout}
                onChange={(e) => setLayout(e.target.value as LayoutType)}
                className="select select-bordered select-sm w-full font-medium"
              >
                <option value="anual">Anual (12 meses)</option>
                <option value="semestral">Semestral (6 meses)</option>
                <option value="trimestral">Trimestral (3 meses)</option>
                <option value="mensual">Mensual (1 mes)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="select-header-size" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Tamaño de encabezado</label>
              <select
                id="select-header-size"
                value={headerTitleSize}
                onChange={(e) => setHeaderTitleSize(e.target.value as HeaderTitleSize)}
                className="select select-bordered select-sm w-full font-medium"
              >
                {SIZE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
        </div>

        <div className="bg-base-200/40 border border-base-300/60 rounded-xl p-4 flex flex-col gap-3 text-xs relative focus-within:z-30">
          <div className="font-bold text-base-content/75 uppercase tracking-wider text-[clamp(9.5px,2vw,10.5px)] flex items-center gap-2 select-none pb-1.5 border-b border-base-300/40">
            <CalendarDays className="w-3.5 h-3.5 text-base-content/50" />
            <span>Contenido y Periodo</span>
          </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label htmlFor="input-year" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Año</label>
                {year !== new Date().getFullYear() && (
                  <button
                    type="button"
                    id="btn-reset-year"
                    onClick={() => setYear(new Date().getFullYear())}
                    className="btn-hoy-year min-h-8 min-w-8 px-2 py-1 text-[11px] font-bold text-primary hover:underline cursor-pointer flex items-center gap-0.5"
                    title={`Restablecer al año actual (${new Date().getFullYear()})`}
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    Hoy ({new Date().getFullYear()})
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setYear(Math.max(1900, year - 1))}
                  disabled={year <= 1900}
                  className="btn btn-sm btn-square btn-bordered text-xs font-bold"
                  title="Año anterior"
                  aria-label="Año anterior"
                >
                  ‹
                </button>
                <input
                  id="input-year"
                  type="number"
                  min={1900}
                  max={2100}
                  value={tempYear}
                  onChange={(e) => setTempYear(e.target.value)}
                  onBlur={handleYearCommit}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleYearCommit();
                    }
                  }}
                  className="input input-bordered input-sm w-full text-center px-1! font-bold text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => setYear(Math.min(2100, year + 1))}
                  disabled={year >= 2100}
                  className="btn btn-sm btn-square btn-bordered text-xs font-bold"
                  title="Año siguiente"
                  aria-label="Año siguiente"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="input-subtitle" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Subtítulo opcional</label>
              <input
                id="input-subtitle"
                type="text"
                placeholder={`Ej: ${year} · Planificador anual`}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                maxLength={45}
                className="input input-bordered input-sm w-full font-medium"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Rango de meses</div>
              <div className="flex gap-1.5 items-center w-full">
                <label htmlFor="select-range-start" className="sr-only">Mes inicial del rango</label>
                <select
                  id="select-range-start"
                  value={monthRange.start}
                  onChange={(e) => {
                    const start = parseInt(e.target.value);
                    const end = monthRange.end < start ? start : monthRange.end;
                    setMonthRange({ start, end });
                  }}
                  className="select select-bordered select-sm flex-1 font-medium min-w-0 text-xs"
                >
                  {monthLabels.map((name, i) => (
                    <option key={i + 1} value={i + 1}>
                      {name.charAt(0) + name.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
                <span className="text-base-content/50 font-bold shrink-0">a</span>
                <label htmlFor="select-range-end" className="sr-only">Mes final del rango</label>
                <select
                  id="select-range-end"
                  value={monthRange.end}
                  onChange={(e) => {
                    const end = parseInt(e.target.value);
                    const start = monthRange.start > end ? end : monthRange.start;
                    setMonthRange({ start, end });
                  }}
                  className="select select-bordered select-sm flex-1 font-medium min-w-0 text-xs"
                >
                  {monthLabels.map((name, i) => (
                    <option key={i + 1} value={i + 1}>
                      {name.charAt(0) + name.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
                <div className="dropdown dropdown-end shrink-0">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-sm btn-ghost btn-circle"
                    title="Accesos rápidos de meses"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </div>
                  <ul
                    tabIndex={0}
                    className="dropdown-content z-100 menu p-2 shadow-lg bg-base-100 rounded-box border border-base-300 w-36 text-xs mt-1"
                  >
                    <li>
                      <button type="button" onClick={() => setMonthRange({ start: 1, end: 12 })}>
                        Todo el año
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          const currentMonth = new Date().getMonth() + 1;
                          setMonthRange({ start: currentMonth, end: currentMonth });
                        }}
                      >
                        Mes actual
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
        </div>

        <div className="bg-base-200/40 border border-base-300/60 rounded-xl p-4 flex flex-col gap-3 text-xs relative focus-within:z-30">
          <div className="font-bold text-base-content/75 uppercase tracking-wider text-[clamp(9.5px,2vw,10.5px)] flex items-center gap-2 select-none pb-1.5 border-b border-base-300/40">
            <SlidersHorizontal className="w-3.5 h-3.5 text-base-content/50" />
            <span>Ajustes del Día y Semana</span>
          </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="select-month-size" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Tamaño del mes</label>
              <select
                id="select-month-size"
                value={monthTitleSize}
                onChange={(e) => setMonthTitleSize(e.target.value as MonthTitleSize)}
                className="select select-bordered select-sm w-full font-medium"
              >
                {SIZE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="select-day-size" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)] h-6 flex items-center">Tamaño de número</label>
                <select
                  id="select-day-size"
                  value={dayNumberSize}
                  onChange={(e) => setDayNumberSize(e.target.value as DayNumberSize)}
                  className="select select-bordered select-sm w-full font-medium"
                >
                  {SIZE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center h-6">
                  <label htmlFor="select-day-text-size" className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Tamaño de notas</label>
                    <button
                      type="button"
                      className={`btn btn-xs px-2 shadow-none ${dayNoteBold ? 'btn-neutral text-white border-transparent' : 'btn-ghost bg-base-100 border-base-300'}`}
                      onClick={() => setDayNoteBold(!dayNoteBold)}
                      title="Negrita"
                      aria-label="Negrita"
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                </div>
                <select
                  id="select-day-text-size"
                  value={dayTextSize}
                  onChange={(e) => setDayTextSize(e.target.value as DayTextSize)}
                  className="select select-bordered select-sm w-full font-medium"
                >
                  {SIZE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Alineación número</label>
                <DayPositionPicker
                  pickerType="number"
                  value={dayNumberPosition}
                  onChange={setDayNumberPosition}
                  title="Posición número (3×3)"
                  onShowToast={onShowToast}
                  disabledPositions={hasHolidaysOrLabels ? MIDDLE_POSITIONS : []}
                  disabledMessage="Esta posición está ocupada por la nota o bloqueada por festivos o etiquetas"
                  oppositeElementPosition={dayNotePosition}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-semibold text-base-content/85 text-[clamp(10px,2.5vw,13px)]">Alineación nota</label>
                <DayPositionPicker
                  pickerType="note"
                  value={dayNotePosition}
                  onChange={setDayNotePosition}
                  title="Posición nota (3×3)"
                  onShowToast={onShowToast}
                  disabledPositions={[dayNumberPosition, ...(hasHolidaysOrLabels ? MIDDLE_POSITIONS : [])]}
                  disabledMessage="Esta posición está ocupada por el número o bloqueada por festivos o etiquetas"
                  oppositeElementPosition={dayNumberPosition}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1 border-t border-base-300/40">
              <label htmlFor="toggle-week-start" className="flex items-center justify-between cursor-pointer min-h-9">
                <span className="font-semibold text-base-content/80 flex items-center gap-1 text-[11px]">
                  Semana inicia:
                  <span className="badge badge-sm badge-neutral font-mono text-[9px] font-semibold">
                    {weekStart === 'monday' ? 'Lun' : 'Dom'}
                  </span>
                </span>
                <input
                  id="toggle-week-start"
                  type="checkbox"
                  checked={weekStart === 'sunday'}
                  onChange={(e) => setWeekStart(e.target.checked ? 'sunday' : 'monday')}
                  className="toggle toggle-md toggle-primary"
                />
              </label>

              <label htmlFor="toggle-highlight-weekends" className="flex items-center justify-between cursor-pointer min-h-9">
                <span className="font-semibold text-base-content/80 flex items-center gap-1 text-[11px]">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  Fines de semana
                </span>
                <input
                  id="toggle-highlight-weekends"
                  type="checkbox"
                  checked={highlightWeekends}
                  onChange={(e) => setHighlightWeekends(e.target.checked)}
                  className="toggle toggle-md toggle-primary"
                />
              </label>

              <label htmlFor="toggle-show-page-number" className={`flex items-center justify-between cursor-pointer min-h-9 ${isSinglePage ? 'opacity-40 cursor-not-allowed select-none' : ''}`}>
                <span className="font-semibold text-base-content/80 flex items-center gap-1 text-[11px]">
                  Mostrar núm. página
                </span>
                <input
                  id="toggle-show-page-number"
                  type="checkbox"
                  checked={showPageNumber}
                  onChange={(e) => setShowPageNumber(e.target.checked)}
                  disabled={isSinglePage}
                  className="toggle toggle-md toggle-primary"
                />
              </label>
            </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 border-t border-base-300 bg-base-100 shrink-0 flex flex-col gap-2">
        <button
          type="button"
          id="btn-open-holidays-modal"
          onClick={onOpenHolidaysModal}
          className="btn btn-sm btn-outline btn-primary w-full gap-1.5 min-h-9"
          title="Buscar y cargar festivos oficiales desde API externa"
        >
          <Globe2 className="w-4 h-4" />
          <span>Festivos Oficiales (API)</span>
        </button>

        <div className="flex gap-2 w-full">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="btn btn-sm btn-outline flex-1 gap-1"
            title="Deshacer (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4 shrink-0" />
            <span>Deshacer</span>
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            className="btn btn-sm btn-outline flex-1 gap-1"
            title="Rehacer (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4 shrink-0" />
            <span>Rehacer</span>
          </button>
        </div>

        <button
          type="button"
          id="btn-clear-all-days"
          onClick={handleClearClick}
          disabled={selectedCount === 0}
          className={`btn btn-sm w-full gap-1.5 min-h-9 ${armClear ? 'btn-clear-armed' : 'btn-outline btn-error'}`}
          title={
            selectedCount > 0
              ? armClear
                ? 'Pulsa de nuevo para confirmar el borrado'
                : `Desmarcar todos los días marcados (${selectedCount})`
              : 'No hay ningún día marcado actualmente'
          }
        >
          <Eraser className="w-3.5 h-3.5" />
          <span>{armClear ? '¿Confirmar borrado?' : 'Desmarcar todos'}</span>
          {selectedCount > 0 && (
            <span className="badge badge-sm badge-error text-white font-mono text-[10px] font-bold">
              {selectedCount}
            </span>
          )}
        </button>

        <button
          type="button"
          id="btn-print-browser"
          onClick={onPrint}
          className="btn btn-sm btn-primary w-full gap-1.5 text-white shadow-xs"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir / Guardar PDF</span>
        </button>
      </div>
    </aside>
  );
};
