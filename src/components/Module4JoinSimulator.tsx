import { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, Sparkles } from 'lucide-react';
import { JOIN_CLIENTES, JOIN_VENTAS } from '../data/springfieldData';
import { JoinType } from '../types/curriculum';

interface Module4JoinSimulatorProps {
  onComplete: () => void;
  isCompleted: boolean;
}

interface JoinedRow {
  key: string;
  id_venta: string | null;
  id_cliente: number;
  nombre: string | null;
  ciudad: string | null;
  producto: string | null;
  monto: number | null;
  status: 'matched' | 'left_only' | 'right_only';
}

const JOIN_META: Record<
  JoinType,
  { title: string; shortLabel: string; summary: string }
> = {
  INNER: {
    title: 'INNER JOIN (Interna)',
    shortLabel: 'INNER JOIN',
    summary:
      'Conserva únicamente las filas donde ID_CLIENTE coincide en ambas tablas (Ana y Bruno). La venta V-003 (ID 99) y Carla (ID 3) quedan afuera.',
  },
  LEFT: {
    title: 'LEFT JOIN (Izquierda)',
    shortLabel: 'LEFT JOIN',
    summary:
      'Conserva todas las filas de VENTAS (izquierda). Como el ID 99 de la venta V-003 no existe en CLIENTES, Nombre y Ciudad aparecen como NULL.',
  },
  RIGHT: {
    title: 'RIGHT JOIN (Derecha)',
    shortLabel: 'RIGHT JOIN',
    summary:
      'Conserva todas las filas de CLIENTES (derecha). Como Carla (ID 3) no tiene compras registradas, ID_Venta, Producto y Monto aparecen como NULL.',
  },
  FULL: {
    title: 'FULL OUTER JOIN (Completa)',
    shortLabel: 'FULL JOIN',
    summary:
      'Conserva todas las filas de ambos lados: las ventas coincidentes (Ana y Bruno), la venta V-003 sin cliente y a Carla sin ventas.',
  },
};

interface JoinAnimationCardProps {
  type: JoinType;
  isActiveInSimulator: boolean;
  onSelectForSimulator: (type: JoinType) => void;
}

function JoinAnimationCard({
  type,
  isActiveInSimulator,
  onSelectForSimulator,
}: JoinAnimationCardProps) {
  const [replayKey, setReplayKey] = useState(0);
  const meta = JOIN_META[type];

  const fillLeft = type === 'LEFT' || type === 'FULL';
  const fillRight = type === 'RIGHT' || type === 'FULL';
  const keepLeftUnmatched = type === 'LEFT' || type === 'FULL';
  const keepRightUnmatched = type === 'RIGHT' || type === 'FULL';

  return (
    <div
      className={`bg-white rounded-xl border-2 p-5 space-y-4 transition-colors ${
        isActiveInSimulator ? 'border-[#2563EB]' : 'border-slate-200'
      }`}
    >
      {/* Encabezado y Diagrama de Venn grande */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="text-base font-bold text-[#0F172A]">{meta.title}</h4>
            <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-snug">{meta.summary}</p>
          </div>
          <div className="text-right shrink-0">
            <span className="block text-[11px] font-semibold text-slate-600">Total vendido</span>
            <span
              className={`font-mono text-lg font-bold tabular-nums ${
                keepLeftUnmatched ? 'text-[#059669]' : 'text-[#B91C1C]'
              }`}
            >
              ${keepLeftUnmatched ? 19 : 9}
            </span>
          </div>
        </div>

        <div className="flex justify-center py-2 bg-slate-50/80 border border-slate-200 rounded-lg">
          <svg
            viewBox="0 0 260 130"
            className="w-60 h-30"
            aria-label={`Diagrama de Venn ${meta.title}`}
          >
            <defs>
              <clipPath id={`clip-${type}`}>
                <circle cx="96" cy="65" r="48" />
              </clipPath>
            </defs>
            <circle
              cx="96"
              cy="65"
              r="48"
              fill={fillLeft ? '#2563EB' : '#FFFFFF'}
              fillOpacity={fillLeft ? 0.25 : 1}
              stroke={fillLeft ? '#2563EB' : '#94A3B8'}
              strokeWidth="2.2"
            />
            <circle
              cx="164"
              cy="65"
              r="48"
              fill={fillRight ? '#2563EB' : '#FFFFFF'}
              fillOpacity={fillRight ? 0.25 : 1}
              stroke={fillRight ? '#2563EB' : '#94A3B8'}
              strokeWidth="2.2"
            />
            <circle
              cx="164"
              cy="65"
              r="48"
              clipPath={`url(#clip-${type})`}
              fill="#2563EB"
              fillOpacity={0.58}
            />
            <text x="64" y="69" textAnchor="middle" className="fill-[#0F172A] text-[11px] font-bold">
              VENTAS
            </text>
            <text x="196" y="69" textAnchor="middle" className="fill-[#0F172A] text-[11px] font-bold">
              CLIENTES
            </text>
          </svg>
        </div>
      </div>

      {/* Escenario animado de fusión de filas */}
      <div
        key={replayKey}
        className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 overflow-hidden"
      >
        <div className="grid grid-cols-12 text-[11px] font-bold text-slate-600 pb-1 border-b border-slate-200">
          <span className="col-span-5">VENTAS (Izquierda)</span>
          <span className="col-span-2 text-center">Unión</span>
          <span className="col-span-5 text-right">CLIENTES (Derecha)</span>
        </div>

        {/* Fila 1: V-001 (ID 1) <-> Ana (ID 1) - siempre coincide */}
        <div className="grid grid-cols-12 items-center gap-1.5 text-xs">
          <motion.div
            initial={{ x: -18, opacity: 0.4 }}
            animate={{ x: [ -14, 4, 4, -14 ], opacity: [ 0.65, 1, 1, 0.65 ] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="col-span-5 px-2.5 py-1.5 rounded bg-emerald-100 border border-emerald-300 text-[#064E3B] font-mono font-semibold flex justify-between"
          >
            <span>V-001</span>
            <span>ID 1</span>
          </motion.div>
          <div className="col-span-2 text-center font-mono font-bold text-[#059669]">=</div>
          <motion.div
            initial={{ x: 18, opacity: 0.4 }}
            animate={{ x: [ 14, -4, -4, 14 ], opacity: [ 0.65, 1, 1, 0.65 ] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="col-span-5 px-2.5 py-1.5 rounded bg-emerald-100 border border-emerald-300 text-[#064E3B] font-mono font-semibold flex justify-between"
          >
            <span>ID 1</span>
            <span>Ana</span>
          </motion.div>
        </div>

        {/* Fila 2: V-002 (ID 2) <-> Bruno (ID 2) - siempre coincide */}
        <div className="grid grid-cols-12 items-center gap-1.5 text-xs">
          <motion.div
            initial={{ x: -18, opacity: 0.4 }}
            animate={{ x: [ -14, 4, 4, -14 ], opacity: [ 0.65, 1, 1, 0.65 ] }}
            transition={{ duration: 3.4, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
            className="col-span-5 px-2.5 py-1.5 rounded bg-emerald-100 border border-emerald-300 text-[#064E3B] font-mono font-semibold flex justify-between"
          >
            <span>V-002</span>
            <span>ID 2</span>
          </motion.div>
          <div className="col-span-2 text-center font-mono font-bold text-[#059669]">=</div>
          <motion.div
            initial={{ x: 18, opacity: 0.4 }}
            animate={{ x: [ 14, -4, -4, 14 ], opacity: [ 0.65, 1, 1, 0.65 ] }}
            transition={{ duration: 3.4, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
            className="col-span-5 px-2.5 py-1.5 rounded bg-emerald-100 border border-emerald-300 text-[#064E3B] font-mono font-semibold flex justify-between"
          >
            <span>ID 2</span>
            <span>Bruno</span>
          </motion.div>
        </div>

        {/* Fila 3: V-003 (ID 99) sin par derecho */}
        <div className="grid grid-cols-12 items-center gap-1.5 text-xs">
          <motion.div
            animate={
              keepLeftUnmatched
                ? { x: [ -10, 4, 4, -10 ], opacity: [ 0.75, 1, 1, 0.75 ] }
                : { x: [ 0, -14, -14, 0 ], opacity: [ 0.85, 0.25, 0.25, 0.85 ] }
            }
            transition={{ duration: 3.4, delay: 0.45, repeat: Infinity, ease: 'easeInOut' }}
            className={`col-span-5 px-2.5 py-1.5 rounded border font-mono font-semibold flex justify-between ${
              keepLeftUnmatched
                ? 'bg-amber-100 border-amber-300 text-[#78350F]'
                : 'bg-slate-200/70 border-slate-300 text-slate-500 line-through'
            }`}
          >
            <span>V-003</span>
            <span>ID 99</span>
          </motion.div>
          <div className="col-span-2 text-center font-mono text-xs font-bold text-slate-500">
            {keepLeftUnmatched ? '→' : '×'}
          </div>
          <motion.div
            animate={
              keepLeftUnmatched
                ? { opacity: [ 0.35, 1, 1, 0.35 ] }
                : { opacity: [ 0.5, 0.2, 0.2, 0.5 ] }
            }
            transition={{ duration: 3.4, delay: 0.45, repeat: Infinity, ease: 'easeInOut' }}
            className={`col-span-5 px-2.5 py-1.5 rounded border font-mono text-center font-semibold ${
              keepLeftUnmatched
                ? 'bg-amber-50 border-amber-300 text-[#B45309]'
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
          >
            {keepLeftUnmatched ? 'NULL' : 'Excluida'}
          </motion.div>
        </div>

        {/* Fila 4: Carla (ID 3) sin par izquierdo */}
        <div className="grid grid-cols-12 items-center gap-1.5 text-xs">
          <motion.div
            animate={
              keepRightUnmatched
                ? { opacity: [ 0.35, 1, 1, 0.35 ] }
                : { opacity: [ 0.5, 0.2, 0.2, 0.5 ] }
            }
            transition={{ duration: 3.4, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            className={`col-span-5 px-2.5 py-1.5 rounded border font-mono text-center font-semibold ${
              keepRightUnmatched
                ? 'bg-amber-50 border-amber-300 text-[#B45309]'
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
          >
            {keepRightUnmatched ? 'NULL' : 'Excluida'}
          </motion.div>
          <div className="col-span-2 text-center font-mono text-xs font-bold text-slate-500">
            {keepRightUnmatched ? '←' : '×'}
          </div>
          <motion.div
            animate={
              keepRightUnmatched
                ? { x: [ 10, -4, -4, 10 ], opacity: [ 0.75, 1, 1, 0.75 ] }
                : { x: [ 0, 14, 14, 0 ], opacity: [ 0.85, 0.25, 0.25, 0.85 ] }
            }
            transition={{ duration: 3.4, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            className={`col-span-5 px-2.5 py-1.5 rounded border font-mono font-semibold flex justify-between ${
              keepRightUnmatched
                ? 'bg-amber-100 border-amber-300 text-[#78350F]'
                : 'bg-slate-200/70 border-slate-300 text-slate-500 line-through'
            }`}
          >
            <span>ID 3</span>
            <span>Carla</span>
          </motion.div>
        </div>
      </div>

      {/* Acciones de la tarjeta */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar animación
        </button>

        <button
          type="button"
          onClick={() => onSelectForSimulator(type)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            isActiveInSimulator
              ? 'bg-[#2563EB] text-white'
              : 'bg-[#0F2942] text-white hover:bg-[#1E3A5F]'
          }`}
        >
          <Play className="w-3 h-3" />
          {isActiveInSimulator ? 'Activo abajo' : `Probar ${meta.shortLabel}`}
        </button>
      </div>
    </div>
  );
}

export function Module4JoinSimulator({ onComplete, isCompleted }: Module4JoinSimulatorProps) {
  const [joinType, setJoinType] = useState<JoinType>('FULL');
  const [testedTypes, setTestedTypes] = useState<JoinType[]>(['FULL']);
  const [challengeAnswer, setChallengeAnswer] = useState<JoinType | null>(null);
  const [showProsCons, setShowProsCons] = useState<boolean>(true);
  const simulatorRef = useRef<HTMLDivElement | null>(null);

  function handleSelectJoin(type: JoinType) {
    setJoinType(type);
    if (!testedTypes.includes(type)) {
      setTestedTypes((prev) => [...prev, type]);
    }
  }

  function handleSelectFromCard(type: JoinType) {
    handleSelectJoin(type);
    simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const joinedRows = useMemo<JoinedRow[]>(() => {
    const rows: JoinedRow[] = [];
    const matchedClientIds = new Set<number>();

    JOIN_VENTAS.forEach((venta) => {
      const cliente = JOIN_CLIENTES.find((c) => c.id_cliente === venta.id_cliente);

      if (cliente) {
        matchedClientIds.add(cliente.id_cliente);
        rows.push({
          key: `m-${venta.id_venta}`,
          id_venta: venta.id_venta,
          id_cliente: venta.id_cliente,
          nombre: cliente.nombre,
          ciudad: cliente.ciudad,
          producto: venta.producto,
          monto: venta.monto,
          status: 'matched',
        });
      } else if (joinType === 'LEFT' || joinType === 'FULL') {
        rows.push({
          key: `l-${venta.id_venta}`,
          id_venta: venta.id_venta,
          id_cliente: venta.id_cliente,
          nombre: null,
          ciudad: null,
          producto: venta.producto,
          monto: venta.monto,
          status: 'left_only',
        });
      }
    });

    if (joinType === 'RIGHT' || joinType === 'FULL') {
      JOIN_CLIENTES.forEach((cliente) => {
        if (!matchedClientIds.has(cliente.id_cliente)) {
          rows.push({
            key: `r-${cliente.id_cliente}`,
            id_venta: null,
            id_cliente: cliente.id_cliente,
            nombre: cliente.nombre,
            ciudad: cliente.ciudad,
            producto: null,
            monto: null,
            status: 'right_only',
          });
        }
      });
    }

    return rows;
  }, [joinType]);

  const totalSold = useMemo(
    () => joinedRows.reduce((sum, row) => sum + (row.monto ?? 0), 0),
    [joinedRows]
  );
  const isMissingSale = totalSold < 19;

  function handleChallenge(choice: JoinType) {
    setChallengeAnswer(choice);
    if (choice === 'LEFT') {
      onComplete();
    }
  }

  const meta = JOIN_META[joinType];

  return (
    <section className="space-y-10">
      {/* Encabezado centrado y selector */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600">
          <span>Módulo 04</span>
          <span aria-hidden="true">·</span>
          <span>Simulador interactivo de JOIN</span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#059669] font-bold">Completado</span>
            </>
          )}
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] [text-wrap:balance]">
          Simulador de JOIN: Ventas y Clientes
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Unimos <strong className="text-[#0F2942]">VENTAS</strong> (izquierda) con{' '}
          <strong className="text-[#0F2942]">CLIENTES</strong> (derecha) mediante{' '}
          <span className="font-mono font-bold text-[#B45309]">ID_CLIENTE</span>. Primero observá en las tarjetas cómo
          actúa cada tipo de unión y luego probalo en las tablas interactivas.
        </p>
      </div>

      {/* PARTE SUPERIOR: Tarjetas animadas de cada tipo de unión */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#0F2942]">
            Tipos de JOIN y su animación paso a paso
          </h2>
          <p className="text-sm text-slate-700">
            Observá cómo viajan las filas coincidentes (<span className="font-mono font-semibold">ID 1</span> y{' '}
            <span className="font-mono font-semibold">ID 2</span>) y qué sucede con los registros sin pareja (
            <span className="font-mono font-semibold">V-003</span> y{' '}
            <span className="font-mono font-semibold">Carla</span>).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(['INNER', 'LEFT', 'RIGHT', 'FULL'] as JoinType[]).map((type) => (
            <JoinAnimationCard
              key={type}
              type={type}
              isActiveInSimulator={joinType === type}
              onSelectForSimulator={handleSelectFromCard}
            />
          ))}
        </div>
      </div>

      {/* CENTRO DE LA PANTALLA: Selector + Las dos tablas principales lado a lado */}
      <div ref={simulatorRef} className="max-w-5xl mx-auto space-y-6 pt-4 border-t border-slate-200 scroll-mt-20">
        {/* Selector segmentado de JOIN centrado + botón Warning Pros/Contras */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex flex-wrap justify-center p-1 bg-slate-200/80 rounded-lg gap-1">
            {(['FULL', 'INNER', 'LEFT', 'RIGHT'] as JoinType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleSelectJoin(type)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  joinType === type
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white/70'
                }`}
              >
                {type === 'FULL' ? 'FULL JOIN' : `${type} JOIN`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowProsCons((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              showProsCons
                ? 'bg-amber-100 border-amber-400 text-[#92400E]'
                : 'bg-white border-amber-300 text-[#B45309] hover:bg-amber-50'
            }`}
            aria-expanded={showProsCons}
          >
            <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
            <span>Pros y contras en Tableau</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          {/* Tabla Izquierda: VENTAS */}
          <div className="md:col-span-5 bg-white border-2 border-slate-300 rounded-xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 bg-slate-100 border-b border-slate-300 flex items-center justify-between">
              <span className="text-sm font-bold text-[#0F2942]">VENTAS (Izquierda)</span>
              <span className="font-mono text-xs font-semibold text-slate-600">3 filas</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[#0F2942] bg-white">
                    <th className="py-2.5 px-3 font-bold">ID_Venta</th>
                    <th className="py-2.5 px-3 font-bold">Producto</th>
                    <th className="py-2.5 px-3 font-bold text-right">Monto</th>
                    <th className="py-2.5 px-3 font-bold bg-amber-200 text-center">ID_CLIENTE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                  {JOIN_VENTAS.map((v) => {
                    const isUnmatched = v.id_cliente === 99;
                    const included = !isUnmatched || joinType === 'LEFT' || joinType === 'FULL';
                    return (
                      <tr
                        key={v.id_venta}
                        className={
                          !included
                            ? 'bg-slate-50 text-slate-400 line-through'
                            : isUnmatched
                              ? 'font-bold bg-amber-50/70'
                              : 'bg-white'
                        }
                      >
                        <td className="py-3 px-3 font-mono tabular-nums">{v.id_venta}</td>
                        <td className="py-3 px-3 whitespace-nowrap">{v.producto}</td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums">{v.monto}</td>
                        <td className="py-3 px-3 font-mono text-center font-bold bg-amber-100 tabular-nums">
                          {v.id_cliente}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Indicador central de clave */}
          <div className="md:col-span-1 flex flex-col items-center justify-center text-center py-2 gap-1">
            <span className="font-mono text-xs font-bold text-[#2563EB]">ON</span>
            <span className="text-xs font-mono font-bold text-[#0F2942] whitespace-nowrap">ID_CLIENTE</span>
          </div>

          {/* Tabla Derecha: CLIENTES */}
          <div className="md:col-span-5 bg-white border-2 border-slate-300 rounded-xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 bg-slate-100 border-b border-slate-300 flex items-center justify-between">
              <span className="text-sm font-bold text-[#0F2942]">CLIENTES (Derecha)</span>
              <span className="font-mono text-xs font-semibold text-slate-600">3 filas</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[#0F2942] bg-white">
                    <th className="py-2.5 px-3 font-bold bg-amber-200 text-center">ID_CLIENTE</th>
                    <th className="py-2.5 px-3 font-bold">Nombre</th>
                    <th className="py-2.5 px-3 font-bold">Ciudad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                  {JOIN_CLIENTES.map((c) => {
                    const isUnmatched = c.id_cliente === 3;
                    const included = !isUnmatched || joinType === 'RIGHT' || joinType === 'FULL';
                    return (
                      <tr
                        key={c.id_cliente}
                        className={
                          !included
                            ? 'bg-slate-50 text-slate-400 line-through'
                            : isUnmatched
                              ? 'font-bold bg-amber-50/70'
                              : 'bg-white'
                        }
                      >
                        <td className="py-3 px-3 font-mono text-center font-bold bg-amber-100 tabular-nums">
                          {c.id_cliente}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">{c.nombre}</td>
                        <td className="py-3 px-3 whitespace-nowrap">{c.ciudad}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Impacto directo en la lectura de datos: $19 vs $9 */}
        <div
          className={`rounded-xl border-2 p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors ${
            isMissingSale
              ? 'bg-red-50/70 border-red-300'
              : 'bg-emerald-50/70 border-emerald-300'
          }`}
        >
          <div className="md:col-span-5 space-y-1">
            <span className="text-xs font-bold text-slate-700">
              Lectura con {joinType === 'FULL' ? 'FULL JOIN' : `${joinType} JOIN`} · ¿Por cuánto vendí?
            </span>
            <div className="flex items-baseline gap-3">
              <span
                className={`font-mono text-3xl sm:text-4xl font-bold tabular-nums ${
                  isMissingSale ? 'text-[#B91C1C]' : 'text-[#047857]'
                }`}
              >
                ${totalSold}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 font-mono tabular-nums">
                {isMissingSale ? '(5 + 4 = 9)' : '(5 + 4 + 10 = 19)'}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 text-xs sm:text-sm text-[#0F172A] leading-relaxed flex items-start gap-2.5">
            {isMissingSale ? (
              <>
                <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                <span>
                  <strong>Cambia la lectura de tus datos:</strong> con{' '}
                  <span className="font-mono font-bold">{joinType} JOIN</span> parece que vendiste por{' '}
                  <strong>$9</strong> porque se descartaron los <strong>$10</strong> del Sándwich (
                  <span className="font-mono">V-003</span>, ID 99). En cambio, con{' '}
                  <span className="font-mono font-bold">FULL JOIN</span> ves la venta real de <strong>$19</strong>.
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                <span>
                  <strong>Venta completa ($19):</strong> al usar{' '}
                  <span className="font-mono font-bold">
                    {joinType === 'FULL' ? 'FULL JOIN' : 'LEFT JOIN'}
                  </span>{' '}
                  incluís las 3 ventas (5 + 4 + 10). Probá cambiar a{' '}
                  <span className="font-mono font-bold">INNER JOIN</span> para ver cómo baja a{' '}
                  <strong>$9</strong> al ocultar la venta <span className="font-mono">V-003</span>.
                </span>
              </>
            )}
          </div>
        </div>

        {/* Tabla resultante centrada (sin SQL) */}
        <div className="bg-white border border-slate-300 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50">
            <div>
              <h2 className="text-base font-bold text-[#0F2942]">
                Resultado: {meta.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-0.5">{meta.summary}</p>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
              {joinedRows.length} filas resultantes · {testedTypes.length}/4 probados
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-[#0F2942]">
                  <th className="py-2.5 px-4 font-bold">ID_VENTA</th>
                  <th className="py-2.5 px-4 font-bold bg-amber-200/80 text-center">ID_CLIENTE</th>
                  <th className="py-2.5 px-4 font-bold">NOMBRE</th>
                  <th className="py-2.5 px-4 font-bold">CIUDAD</th>
                  <th className="py-2.5 px-4 font-bold">PRODUCTO</th>
                  <th className="py-2.5 px-4 font-bold text-right">MONTO</th>
                  <th className="py-2.5 px-4 font-bold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                {joinedRows.map((row) => {
                  const isNullRow = row.status !== 'matched';
                  return (
                    <tr
                      key={row.key}
                      className={isNullRow ? 'bg-amber-50/70' : 'bg-white hover:bg-slate-50'}
                    >
                      <td className="py-3 px-4 font-mono tabular-nums">
                        {row.id_venta ?? <span className="text-[#B45309] font-bold">NULL</span>}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-center bg-amber-100/70 tabular-nums">
                        {row.id_cliente}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.nombre ?? <span className="font-mono text-[#B45309] font-bold">NULL</span>}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.ciudad ?? <span className="font-mono text-[#B45309] font-bold">NULL</span>}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.producto ?? <span className="font-mono text-[#B45309] font-bold">NULL</span>}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        {row.monto !== null ? (
                          row.monto
                        ) : (
                          <span className="text-[#B45309] font-bold">NULL</span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-xs font-semibold">
                        {row.status === 'matched' ? (
                          <span className="inline-flex items-center gap-1.5 text-[#059669]">
                            <CheckCircle2 className="w-4 h-4" />
                            Coincidencia
                          </span>
                        ) : row.status === 'left_only' ? (
                          <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                            <AlertTriangle className="w-4 h-4" />
                            Solo en VENTAS
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-[#B45309]">
                            <AlertTriangle className="w-4 h-4" />
                            Solo en CLIENTES
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 border-t-2 border-slate-300 text-[#0F2942]">
                  <td colSpan={5} className="py-3 px-4 text-right text-sm font-bold">
                    Total vendido según este JOIN:
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-mono text-base font-bold tabular-nums ${
                      isMissingSale ? 'text-[#B91C1C]' : 'text-[#047857]'
                    }`}
                  >
                    ${totalSold}
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-slate-700">
                    {isMissingSale ? 'Faltan $10 (V-003)' : 'Total real ($19)'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Panel de Warning: Pros y Contras de hacer JOINs en Tableau */}
        {showProsCons && (
          <div className="bg-amber-50/70 border border-amber-300 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-100 text-[#D97706] shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">
                    Advertencia: Pros y contras de hacer JOINs físicos en Tableau
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                    Antes de unir tablas manualmente en la capa física, tené en cuenta cuándo conviene y qué riesgos evitar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProsCons(false)}
                className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] px-2 py-1 rounded cursor-pointer shrink-0"
              >
                Ocultar
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-emerald-200 rounded-lg p-4 space-y-2">
                <h4 className="text-sm font-bold text-[#047857] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Ventajas (Pros)
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                  <li>
                    <strong>Control exacto del resultado:</strong> decidís si conservar o descartar filas sin pareja
                    mediante <span className="font-mono">INNER</span>, <span className="font-mono">LEFT</span>,{' '}
                    <span className="font-mono">RIGHT</span> o <span className="font-mono">FULL</span>.
                  </li>
                  <li>
                    <strong>Limpieza desde el origen:</strong> permite filtrar registros huérfanos antes de armar
                    gráficos.
                  </li>
                  <li>
                    <strong>Tabla única consolidada:</strong> útil cuando necesitás exportar o trabajar con una sola
                    estructura plana.
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-red-200 rounded-lg p-4 space-y-2">
                <h4 className="text-sm font-bold text-[#B91C1C] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Riesgos y desventajas (Contras)
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                  <li>
                    <strong>Duplicación de medidas:</strong> en relaciones <span className="font-mono">1:N</span>, si
                    unís un cliente con varias ventas, sus valores fijos se repiten e inflan las sumas.
                  </li>
                  <li>
                    <strong>Pérdida silenciosa de datos:</strong> un <span className="font-mono">INNER JOIN</span>{' '}
                    elimina filas sin coincidencia (como <span className="font-mono">V-003</span> o{' '}
                    <span className="font-mono">Carla</span>) sin avisar.
                  </li>
                  <li>
                    <strong>Mayor peso y rigidez:</strong> combina todas las filas por adelantado y consume más memoria
                    que las Relaciones lógicas de Tableau.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desafío final */}
      <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-bold text-[#2563EB]">Desafío final · Aplicá lo aprendido</p>
          <h3 className="text-lg font-bold text-[#0F2942]">
            Queremos listar TODAS las ventas realizadas (incluida la venta V-003 cuyo ID_CLIENTE 99 no figura en el
            padrón), agregando Nombre y Ciudad cuando coincidan. ¿Qué JOIN elegís?
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(['INNER', 'LEFT', 'RIGHT', 'FULL'] as JoinType[]).map((opt) => {
            const isSelected = challengeAnswer === opt;
            const isCorrect = opt === 'LEFT';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChallenge(opt)}
                className={`py-3 px-4 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? isCorrect
                      ? 'bg-emerald-50 border-[#059669] text-[#064E3B]'
                      : 'bg-red-50 border-[#DC2626] text-[#7F1D1D]'
                    : 'bg-slate-50 border-slate-300 hover:border-slate-400 text-[#0F2942]'
                }`}
              >
                {opt === 'FULL' ? 'FULL JOIN' : `${opt} JOIN`}
              </button>
            );
          })}
        </div>

        {challengeAnswer === 'LEFT' && (
          <div className="p-4 rounded-lg bg-emerald-50/80 border border-emerald-200 text-sm text-emerald-950 flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
            <span>
              <strong>¡Clase 02 completada!</strong> Con <span className="font-mono font-bold">LEFT JOIN</span>{' '}
              conservamos todas las filas de <span className="font-mono font-semibold">VENTAS</span> (izquierda),
              incluyendo <span className="font-mono font-semibold">V-003</span> con <span className="font-mono">NULL</span>{' '}
              en los datos de cliente, y dejamos afuera a Carla porque no compró.
            </span>
          </div>
        )}

        {challengeAnswer && challengeAnswer !== 'LEFT' && (
          <p className="text-sm font-medium text-[#DC2626]">
            Probá ese tipo de unión en el simulador: fijate si conserva la venta V-003 y si excluye a Carla.
          </p>
        )}
      </div>
    </section>
  );
}
