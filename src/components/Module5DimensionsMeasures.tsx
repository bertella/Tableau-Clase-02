import { useState } from 'react';
import { BarChart3, CheckCircle2, LineChart, Palette, Sparkles, Tag } from 'lucide-react';

interface Module5DimensionsMeasuresProps {
  onComplete: () => void;
  isCompleted: boolean;
}

type ShelfScenario = 'measure_only' | 'product_sales' | 'country_profit' | 'date_sales';
type FieldKind = 'dimension' | 'measure';
type TableauMode = 'discrete' | 'continuous';

const CLASSIFICATION_ITEMS: {
  id: string;
  label: string;
  correct: FieldKind;
  hint: string;
}[] = [
  { id: 'pais', label: 'País', correct: 'dimension', hint: 'Agrupa y separa los datos por territorio.' },
  { id: 'ventas', label: 'Ventas', correct: 'measure', hint: 'Se suma para saber el total vendido.' },
  { id: 'fecha', label: 'Fecha de venta', correct: 'dimension', hint: 'Segmenta el tiempo en días, meses o años.' },
  {
    id: 'cantidad',
    label: 'Cantidad de productos vendidos',
    correct: 'measure',
    hint: 'Es un número que se cuenta o suma.',
  },
  { id: 'producto', label: 'Producto', correct: 'dimension', hint: 'Categoría cualitativa que divide la vista.' },
  { id: 'beneficio', label: 'Beneficio', correct: 'measure', hint: 'Métrica numérica que se calcula (ganancia).' },
];

export function Module5DimensionsMeasures({
  onComplete,
  isCompleted,
}: Module5DimensionsMeasuresProps) {
  const [scenario, setScenario] = useState<ShelfScenario>('product_sales');
  const [answers, setAnswers] = useState<Record<string, FieldKind>>({});
  const [dateMode, setDateMode] = useState<TableauMode>('continuous');
  const [colorMode, setColorMode] = useState<TableauMode>('continuous');
  const [finalQuiz, setFinalQuiz] = useState<'a' | 'correct' | 'c' | null>(null);

  function handleClassify(id: string, choice: FieldKind) {
    setAnswers((prev) => ({ ...prev, [id]: choice }));
  }

  function handleFinalQuiz(choice: 'a' | 'correct' | 'c') {
    setFinalQuiz(choice);
    if (choice === 'correct') {
      onComplete();
    }
  }

  const correctClassifications = CLASSIFICATION_ITEMS.filter(
    (item) => answers[item.id] === item.correct
  ).length;

  return (
    <section className="space-y-10">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <span>Módulo 05</span>
            <span aria-hidden="true">·</span>
            <span>Lectura visual en Tableau</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#059669] font-bold">Completado</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Dimensiones y Medidas · Continuos vs. Discretos
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Una vez conectadas tus tablas, Tableau clasifica cada columna para decidir cómo dibujar los gráficos.
            Entender estas dos reglas te da control total sobre cualquier visualización.
          </p>
        </div>
      </div>

      {/* BLOQUE 1: DIMENSIONES Y MEDIDAS */}
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2942]">1. Dimensiones y Medidas</h2>
          <p className="text-sm sm:text-base text-slate-700">
            Es la primera división que hace Tableau al abrir tu fuente de datos:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Tarjeta Dimensiones */}
          <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-blue-50 text-[#2563EB]">
                <Tag className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F2942]">Dimensiones (Cualitativas)</h3>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
              <li>
                <strong>Qué son:</strong> campos categóricos (texto, fechas o ubicaciones).
              </li>
              <li>
                <strong>Qué hacen en el gráfico:</strong> agrupan, cortan y segmentan los datos en partes.
              </li>
              <li>
                <strong>Ejemplos:</strong> <span className="font-semibold text-[#0F2942]">País</span>,{' '}
                <span className="font-semibold text-[#0F2942]">Fecha de venta</span>,{' '}
                <span className="font-semibold text-[#0F2942]">Producto</span>.
              </li>
            </ul>
          </div>

          {/* Tarjeta Medidas */}
          <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-50 text-[#059669]">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F2942]">Medidas (Cuantitativas)</h3>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
              <li>
                <strong>Qué son:</strong> campos numéricos que representan cantidades o importes.
              </li>
              <li>
                <strong>Qué hacen en el gráfico:</strong> se suman, promedian o calculan (<span className="font-mono text-xs">SUM</span>,{' '}
                <span className="font-mono text-xs">AVG</span>).
              </li>
              <li>
                <strong>Ejemplos:</strong> <span className="font-semibold text-[#0F2942]">Ventas</span>,{' '}
                <span className="font-semibold text-[#0F2942]">Cantidad de productos vendidos</span>,{' '}
                <span className="font-semibold text-[#0F2942]">Beneficio</span>.
              </li>
            </ul>
          </div>
        </div>

        {/* Simulador: Cómo arman los gráficos en Tableau */}
        <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0F2942]">
                ¿Cómo arma Tableau el gráfico según lo que elegís?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Probá cada combinación para ver cómo una Dimensión parte el cálculo de una Medida.
              </p>
            </div>
            <div className="inline-flex flex-wrap p-1 bg-slate-100 rounded-lg gap-1">
              {(
                [
                  { id: 'measure_only', label: 'Solo Ventas' },
                  { id: 'product_sales', label: 'Producto + Ventas' },
                  { id: 'country_profit', label: 'País + Beneficio' },
                  { id: 'date_sales', label: 'Fecha + Ventas' },
                ] as { id: ShelfScenario; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenario(item.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    scenario === item.id
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 border border-slate-200 rounded-xl p-5">
            {/* Estantes simulados de Tableau */}
            <div className="lg:col-span-5 space-y-3">
              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
                <span className="text-xs font-bold text-slate-600 block">Columnas</span>
                <div className="min-h-[32px] flex items-center gap-2">
                  {scenario === 'measure_only' && (
                    <span className="text-xs text-slate-400 italic">Vacío (sin dimensión que agrupe)</span>
                  )}
                  {scenario === 'product_sales' && (
                    <span className="px-3 py-1 rounded bg-[#2563EB] text-white text-xs font-semibold">
                      Producto (Dimensión)
                    </span>
                  )}
                  {scenario === 'country_profit' && (
                    <span className="px-3 py-1 rounded bg-[#2563EB] text-white text-xs font-semibold">
                      País (Dimensión)
                    </span>
                  )}
                  {scenario === 'date_sales' && (
                    <span className="px-3 py-1 rounded bg-[#059669] text-white text-xs font-semibold">
                      Fecha de venta (Dimensión)
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
                <span className="text-xs font-bold text-slate-600 block">Filas</span>
                <div className="min-h-[32px] flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-[#059669] text-white text-xs font-semibold">
                    {scenario === 'country_profit' ? 'SUM(Beneficio) · Medida' : 'SUM(Ventas) · Medida'}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                {scenario === 'measure_only' &&
                  'Sin dimensiones, Tableau suma toda la columna y dibuja una única barra con el gran total ($18.400).'}
                {scenario === 'product_sales' &&
                  'Al agregar la dimensión Producto, Tableau corta esa única barra en tres barras independientes.'}
                {scenario === 'country_profit' &&
                  'Con País + Beneficio, Tableau segmenta la ganancia por territorio (y hasta sugiere un mapa).'}
                {scenario === 'date_sales' &&
                  'Al detectar una Fecha de venta junto a una Medida, Tableau sugiere automáticamente un gráfico de líneas.'}
              </p>
            </div>

            {/* Gráfico generado en vivo */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5">
              {scenario === 'measure_only' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500">Vista sugerida: Barra única total</div>
                  <div className="h-40 flex items-end justify-center gap-8 border-b border-l border-slate-300 px-6 pb-2">
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-[#0F2942] tabular-nums">$18.400</span>
                      <div className="w-24 h-28 bg-[#2563EB] rounded-t" />
                    </div>
                  </div>
                  <div className="text-center text-xs font-semibold text-slate-700">Total general</div>
                </div>
              )}

              {scenario === 'product_sales' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500">Vista sugerida: Gráfico de barras por Producto</div>
                  <div className="h-40 flex items-end justify-around border-b border-l border-slate-300 px-6 pb-2">
                    {[
                      { name: 'Café Latte', val: '$8.200', h: 'h-28' },
                      { name: 'Sándwich', val: '$6.400', h: 'h-22' },
                      { name: 'Té Verde', val: '$3.800', h: 'h-14' },
                    ].map((bar) => (
                      <div key={bar.name} className="flex flex-col items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-[#0F2942] tabular-nums">{bar.val}</span>
                        <div className={`w-16 sm:w-20 ${bar.h} bg-[#2563EB] rounded-t`} />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-around text-xs font-semibold text-slate-700 px-6">
                    <span>Café Latte</span>
                    <span>Sándwich</span>
                    <span>Té Verde</span>
                  </div>
                </div>
              )}

              {scenario === 'country_profit' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500">Vista sugerida: Barras horizontales por País</div>
                  <div className="space-y-3 py-3">
                    {[
                      { name: 'Argentina', val: '$4.500', w: 'w-[82%]' },
                      { name: 'España', val: '$3.400', w: 'w-[62%]' },
                      { name: 'Chile', val: '$2.100', w: 'w-[40%]' },
                    ].map((row) => (
                      <div key={row.name} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-3 font-semibold text-[#0F2942]">{row.name}</span>
                        <div className="col-span-7 bg-slate-100 rounded h-6 overflow-hidden">
                          <div className={`${row.w} h-full bg-[#059669] rounded`} />
                        </div>
                        <span className="col-span-2 font-mono font-bold text-right tabular-nums">{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {scenario === 'date_sales' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500">Vista sugerida: Gráfico de líneas temporal</div>
                  <svg viewBox="0 0 360 130" className="w-full h-36" aria-label="Línea de ventas por fecha">
                    <line x1="30" y1="105" x2="340" y2="105" stroke="#CBD5E1" strokeWidth="1.5" />
                    <line x1="30" y1="15" x2="30" y2="105" stroke="#CBD5E1" strokeWidth="1.5" />
                    <polyline
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="45,85 135,55 225,65 320,25"
                    />
                    {[
                      { x: 45, y: 85, label: 'Ene' },
                      { x: 135, y: 55, label: 'Feb' },
                      { x: 225, y: 65, label: 'Mar' },
                      { x: 320, y: 25, label: 'Abr' },
                    ].map((pt) => (
                      <g key={pt.label}>
                        <circle cx={pt.x} cy={pt.y} r="4.5" fill="#2563EB" />
                        <text x={pt.x} y="122" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Práctica rápida de clasificación */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#0F2942]">
                Práctica rápida: clasificá cada campo
              </h4>
              <span className="text-xs font-mono font-bold text-[#059669] tabular-nums">
                {correctClassifications}/{CLASSIFICATION_ITEMS.length} correctas
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CLASSIFICATION_ITEMS.map((item) => {
                const picked = answers[item.id];
                const isCorrect = picked === item.correct;
                return (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-lg border space-y-2.5 ${
                      picked
                        ? isCorrect
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-red-50/70 border-red-300'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="text-sm font-bold text-[#0F172A]">{item.label}</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleClassify(item.id, 'dimension')}
                        className={`py-1.5 px-2 text-xs font-semibold rounded border cursor-pointer transition-colors ${
                          picked === 'dimension'
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        Dimensión
                      </button>
                      <button
                        type="button"
                        onClick={() => handleClassify(item.id, 'measure')}
                        className={`py-1.5 px-2 text-xs font-semibold rounded border cursor-pointer transition-colors ${
                          picked === 'measure'
                            ? 'bg-[#059669] text-white border-[#059669]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        Medida
                      </button>
                    </div>
                    {picked && (
                      <p className={`text-xs ${isCorrect ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                        {isCorrect ? `Correcto: ${item.hint}` : `Pista: ${item.hint}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* BLOQUE 2: CAMPOS CONTINUOS VS. DISCRETOS */}
      <div className="space-y-6 pt-4 border-t border-slate-200">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F2942]">
            2. Campos Continuos (Verde) vs. Discretos (Azul)
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            Dentro de las dimensiones y medidas, Tableau usa los colores{' '}
            <strong className="text-[#2563EB]">azul</strong> y <strong className="text-[#059669]">verde</strong> para
            avisarte cómo se dibujará el campo en la vista:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Discretos (Azul) */}
          <div className="bg-white border-2 border-[#2563EB] rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1D4ED8]">Discretos (Azul en Tableau)</h3>
              <span className="px-2.5 py-1 rounded bg-[#2563EB] text-white text-xs font-bold">AZUL</span>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
              <li>Valores separados e independientes uno del otro.</li>
              <li>
                <strong>En la vista:</strong> crean <strong>encabezados, etiquetas o columnas separadas</strong>.
              </li>
              <li>
                <strong>Ejemplos:</strong> nombres de productos, países, estados o meses tratados como categorías
                sueltas (<span className="font-mono text-xs">Ene</span>, <span className="font-mono text-xs">Feb</span>).
              </li>
            </ul>
          </div>

          {/* Continuos (Verde) */}
          <div className="bg-white border-2 border-[#059669] rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#047857]">Continuos (Verde en Tableau)</h3>
              <span className="px-2.5 py-1 rounded bg-[#059669] text-white text-xs font-bold">VERDE</span>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
              <li>Valores dentro de un rango numérico o temporal sin cortes.</li>
              <li>
                <strong>En la vista:</strong> generan <strong>ejes continuos, líneas, áreas o degradés</strong>.
              </li>
              <li>
                <strong>Ejemplos:</strong> <span className="font-semibold">Ventas</span> de $0 a $10.000, o{' '}
                <span className="font-semibold">Fecha de venta</span> en línea de tiempo continua.
              </li>
            </ul>
          </div>
        </div>

        {/* Dos simuladores interactivos: Fecha y Color */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Comparador 1: Fecha Discreta vs Continua */}
          <div className="bg-white border border-slate-300 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LineChart className="w-4 h-4 text-[#0F2942]" />
                <h4 className="text-sm sm:text-base font-bold text-[#0F2942]">
                  En el estante: Fecha de venta
                </h4>
              </div>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setDateMode('discrete')}
                  className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-colors ${
                    dateMode === 'discrete' ? 'bg-[#2563EB] text-white' : 'text-slate-700'
                  }`}
                >
                  Discreto (Azul)
                </button>
                <button
                  type="button"
                  onClick={() => setDateMode('continuous')}
                  className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-colors ${
                    dateMode === 'continuous' ? 'bg-[#059669] text-white' : 'text-slate-700'
                  }`}
                >
                  Continuo (Verde)
                </button>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-600">Columnas:</span>
                <span
                  className={`px-3 py-1 rounded text-white font-semibold ${
                    dateMode === 'discrete' ? 'bg-[#2563EB]' : 'bg-[#059669]'
                  }`}
                >
                  MES(Fecha de venta) · {dateMode === 'discrete' ? 'Azul' : 'Verde'}
                </span>
              </div>

              {dateMode === 'discrete' ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold text-[#0F2942] border-b border-slate-300 pb-1">
                    <span>Ene</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Abr</span>
                  </div>
                  <div className="h-24 grid grid-cols-4 gap-2 items-end px-2">
                    <div className="bg-[#2563EB] h-12 rounded-t" />
                    <div className="bg-[#2563EB] h-20 rounded-t" />
                    <div className="bg-[#2563EB] h-16 rounded-t" />
                    <div className="bg-[#2563EB] h-24 rounded-t" />
                  </div>
                  <p className="text-xs text-slate-700">
                    <strong>Encabezados separados:</strong> cada mes es una columna independiente.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <svg viewBox="0 0 300 95" className="w-full h-24">
                    <line x1="20" y1="75" x2="285" y2="75" stroke="#059669" strokeWidth="2" />
                    <polygon
                      points="30,75 30,52 110,28 195,38 275,14 275,75"
                      fill="#059669"
                      fillOpacity="0.16"
                    />
                    <polyline
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3"
                      points="30,52 110,28 195,38 275,14"
                    />
                    <text x="30" y="90" fontSize="10" fill="#475569">01 Ene</text>
                    <text x="150" y="90" fontSize="10" textAnchor="middle" fill="#475569">Eje continuo de fechas</text>
                    <text x="275" y="90" fontSize="10" textAnchor="end" fill="#475569">30 Abr</text>
                  </svg>
                  <p className="text-xs text-slate-700">
                    <strong>Eje continuo sin cortes:</strong> dibuja una línea o área fluida a lo largo del tiempo.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Comparador 2: Color Discreto vs Continuo */}
          <div className="bg-white border border-slate-300 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#0F2942]" />
                <h4 className="text-sm sm:text-base font-bold text-[#0F2942]">
                  En la tarjeta Color: Producto vs. Beneficio
                </h4>
              </div>
              <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setColorMode('discrete')}
                  className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-colors ${
                    colorMode === 'discrete' ? 'bg-[#2563EB] text-white' : 'text-slate-700'
                  }`}
                >
                  Discreto (Azul)
                </button>
                <button
                  type="button"
                  onClick={() => setColorMode('continuous')}
                  className={`px-3 py-1 text-xs font-bold rounded cursor-pointer transition-colors ${
                    colorMode === 'continuous' ? 'bg-[#059669] text-white' : 'text-slate-700'
                  }`}
                >
                  Continuo (Verde)
                </button>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-600">Color:</span>
                <span
                  className={`px-3 py-1 rounded text-white font-semibold ${
                    colorMode === 'discrete' ? 'bg-[#2563EB]' : 'bg-[#059669]'
                  }`}
                >
                  {colorMode === 'discrete' ? 'Producto (Azul · Discreto)' : 'SUM(Beneficio) (Verde · Continuo)'}
                </span>
              </div>

              {colorMode === 'discrete' ? (
                <div className="space-y-3 py-2">
                  <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#0F2942]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#2563EB]" /> Café Latte
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#D97706]" /> Sándwich
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-xs bg-[#059669]" /> Té Verde
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">
                    <strong>Colores distintos:</strong> Tableau asigna un color separado a cada categoría para
                    diferenciarlas rápido.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <div className="h-5 rounded bg-gradient-to-r from-[#DC2626] via-[#F59E0B] to-[#059669]" />
                    <div className="flex justify-between font-mono text-xs font-bold text-slate-700 tabular-nums">
                      <span>-$200 (Pérdida)</span>
                      <span>+$1.200 (Ganancia)</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700">
                    <strong>Degradé continuo:</strong> el color cambia gradualmente según el valor numérico del rango.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Comprobación rápida final */}
      <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-bold text-[#2563EB]">Comprobación rápida</p>
          <h3 className="text-lg font-bold text-[#0F2942]">
            Si arrastrás <span className="font-mono">Fecha de venta</span> en color verde (Continuo) y{' '}
            <span className="font-mono">Ventas</span> como Medida, ¿cómo se muestra en Tableau?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              id: 'a' as const,
              label: 'Crea columnas sueltas separadas para cada mes, sin eje continuo.',
            },
            {
              id: 'correct' as const,
              label: 'Genera un eje continuo de fechas y dibuja una línea o área fluida de ventas.',
            },
            {
              id: 'c' as const,
              label: 'Convierte las ventas en texto para mostrarlas como encabezados azules.',
            },
          ].map((opt) => {
            const isSelected = finalQuiz === opt.id;
            const isRight = opt.id === 'correct';
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFinalQuiz(opt.id)}
                className={`text-left p-4 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? isRight
                      ? 'bg-emerald-50 border-[#059669] text-[#064E3B]'
                      : 'bg-red-50 border-[#DC2626] text-[#7F1D1D]'
                    : 'bg-slate-50 border-slate-300 hover:border-slate-400 text-[#0F2942]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {finalQuiz === 'correct' && (
          <div className="p-4 rounded-lg bg-emerald-50/80 border border-emerald-200 text-sm text-emerald-950 flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
            <span>
              <strong>¡Excelente!</strong> Verde significa <strong>continuo</strong> (ejes y líneas fluidas), mientras
              que azul significa <strong>discreto</strong> (encabezados y categorías separadas).
            </span>
          </div>
        )}

        {finalQuiz && finalQuiz !== 'correct' && (
          <div className="flex items-center gap-2 text-sm font-medium text-[#DC2626]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Probá alternar el selector verde/azul arriba en Fecha de venta para comprobar la diferencia.</span>
          </div>
        )}
      </div>
    </section>
  );
}
