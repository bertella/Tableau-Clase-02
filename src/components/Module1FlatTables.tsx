import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Edit3,
  Info,
  PlusCircle,
  RotateCcw,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  CELL_ISSUES,
  FLAT_COLUMNS,
  INITIAL_FLAT_ROWS,
  ISSUE_CATEGORY_META,
} from '../data/springfieldData';
import { FlatColumnKey, FlatRow, IssueCategory } from '../types/curriculum';

interface Module1FlatTablesProps {
  onComplete: () => void;
  isCompleted: boolean;
}

type Stage = 'detect' | 'anomalies';
type AnomalyTab = 'update' | 'insert' | 'delete';

export function Module1FlatTables({ onComplete, isCompleted }: Module1FlatTablesProps) {
  const [stage, setStage] = useState<Stage>('detect');

  // Interacción 1 state
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [discoveredCells, setDiscoveredCells] = useState<string[]>([]);
  const [tableAnalyzed, setTableAnalyzed] = useState(false);
  const [highlightedCategory, setHighlightedCategory] = useState<IssueCategory | null>(null);

  // Interacción 2 state
  const [editableRows, setEditableRows] = useState<FlatRow[]>(INITIAL_FLAT_ROWS);
  const [editingCell, setEditingCell] = useState<{ rowId: number; col: FlatColumnKey } | null>(null);
  const [editDraft, setEditDraft] = useState('');
  const [activeAnomaly, setActiveAnomaly] = useState<AnomalyTab>('update');
  const [showInsertedGhost, setShowInsertedGhost] = useState(false);
  const [barneyDeleted, setBarneyDeleted] = useState(false);

  // Reflexión final
  const [reflectionChoice, setReflectionChoice] = useState<string | null>(null);

  const selectedIssue = selectedCell ? CELL_ISSUES[selectedCell] : null;
  const discoveredCategories = Array.from(
    new Set(
      discoveredCells
        .map((key) => CELL_ISSUES[key]?.category)
        .filter((cat): cat is IssueCategory => Boolean(cat))
    )
  );

  const allCategories: IssueCategory[] = [
    'duplicate_row',
    'name_inconsistency',
    'geo_inconsistency',
    'address_inconsistency',
    'supervisor_inconsistency',
    'redundant_info',
  ];

  // Detectar si el domicilio de Homer en Fila 1 fue modificado respecto al resto
  const row1Address = editableRows[0].direccion;
  const isAddressModified = row1Address !== INITIAL_FLAT_ROWS[0].direccion;
  const outdatedHomerRows = editableRows
    .filter(
      (r) =>
        r.id !== 1 &&
        (r.sujeto.toLowerCase().includes('homer') || r.sujeto.toLowerCase().includes('homero')) &&
        r.direccion !== row1Address
    )
    .map((r) => r.id);

  function handleCellClick(rowId: number, col: FlatColumnKey) {
    const key = `${rowId}-${col}`;
    setSelectedCell(key);
    setHighlightedCategory(null);
    if (CELL_ISSUES[key] && !discoveredCells.includes(key)) {
      setDiscoveredCells((prev) => [...prev, key]);
    }
  }

  function handleAnalyzeTable() {
    setTableAnalyzed(true);
    setHighlightedCategory(null);
  }

  function startEditing(row: FlatRow, col: FlatColumnKey) {
    if (col !== 'direccion' && col !== 'supervisor' && col !== 'ciudad') return;
    setEditingCell({ rowId: row.id, col });
    setEditDraft(String(row[col]));
  }

  function commitEdit() {
    if (!editingCell) return;
    const trimmed = editDraft.trim();
    if (trimmed) {
      setEditableRows((prev) =>
        prev.map((row) =>
          row.id === editingCell.rowId ? { ...row, [editingCell.col]: trimmed } : row
        )
      );
    }
    setEditingCell(null);
  }

  function applyQuickAddressChange() {
    setEditableRows((prev) =>
      prev.map((row) => (row.id === 1 ? { ...row, direccion: 'Av. Burns 500' } : row))
    );
    setActiveAnomaly('update');
  }

  function resetInteraction2() {
    setEditableRows(INITIAL_FLAT_ROWS);
    setEditingCell(null);
    setShowInsertedGhost(false);
    setBarneyDeleted(false);
  }

  function handleReflectionSelect(optionId: string) {
    setReflectionChoice(optionId);
    if (optionId === 'correct') {
      onComplete();
    }
  }

  return (
    <section className="space-y-8">
      {/* Encabezado de módulo y contexto narrativo */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Módulo 01</span>
            <span aria-hidden="true">·</span>
            <span>Diagnóstico de datos</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#059669] font-semibold">Completado</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            El problema de las tablas planas
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            En la administración de <strong className="text-[#0F2942] font-semibold">Springfield</strong> registramos
            diariamente a sus habitantes, domicilios, actividades y horas trabajadas en una única hoja de cálculo.
            Probá qué ocurre cuando todo vive en una sola tabla.
          </p>
        </div>

        {/* Selector de etapa dentro del módulo */}
        <div className="inline-flex p-1 bg-slate-100 rounded-lg self-start lg:self-end shrink-0">
          <button
            type="button"
            onClick={() => setStage('detect')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              stage === 'detect'
                ? 'bg-white text-[#0F2942] shadow-sm'
                : 'text-slate-600 hover:text-[#0F2942]'
            }`}
          >
            1. Detectá los problemas
          </button>
          <button
            type="button"
            onClick={() => setStage('anomalies')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              stage === 'anomalies'
                ? 'bg-white text-[#0F2942] shadow-sm'
                : 'text-slate-600 hover:text-[#0F2942]'
            }`}
          >
            2. Editar datos y anomalías
          </button>
        </div>
      </div>

      {/* ETAPA 1: INTERACCIÓN 1 — DETECTÁ LOS PROBLEMAS */}
      {stage === 'detect' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Zona izquierda (65%): Tabla de datos real */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-[#0F2942]">
                  Planilla única de Springfield
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Hacé clic en las celdas que te parezcan sospechosas o inconsistentes.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500 tabular-nums">
                  Detectadas: <strong className="text-[#0F2942]">{discoveredCategories.length}/6</strong> categorías
                </span>
                <button
                  type="button"
                  onClick={handleAnalyzeTable}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Search className="w-3.5 h-3.5" />
                  Analizar tabla
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3 font-mono text-[11px] font-medium text-slate-400 w-10">#</th>
                    {FLAT_COLUMNS.map((col) => (
                      <th
                        key={col.key}
                        className={`py-2.5 px-3 font-semibold whitespace-nowrap ${
                          col.numeric ? 'text-right' : 'text-left'
                        }`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INITIAL_FLAT_ROWS.map((row) => {
                    const isRow6DuplicateHighlight =
                      (selectedIssue?.category === 'duplicate_row' ||
                        highlightedCategory === 'duplicate_row') &&
                      (row.id === 1 || row.id === 6);

                    return (
                      <tr
                        key={row.id}
                        className={`transition-colors ${
                          isRow6DuplicateHighlight ? 'bg-red-50/50' : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <td className="py-2.5 px-3 font-mono text-xs text-slate-400 tabular-nums">
                          {row.id}
                        </td>
                        {FLAT_COLUMNS.map((col) => {
                          const cellKey = `${row.id}-${col.key}`;
                          const issue = CELL_ISSUES[cellKey];
                          const isSelected = selectedCell === cellKey;
                          const isRelated = selectedIssue?.relatedCells?.includes(cellKey);
                          const isDiscovered = discoveredCells.includes(cellKey);
                          const isCategoryMatch =
                            highlightedCategory !== null && issue?.category === highlightedCategory;
                          const isRevealedByAnalyze = tableAnalyzed && Boolean(issue);

                          let cellClasses = 'text-slate-700 hover:bg-blue-50/60';
                          if (isSelected) {
                            cellClasses = issue
                              ? 'bg-red-100 text-red-900 font-semibold ring-2 ring-inset ring-[#DC2626]'
                              : 'bg-blue-50 text-[#0F2942] font-medium ring-2 ring-inset ring-[#2563EB]';
                          } else if (isCategoryMatch) {
                            cellClasses =
                              ISSUE_CATEGORY_META[highlightedCategory].severity === 'error'
                                ? 'bg-red-100/90 text-red-900 font-medium ring-1 ring-inset ring-red-300'
                                : 'bg-amber-100/90 text-amber-900 font-medium ring-1 ring-inset ring-amber-300';
                          } else if (isRelated) {
                            cellClasses = 'bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-300';
                          } else if (isDiscovered || isRevealedByAnalyze) {
                            cellClasses =
                              issue?.category === 'duplicate_row' ||
                              issue?.category === 'name_inconsistency' ||
                              issue?.category === 'geo_inconsistency'
                                ? 'bg-red-50/80 text-red-900'
                                : 'bg-amber-50/80 text-amber-900';
                          }

                          return (
                            <td
                              key={col.key}
                              onClick={() => handleCellClick(row.id, col.key)}
                              className={`py-2.5 px-3 cursor-pointer transition-colors whitespace-nowrap ${
                                col.numeric ? 'text-right font-mono tabular-nums' : ''
                              } ${col.key === 'fecha' ? 'font-mono tabular-nums' : ''} ${cellClasses}`}
                              title="Clic para inspeccionar esta celda"
                            >
                              <span className="inline-flex items-center gap-1.5">
                                <span>{row[col.key]}</span>
                                {(isDiscovered || isRevealedByAnalyze) && issue && (
                                  <AlertTriangle
                                    className={`w-3.5 h-3.5 shrink-0 ${
                                      ISSUE_CATEGORY_META[issue.category].severity === 'error'
                                        ? 'text-[#DC2626]'
                                        : 'text-[#D97706]'
                                    }`}
                                    aria-label="Inconsistencia detectada"
                                  />
                                )}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Zona derecha (35%): Inspector y resumen de análisis */}
          <div className="lg:col-span-4 space-y-5">
            {/* Tarjeta de inspección de celda */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F2942]">Inspector de celda</h3>
                {selectedCell && (
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    Fila {selectedCell.split('-')[0]}
                  </span>
                )}
              </div>

              {!selectedCell && (
                <div className="p-4 bg-slate-50 rounded-lg text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    Seleccioná cualquier celda en la tabla para verificar si contiene errores, duplicados o
                    inconsistencias.
                  </span>
                </div>
              )}

              {selectedCell && selectedIssue && (
                <div
                  className={`p-4 rounded-lg border space-y-2 ${
                    ISSUE_CATEGORY_META[selectedIssue.category].severity === 'error'
                      ? 'bg-red-50/70 border-red-200'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle
                      className={`w-4 h-4 shrink-0 ${
                        ISSUE_CATEGORY_META[selectedIssue.category].severity === 'error'
                          ? 'text-[#DC2626]'
                          : 'text-[#D97706]'
                      }`}
                    />
                    <span className="text-xs font-semibold text-[#0F2942]">
                      {ISSUE_CATEGORY_META[selectedIssue.category].label}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{selectedIssue.title}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">{selectedIssue.explanation}</p>
                </div>
              )}

              {selectedCell && !selectedIssue && (
                <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#059669]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold">Celda consistente</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Este valor puntual no presenta error de escritura, pero seguí revisando nombres como{' '}
                    <strong>Homero</strong>, ciudades mal escritas o filas repetidas.
                  </p>
                </div>
              )}
            </div>

            {/* Panel de Análisis de Tabla */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F2942]">
                  {tableAnalyzed ? 'Resumen de inconsistencias' : 'Problemas en esta tabla'}
                </h3>
                {tableAnalyzed && (
                  <span className="text-xs font-semibold text-[#DC2626]">6 hallazgos</span>
                )}
              </div>

              {!tableAnalyzed ? (
                <p className="text-xs text-slate-600 leading-relaxed">
                  Explorá las celdas manualmente o presioná{' '}
                  <strong className="text-[#0F2942]">Analizar tabla</strong> para obtener el diagnóstico completo de los
                  6 tipos de problemas.
                </p>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500">
                    Hacé clic en un problema para resaltarlo en la tabla:
                  </p>
                  <div className="space-y-1.5">
                    {allCategories.map((cat) => {
                      const meta = ISSUE_CATEGORY_META[cat];
                      const isActive = highlightedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setHighlightedCategory(isActive ? null : cat)}
                          className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-blue-50 border-[#2563EB]'
                              : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942]">
                              <AlertTriangle
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  meta.severity === 'error' ? 'text-[#DC2626]' : 'text-[#D97706]'
                                }`}
                              />
                              {meta.label}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 leading-snug">{meta.shortDesc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setStage('anomalies')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#1E3A5F] rounded-lg transition-colors cursor-pointer"
              >
                <span>Ir a Interacción 2: Modificar datos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ETAPA 2: INTERACCIÓN 2 — ¿QUÉ SUCEDE SI MODIFICAMOS UN DATO? Y LAS 3 ANOMALÍAS */}
      {stage === 'anomalies' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Tabla editable interactiva */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[#0F2942]">
                    Simulador de edición y anomalías
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hacé clic en la dirección de la fila 1 o usá el botón rápido para simular una mudanza.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={applyQuickAddressChange}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Mudar a Homer (Fila 1)
                  </button>
                  <button
                    type="button"
                    onClick={resetInteraction2}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restaurar
                  </button>
                </div>
              </div>

              {/* Aviso visual de desincronización si modificó Dirección */}
              {isAddressModified && (
                <div className="px-5 py-3 bg-amber-50 border-b border-amber-200 flex items-center gap-2.5 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
                  <span>
                    <strong>Conflicto detectado:</strong> Cambiaste el domicilio de Homer en la fila 1 a{' '}
                    <span className="font-mono font-semibold">{row1Address}</span>, pero{' '}
                    <strong className="tabular-nums">{outdatedHomerRows.length} registros</strong> suyos (filas{' '}
                    {outdatedHomerRows.join(', ')}) siguen guardando la dirección anterior.
                  </span>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-3 font-mono text-[11px] font-medium text-slate-400 w-10">#</th>
                      {FLAT_COLUMNS.map((col) => (
                        <th
                          key={col.key}
                          className={`py-2.5 px-3 font-semibold whitespace-nowrap ${
                            col.numeric ? 'text-right' : 'text-left'
                          }`}
                        >
                          {col.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {editableRows.map((row) => {
                      const isBarneyRow = row.id === 9;
                      if (isBarneyRow && barneyDeleted) {
                        return (
                          <tr key={row.id} className="bg-red-50/70">
                            <td className="py-2.5 px-3 font-mono text-xs text-red-400 tabular-nums">
                              {row.id}
                            </td>
                            <td colSpan={7} className="py-2.5 px-3 text-xs text-red-700 font-medium">
                              <span className="inline-flex items-center gap-1.5">
                                <XCircle className="w-3.5 h-3.5" />
                                Fila eliminada: se perdió el dato de Barney Gumble, pero también desaparecieron
                                &ldquo;Taberna de Moe&rdquo;, el puesto &ldquo;Catador&rdquo; y &ldquo;Moe Szyslak&rdquo;.
                              </span>
                            </td>
                          </tr>
                        );
                      }

                      const isOutdatedHomer = isAddressModified && outdatedHomerRows.includes(row.id);

                      return (
                        <tr
                          key={row.id}
                          className={
                            row.id === 1 && isAddressModified
                              ? 'bg-emerald-50/50'
                              : isOutdatedHomer
                                ? 'bg-amber-50/70'
                                : ''
                          }
                        >
                          <td className="py-2.5 px-3 font-mono text-xs text-slate-400 tabular-nums">
                            {row.id}
                          </td>
                          {FLAT_COLUMNS.map((col) => {
                            const isEditable =
                              col.key === 'direccion' || col.key === 'supervisor' || col.key === 'ciudad';
                            const isEditing =
                              editingCell?.rowId === row.id && editingCell?.col === col.key;

                            return (
                              <td
                                key={col.key}
                                onClick={() => !isEditing && isEditable && startEditing(row, col.key)}
                                className={`py-2.5 px-3 whitespace-nowrap ${
                                  col.numeric ? 'text-right font-mono tabular-nums' : ''
                                } ${col.key === 'fecha' ? 'font-mono tabular-nums' : ''} ${
                                  isEditable ? 'cursor-pointer hover:bg-blue-50/60' : ''
                                } ${
                                  col.key === 'direccion' && isOutdatedHomer
                                    ? 'text-amber-900 font-semibold'
                                    : ''
                                } ${
                                  col.key === 'direccion' && row.id === 1 && isAddressModified
                                    ? 'text-[#059669] font-semibold'
                                    : ''
                                }`}
                              >
                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={editDraft}
                                    onChange={(e) => setEditDraft(e.target.value)}
                                    onBlur={commitEdit}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') commitEdit();
                                      if (e.key === 'Escape') setEditingCell(null);
                                    }}
                                    autoFocus
                                    className="w-full min-w-[140px] px-2 py-1 text-xs bg-white border border-[#2563EB] rounded focus:outline-none"
                                  />
                                ) : (
                                  <span className="inline-flex items-center gap-1.5">
                                    <span>{row[col.key]}</span>
                                    {col.key === 'direccion' && row.id === 1 && (
                                      <Edit3 className="w-3 h-3 text-[#2563EB]" aria-label="Editable" />
                                    )}
                                    {col.key === 'direccion' && isOutdatedHomer && (
                                      <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                                    )}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}

                    {/* Fila fantasma para Anomalía de Inserción */}
                    {showInsertedGhost && (
                      <tr className="bg-red-50/70 border-t border-red-200">
                        <td className="py-2.5 px-3 font-mono text-xs text-red-500 tabular-nums">12</td>
                        <td className="py-2.5 px-3 font-mono text-xs text-red-600">NULL</td>
                        <td className="py-2.5 px-3 text-xs text-red-600">Springfield</td>
                        <td className="py-2.5 px-3 font-mono text-xs text-red-600">NULL</td>
                        <td className="py-2.5 px-3 font-mono text-xs text-red-600">NULL</td>
                        <td className="py-2.5 px-3 text-xs font-semibold text-[#0F2942]">
                          Conductor de autobús
                        </td>
                        <td className="py-2.5 px-3 text-xs font-semibold text-[#0F2942]">Otto Mann</td>
                        <td className="py-2.5 px-3 text-right font-mono text-xs text-red-600">NULL</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Panel derecho: Las 3 Anomalías */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-[#0F2942]">Las tres anomalías clásicas</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Probá cada anomalía directamente sobre la planilla de Springfield.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveAnomaly('update')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeAnomaly === 'update'
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  Actualización
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAnomaly('insert')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeAnomaly === 'insert'
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  Inserción
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAnomaly('delete')}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeAnomaly === 'delete'
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F2942]'
                  }`}
                >
                  Eliminación
                </button>
              </div>

              {activeAnomaly === 'update' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                  <h4 className="text-sm font-semibold text-[#0F2942]">Anomalía de actualización</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Si Homer se muda y corregimos solo una fila, el mismo dato queda con valores distintos en el resto
                    de la tabla. Nunca sabrás cuál es su dirección real.
                  </p>
                  <button
                    type="button"
                    onClick={applyQuickAddressChange}
                    className="w-full py-2 px-3 text-xs font-semibold text-[#2563EB] bg-white border border-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Probar: cambiar domicilio en Fila 1
                  </button>
                </div>
              )}

              {activeAnomaly === 'insert' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                  <h4 className="text-sm font-semibold text-[#0F2942]">Anomalía de inserción</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Queremos registrar un nuevo puesto municipal (<strong>Conductor de autobús</strong> a cargo de{' '}
                    <strong>Otto Mann</strong>), pero aún nadie trabajó horas ahí. En una tabla plana, quedaría media
                    fila vacía (<span className="font-mono">NULL</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowInsertedGhost((v) => !v)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    {showInsertedGhost ? 'Ocultar fila incompleta' : 'Simular inserción sin sujeto'}
                  </button>
                </div>
              )}

              {activeAnomaly === 'delete' && (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                  <h4 className="text-sm font-semibold text-[#0F2942]">Anomalía de eliminación</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Barney Gumble es el único registro que menciona el puesto <strong>Catador</strong> y al supervisor{' '}
                    <strong>Moe Szyslak</strong>. Si borramos su registro de horas (Fila 9), perdemos información del
                    puesto para siempre.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBarneyDeleted((v) => !v)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      barneyDeleted
                        ? 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-100'
                        : 'text-white bg-[#DC2626] hover:bg-red-700'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {barneyDeleted ? 'Restaurar Fila 9 (Barney)' : 'Simular borrado de Fila 9'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Pregunta de cierre obligatoria */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#2563EB]">Pregunta de cierre del módulo</p>
              <h3 className="text-lg font-bold text-[#0F2942]">
                &ldquo;¿Qué pasaría si nuestra base de datos tuviera miles de registros y necesitáramos corregir el
                domicilio de una persona?&rdquo;
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  id: 'a',
                  label: 'No habría problema: Excel o Tableau actualiza todas las filas automáticamente.',
                },
                {
                  id: 'correct',
                  label:
                    'Tendríamos que buscar y editar miles de filas manualmente, arriesgando inconsistencias y errores.',
                },
                {
                  id: 'c',
                  label: 'Bastaría con cambiar el nombre de la columna Dirección.',
                },
              ].map((opt) => {
                const isSelected = reflectionChoice === opt.id;
                const isRight = opt.id === 'correct';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleReflectionSelect(opt.id)}
                    className={`text-left p-4 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? isRight
                          ? 'bg-emerald-50 border-[#059669] text-emerald-950 font-medium'
                          : 'bg-red-50 border-[#DC2626] text-red-950'
                        : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {reflectionChoice && (
              <div
                className={`p-4 rounded-lg border text-xs flex items-start gap-2.5 ${
                  reflectionChoice === 'correct'
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50/70 border-amber-200 text-amber-900'
                }`}
              >
                {reflectionChoice === 'correct' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <span>
                      <strong>Exacto.</strong> En una tabla plana no hay una única fuente de verdad. La solución es
                      separar los datos en tablas relacionadas: una para personas, otra para empleos y otra para
                      registros de horas.
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>
                      Recordá lo que pasó recién al editar la Fila 1: las demás filas no se actualizaron solas. Probá
                      otra respuesta para verificar la conclusión.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
