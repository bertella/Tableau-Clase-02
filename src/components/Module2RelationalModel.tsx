import { useState } from 'react';
import { CheckCircle2, Edit3, KeyRound, Link2, RotateCcw } from 'lucide-react';
import {
  DimDireccionRow,
  ERD_DETALLE_FACTURA,
  ERD_DIM_ACTIVIDAD,
  ERD_DIM_CIUDAD,
  ERD_DIM_DIRECCION,
  ERD_DIM_FECHA,
  ERD_DIM_PERSONAJES,
  ERD_DIM_SUPERVISOR,
} from '../data/springfieldData';

interface Module2RelationalModelProps {
  onComplete: () => void;
  isCompleted: boolean;
}

type EntityKey =
  | 'DETALLE_FACTURA'
  | 'dim_actividad'
  | 'dim_fecha'
  | 'dim_supervisor'
  | 'dim_PERSONAJES'
  | 'dim_direccion'
  | 'dim_ciudad';

interface EntityField {
  name: string;
  type: 'int' | 'string';
  keyType?: 'PK' | 'FK';
}

interface EntityConfig {
  key: EntityKey;
  title: string;
  headerBg: string;
  borderColor: string;
  rowEvenBg: string;
  rowOddBg: string;
  posClass: string;
  fields: EntityField[];
  description: string;
}

const ENTITIES: EntityConfig[] = [
  {
    key: 'dim_actividad',
    title: 'dim_actividad',
    headerBg: 'bg-amber-100 text-amber-950',
    borderColor: 'border-amber-400',
    rowEvenBg: 'bg-amber-50/70',
    rowOddBg: 'bg-amber-100/50',
    posClass: 'left-[20px] top-[34px] w-[250px]',
    description: 'Catálogo único de puestos o grados escolares.',
    fields: [
      { name: 'id_actividad', type: 'int', keyType: 'PK' },
      { name: 'descripcion_actividad', type: 'string' },
      { name: 'tipo_actividad', type: 'string' },
    ],
  },
  {
    key: 'DETALLE_FACTURA',
    title: 'DETALLE_FACTURA',
    headerBg: 'bg-sky-100 text-sky-950',
    borderColor: 'border-sky-400',
    rowEvenBg: 'bg-sky-50/70',
    rowOddBg: 'bg-sky-100/45',
    posClass: 'left-[375px] top-[20px] w-[235px]',
    description: 'Tabla central de hechos: guarda solo claves numéricas y horas trabajadas.',
    fields: [
      { name: 'id_registro', type: 'int', keyType: 'PK' },
      { name: 'id_fecha', type: 'int', keyType: 'FK' },
      { name: 'id_sujeto', type: 'int', keyType: 'FK' },
      { name: 'id_actividad', type: 'int', keyType: 'FK' },
      { name: 'id_supervisor', type: 'int', keyType: 'FK' },
      { name: 'total_horas', type: 'int' },
    ],
  },
  {
    key: 'dim_supervisor',
    title: 'dim_supervisor',
    headerBg: 'bg-purple-100 text-purple-950',
    borderColor: 'border-purple-400',
    rowEvenBg: 'bg-purple-50/70',
    rowOddBg: 'bg-purple-100/45',
    posClass: 'left-[720px] top-[52px] w-[250px]',
    description: 'Lista normalizada de supervisores (ej. "Sr. Burns" escrito una sola vez).',
    fields: [
      { name: 'id_supervisor', type: 'int', keyType: 'PK' },
      { name: 'nombre_supervisor', type: 'string' },
    ],
  },
  {
    key: 'dim_fecha',
    title: 'dim_fecha',
    headerBg: 'bg-pink-100 text-pink-950',
    borderColor: 'border-pink-400',
    rowEvenBg: 'bg-pink-50/70',
    rowOddBg: 'bg-pink-100/45',
    posClass: 'left-[55px] top-[265px] w-[205px]',
    description: 'Dimensión calendario para agrupar por día sin errores de formato.',
    fields: [
      { name: 'id_fecha', type: 'int', keyType: 'PK' },
      { name: 'fecha_texto', type: 'string' },
    ],
  },
  {
    key: 'dim_PERSONAJES',
    title: 'dim_PERSONAJES',
    headerBg: 'bg-emerald-100 text-emerald-950',
    borderColor: 'border-emerald-400',
    rowEvenBg: 'bg-emerald-50/70',
    rowOddBg: 'bg-emerald-100/45',
    posClass: 'left-[375px] top-[252px] w-[235px]',
    description: 'Cada habitante aparece una única vez con su nombre estandarizado.',
    fields: [
      { name: 'id_sujeto', type: 'int', keyType: 'PK' },
      { name: 'nombre_sujeto', type: 'string' },
      { name: 'id_direccion', type: 'int', keyType: 'FK' },
    ],
  },
  {
    key: 'dim_direccion',
    title: 'dim_direccion',
    headerBg: 'bg-sky-100 text-sky-950',
    borderColor: 'border-sky-400',
    rowEvenBg: 'bg-sky-50/70',
    rowOddBg: 'bg-sky-100/45',
    posClass: 'left-[350px] top-[452px] w-[260px]',
    description: 'Domicilio único estandarizado conectado a su ciudad.',
    fields: [
      { name: 'id_direccion', type: 'int', keyType: 'PK' },
      { name: 'direccion_estandar', type: 'string' },
      { name: 'id_ciudad', type: 'int', keyType: 'FK' },
    ],
  },
  {
    key: 'dim_ciudad',
    title: 'dim_ciudad',
    headerBg: 'bg-pink-100 text-pink-950',
    borderColor: 'border-pink-400',
    rowEvenBg: 'bg-pink-50/70',
    rowOddBg: 'bg-pink-100/45',
    posClass: 'left-[725px] top-[468px] w-[215px]',
    description: 'Elimina errores tipográficos como "Springfiel".',
    fields: [
      { name: 'id_ciudad', type: 'int', keyType: 'PK' },
      { name: 'nombre_ciudad', type: 'string' },
    ],
  },
];

export function Module2RelationalModel({ onComplete, isCompleted }: Module2RelationalModelProps) {
  const [selectedEntity, setSelectedEntity] = useState<EntityKey>('DETALLE_FACTURA');
  const [direcciones, setDirecciones] = useState<DimDireccionRow[]>(ERD_DIM_DIRECCION);
  const [quizAnswer, setQuizAnswer] = useState<'nombre' | 'id_sujeto' | null>(null);

  const activeConfig = ENTITIES.find((e) => e.key === selectedEntity)!;
  const simpsonAddress = direcciones.find((d) => d.id_direccion === 1)?.direccion_estandar ?? '';
  const isAddressUpdated = simpsonAddress !== 'Evergreen Terrace 742';

  function updateSimpsonAddress() {
    setDirecciones((prev) =>
      prev.map((d) => (d.id_direccion === 1 ? { ...d, direccion_estandar: 'Av. Burns 500' } : d))
    );
    setSelectedEntity('dim_direccion');
  }

  function resetSimpsonAddress() {
    setDirecciones(ERD_DIM_DIRECCION);
  }

  function handleQuiz(choice: 'nombre' | 'id_sujeto') {
    setQuizAnswer(choice);
    if (choice === 'id_sujeto') {
      onComplete();
    }
  }

  return (
    <section className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Módulo 02</span>
            <span aria-hidden="true">·</span>
            <span>Diagrama Entidad-Relación (ERD)</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#059669] font-semibold">Completado</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
            Modelo relacional de Springfield (Esquema Copo de Nieve)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Para resolver las anomalías del Módulo 1, separamos los hechos (<span className="font-mono text-xs font-semibold">DETALLE_FACTURA</span>)
            de sus dimensiones. Hacé clic en cualquier tabla del diagrama para inspeccionar sus registros reales.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={updateSimpsonAddress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Mudar familia Simpson (1 edición)
          </button>
          {isAddressUpdated && (
            <button
              type="button"
              onClick={resetSimpsonAddress}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar
            </button>
          )}
        </div>
      </div>

      {/* Explicación breve PK y FK */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-blue-50 text-[#2563EB] shrink-0">
            <KeyRound className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#0F2942]">Clave Primaria (PK) · Lado &ldquo;1&rdquo; (||)</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Identificador único en cada tabla de dimensión (ej. <span className="font-mono">id_sujeto PK</span>). El
              símbolo <span className="font-mono font-semibold">||</span> indica que ese registro aparece exactamente
              una vez.
            </p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-slate-100 text-[#0F2942] shrink-0">
            <Link2 className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#0F2942]">Clave Foránea (FK) · Lado &ldquo;N&rdquo; (o&lt;)</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Referencia en la tabla hija (ej. <span className="font-mono">id_sujeto FK</span> en{' '}
              <span className="font-mono">DETALLE_FACTURA</span>). La pata de gallo{' '}
              <span className="font-mono font-semibold">o&lt;</span> indica que puede repetirse en muchos registros.
            </p>
          </div>
        </div>
      </div>

      {/* Diagrama Entidad-Relación interactivo fiel al diseño de referencia */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
          <span className="text-xs font-semibold text-[#0F2942]">
            Diagrama Entidad-Relación interactivo
          </span>
          <span className="text-xs text-slate-500">
            Hacé clic en una entidad para ver sus datos abajo
          </span>
        </div>

        <div className="overflow-x-auto bg-white">
          <div
            className="relative mx-auto select-none"
            style={{
              width: '990px',
              height: '585px',
              backgroundImage:
                'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            {/* Conectores SVG ortogonales con notación Pata de Gallo (Crow's Foot) */}
            <svg
              viewBox="0 0 990 585"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* 1. dim_actividad (x=270, y=72) -> DETALLE_FACTURA (x=375, y=42) */}
              <g
                className="transition-opacity"
                opacity={
                  selectedEntity === 'dim_actividad' || selectedEntity === 'DETALLE_FACTURA' ? 1 : 0.45
                }
              >
                <path d="M 270 72 L 348 72 L 348 42 L 375 42" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_actividad */}
                <line x1="276" y1="65" x2="276" y2="79" stroke="#334155" strokeWidth="1.8" />
                <line x1="281" y1="65" x2="281" y2="79" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado DETALLE_FACTURA */}
                <circle cx="363" cy="42" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 375 36 L 367 42 L 375 48" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="302" y="61" width="38" height="16" rx="3" fill="white" />
                <text x="321" y="72" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>

              {/* 2. dim_fecha (x=260, y=300) -> DETALLE_FACTURA (x=375, y=68) */}
              <g
                className="transition-opacity"
                opacity={selectedEntity === 'dim_fecha' || selectedEntity === 'DETALLE_FACTURA' ? 1 : 0.45}
              >
                <path d="M 260 300 L 315 300 L 315 68 L 375 68" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_fecha */}
                <line x1="266" y1="293" x2="266" y2="307" stroke="#334155" strokeWidth="1.8" />
                <line x1="271" y1="293" x2="271" y2="307" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado DETALLE_FACTURA */}
                <circle cx="363" cy="68" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 375 62 L 367 68 L 375 74" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="296" y="176" width="38" height="16" rx="3" fill="white" />
                <text x="315" y="187" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>

              {/* 3. dim_supervisor (x=720, y=88) -> DETALLE_FACTURA (x=610, y=42) */}
              <g
                className="transition-opacity"
                opacity={
                  selectedEntity === 'dim_supervisor' || selectedEntity === 'DETALLE_FACTURA' ? 1 : 0.45
                }
              >
                <path d="M 720 88 L 636 88 L 636 42 L 610 42" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_supervisor */}
                <line x1="714" y1="81" x2="714" y2="95" stroke="#334155" strokeWidth="1.8" />
                <line x1="709" y1="81" x2="709" y2="95" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado DETALLE_FACTURA */}
                <circle cx="622" cy="42" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 610 36 L 618 42 L 610 48" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="646" y="79" width="38" height="16" rx="3" fill="white" />
                <text x="665" y="90" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>

              {/* 4. dim_PERSONAJES (x=610, y=288) -> DETALLE_FACTURA (x=610, y=68) */}
              <g
                className="transition-opacity"
                opacity={
                  selectedEntity === 'dim_PERSONAJES' || selectedEntity === 'DETALLE_FACTURA' ? 1 : 0.45
                }
              >
                <path d="M 610 288 L 672 288 L 672 68 L 610 68" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_PERSONAJES */}
                <line x1="616" y1="281" x2="616" y2="295" stroke="#334155" strokeWidth="1.8" />
                <line x1="621" y1="281" x2="621" y2="295" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado DETALLE_FACTURA */}
                <circle cx="622" cy="68" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 610 62 L 618 68 L 610 74" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="653" y="176" width="38" height="16" rx="3" fill="white" />
                <text x="672" y="187" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>

              {/* 5. dim_direccion (x=350, y=492) -> dim_PERSONAJES (x=375, y=288) */}
              <g
                className="transition-opacity"
                opacity={
                  selectedEntity === 'dim_direccion' || selectedEntity === 'dim_PERSONAJES' ? 1 : 0.45
                }
              >
                <path d="M 350 492 L 312 492 L 312 288 L 375 288" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_direccion */}
                <line x1="344" y1="485" x2="344" y2="499" stroke="#334155" strokeWidth="1.8" />
                <line x1="339" y1="485" x2="339" y2="499" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado dim_PERSONAJES */}
                <circle cx="363" cy="288" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 375 282 L 367 288 L 375 294" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="293" y="380" width="38" height="16" rx="3" fill="white" />
                <text x="312" y="391" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>

              {/* 6. dim_ciudad (x=725, y=502) -> dim_direccion (x=610, y=488) */}
              <g
                className="transition-opacity"
                opacity={selectedEntity === 'dim_ciudad' || selectedEntity === 'dim_direccion' ? 1 : 0.45}
              >
                <path d="M 725 502 L 642 502 L 642 488 L 610 488" fill="none" stroke="#334155" strokeWidth="1.8" />
                {/* || en lado dim_ciudad */}
                <line x1="719" y1="495" x2="719" y2="509" stroke="#334155" strokeWidth="1.8" />
                <line x1="714" y1="495" x2="714" y2="509" stroke="#334155" strokeWidth="1.8" />
                {/* o< en lado dim_direccion */}
                <circle cx="622" cy="488" r="3.5" fill="white" stroke="#334155" strokeWidth="1.6" />
                <path d="M 610 482 L 618 488 L 610 494" fill="none" stroke="#334155" strokeWidth="1.6" />
                <rect x="652" y="493" width="38" height="16" rx="3" fill="white" />
                <text x="671" y="504" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
                  &ldquo;1 a N&rdquo;
                </text>
              </g>
            </svg>

            {/* Tarjetas de Entidad */}
            {ENTITIES.map((entity) => {
              const isSelected = selectedEntity === entity.key;
              return (
                <button
                  key={entity.key}
                  type="button"
                  onClick={() => setSelectedEntity(entity.key)}
                  className={`absolute text-left rounded-lg border-2 overflow-hidden transition-shadow cursor-pointer ${entity.posClass} ${entity.borderColor} ${
                    isSelected ? 'ring-4 ring-[#2563EB]/25 shadow-md' : 'shadow-xs hover:shadow-sm'
                  }`}
                >
                  <div className={`px-3 py-1.5 text-center text-xs font-bold border-b ${entity.headerBg} ${entity.borderColor}`}>
                    {entity.title}
                  </div>
                  <div className="divide-y divide-black/5">
                    {entity.fields.map((f, idx) => (
                      <div
                        key={f.name}
                        className={`px-2.5 py-1 flex items-center justify-between text-[11px] ${
                          idx % 2 === 0 ? entity.rowEvenBg : entity.rowOddBg
                        }`}
                      >
                        <span className="font-mono text-slate-900 truncate">
                          {f.name}
                          {f.keyType && (
                            <span
                              className={`ml-1 font-semibold ${
                                f.keyType === 'PK' ? 'text-[#2563EB]' : 'text-slate-700'
                              }`}
                            >
                              {f.keyType}
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[10px] text-slate-600 ml-2 shrink-0">{f.type}</span>
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Inspector de registros reales de la tabla seleccionada */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
          <div>
            <h3 className="text-sm font-bold text-[#0F2942]">
              Registros reales en <span className="font-mono text-[#2563EB]">{activeConfig.title}</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">{activeConfig.description}</p>
          </div>
          {isAddressUpdated && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
              <CheckCircle2 className="w-4 h-4" />
              Dirección actualizada en 1 solo registro (id_direccion = 1)
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          {selectedEntity === 'DETALLE_FACTURA' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_registro PK</th>
                  <th className="py-2.5 px-4 font-mono">id_fecha FK</th>
                  <th className="py-2.5 px-4 font-mono">id_sujeto FK</th>
                  <th className="py-2.5 px-4 font-mono">id_actividad FK</th>
                  <th className="py-2.5 px-4 font-mono">id_supervisor FK</th>
                  <th className="py-2.5 px-4 font-mono text-right">total_horas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {ERD_DETALLE_FACTURA.map((r) => (
                  <tr key={r.id_registro} className="hover:bg-slate-50">
                    <td className="py-2 px-4 text-[#2563EB] font-semibold">{r.id_registro}</td>
                    <td className="py-2 px-4">{r.id_fecha}</td>
                    <td className="py-2 px-4">{r.id_sujeto}</td>
                    <td className="py-2 px-4">{r.id_actividad}</td>
                    <td className="py-2 px-4">{r.id_supervisor}</td>
                    <td className="py-2 px-4 text-right font-semibold">{r.total_horas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_actividad' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_actividad PK</th>
                  <th className="py-2.5 px-4">descripcion_actividad</th>
                  <th className="py-2.5 px-4">tipo_actividad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERD_DIM_ACTIVIDAD.map((r) => (
                  <tr key={r.id_actividad} className="hover:bg-slate-50">
                    <td className="py-2 px-4 font-mono text-[#2563EB] font-semibold tabular-nums">{r.id_actividad}</td>
                    <td className="py-2 px-4 font-medium">{r.descripcion_actividad}</td>
                    <td className="py-2 px-4 text-slate-600">{r.tipo_actividad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_fecha' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_fecha PK</th>
                  <th className="py-2.5 px-4">fecha_texto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {ERD_DIM_FECHA.map((r) => (
                  <tr key={r.id_fecha} className="hover:bg-slate-50">
                    <td className="py-2 px-4 text-[#2563EB] font-semibold">{r.id_fecha}</td>
                    <td className="py-2 px-4">{r.fecha_texto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_supervisor' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_supervisor PK</th>
                  <th className="py-2.5 px-4">nombre_supervisor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERD_DIM_SUPERVISOR.map((r) => (
                  <tr key={r.id_supervisor} className="hover:bg-slate-50">
                    <td className="py-2 px-4 font-mono text-[#2563EB] font-semibold tabular-nums">{r.id_supervisor}</td>
                    <td className="py-2 px-4 font-medium">{r.nombre_supervisor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_PERSONAJES' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_sujeto PK</th>
                  <th className="py-2.5 px-4">nombre_sujeto</th>
                  <th className="py-2.5 px-4 font-mono">id_direccion FK</th>
                  <th className="py-2.5 px-4 text-slate-400">Dirección resuelta (por relación)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERD_DIM_PERSONAJES.map((r) => {
                  const dir = direcciones.find((d) => d.id_direccion === r.id_direccion);
                  return (
                    <tr key={r.id_sujeto} className="hover:bg-slate-50">
                      <td className="py-2 px-4 font-mono text-[#2563EB] font-semibold tabular-nums">{r.id_sujeto}</td>
                      <td className="py-2 px-4 font-medium">{r.nombre_sujeto}</td>
                      <td className="py-2 px-4 font-mono tabular-nums">{r.id_direccion}</td>
                      <td
                        className={`py-2 px-4 ${
                          r.id_direccion === 1 && isAddressUpdated ? 'text-[#059669] font-semibold' : 'text-slate-600'
                        }`}
                      >
                        {dir?.direccion_estandar}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_direccion' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_direccion PK</th>
                  <th className="py-2.5 px-4">direccion_estandar</th>
                  <th className="py-2.5 px-4 font-mono">id_ciudad FK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {direcciones.map((r) => (
                  <tr
                    key={r.id_direccion}
                    className={r.id_direccion === 1 && isAddressUpdated ? 'bg-emerald-50/70' : 'hover:bg-slate-50'}
                  >
                    <td className="py-2 px-4 font-mono text-[#2563EB] font-semibold tabular-nums">{r.id_direccion}</td>
                    <td
                      className={`py-2 px-4 font-medium ${
                        r.id_direccion === 1 && isAddressUpdated ? 'text-[#059669] font-semibold' : ''
                      }`}
                    >
                      {r.direccion_estandar}
                    </td>
                    <td className="py-2 px-4 font-mono tabular-nums">{r.id_ciudad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {selectedEntity === 'dim_ciudad' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-white">
                  <th className="py-2.5 px-4 font-mono">id_ciudad PK</th>
                  <th className="py-2.5 px-4">nombre_ciudad</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERD_DIM_CIUDAD.map((r) => (
                  <tr key={r.id_ciudad} className="hover:bg-slate-50">
                    <td className="py-2 px-4 font-mono text-[#2563EB] font-semibold tabular-nums">{r.id_ciudad}</td>
                    <td className="py-2 px-4 font-medium">{r.nombre_ciudad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Comprobación rápida */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#2563EB]">Comprobación rápida</p>
          <h3 className="text-base font-bold text-[#0F2942]">
            Según el diagrama, ¿qué campo conecta <span className="font-mono">DETALLE_FACTURA</span> con{' '}
            <span className="font-mono">dim_PERSONAJES</span> sin errores de nombres?
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleQuiz('nombre')}
            className={`text-left p-4 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
              quizAnswer === 'nombre'
                ? 'bg-red-50 border-[#DC2626] text-red-950'
                : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            El campo de texto <strong className="font-mono">nombre_sujeto</strong>.
          </button>
          <button
            type="button"
            onClick={() => handleQuiz('id_sujeto')}
            className={`text-left p-4 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
              quizAnswer === 'id_sujeto'
                ? 'bg-emerald-50 border-[#059669] text-emerald-950 font-medium'
                : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            La clave numérica <strong className="font-mono">id_sujeto</strong> (PK en dim_PERSONAJES, FK en
            DETALLE_FACTURA).
          </button>
        </div>
        {quizAnswer === 'id_sujeto' && (
          <div className="flex items-center gap-2 text-xs text-[#059669] font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Correcto. Así evitamos mezclar &ldquo;Homer Simpson&rdquo; con &ldquo;Homero Simpson&rdquo;.</span>
          </div>
        )}
      </div>
    </section>
  );
}
