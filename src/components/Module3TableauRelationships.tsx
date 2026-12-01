import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  CARD_11_DNI,
  CARD_11_PERSONAS,
  CARD_1N_CLIENTES,
  CARD_1N_PEDIDOS,
  CARD_NN_ACTORES,
  CARD_NN_DETALLE,
  CARD_NN_PELICULAS,
  CARD_NN_PLANA,
} from '../data/springfieldData';

interface Module3TableauRelationshipsProps {
  onComplete: () => void;
  isCompleted: boolean;
}

type CardinalityFilter = 'all' | '1:1' | '1:N' | 'N:N';

export function Module3TableauRelationships({
  onComplete,
  isCompleted,
}: Module3TableauRelationshipsProps) {
  const [filter, setFilter] = useState<CardinalityFilter>('all');

  // Relación 1:1 (PERSONA <-> DNI)
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('P-01');

  // Relación 1:N (CLIENTES -> PEDIDOS)
  const [selectedClientId, setSelectedClientId] = useState<number>(101);

  // Relación N:N (PELICULAS <-> ACTORES)
  const [nnView, setNnView] = useState<'problem' | 'solution'>('solution');
  const [selectedPeliId, setSelectedPeliId] = useState<string | null>('P-01');
  const [selectedActorId, setSelectedActorId] = useState<string | null>(null);

  // Comprobación final de cardinalidad
  const [quizAnswer, setQuizAnswer] = useState<'1:1' | '1:N' | 'N:N' | null>(null);

  const selectedPersona =
    CARD_11_PERSONAS.find((p) => p.id_persona === selectedPersonaId) ?? CARD_11_PERSONAS[0];

  function handleSelectDni(idDni: string) {
    const owner = CARD_11_PERSONAS.find((p) => p.id_dni === idDni);
    if (owner) setSelectedPersonaId(owner.id_persona);
  }

  function handleQuiz(choice: '1:1' | '1:N' | 'N:N') {
    setQuizAnswer(choice);
    if (choice === '1:1') {
      onComplete();
    }
  }

  return (
    <section className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-300">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <span>Módulo 03</span>
            <span aria-hidden="true">·</span>
            <span>Tipos de relaciones (Cardinalidad)</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#047857] font-bold">Completado</span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] [text-wrap:balance]">
            Cardinalidad entre tablas: 1:1, 1:N y N:N
          </h1>
          <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
            La cardinalidad define cuántas filas de una tabla pueden vincularse con las de otra. Hacé clic en los
            registros de cada ejemplo para comprobar cómo funciona cada tipo de relación.
          </p>
        </div>

        {/* Filtro rápido */}
        <div className="inline-flex flex-wrap p-1 bg-slate-200/80 rounded-lg gap-1 self-start lg:self-end shrink-0">
          {(
            [
              { id: 'all', label: 'Ver todas' },
              { id: '1:1', label: '1 : 1' },
              { id: '1:N', label: '1 : N' },
              { id: 'N:N', label: 'N : N' },
            ] as { id: CardinalityFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-4 py-2 text-sm font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === item.id
                  ? 'bg-[#0F2942] text-white shadow-xs'
                  : 'text-slate-800 hover:bg-white/70'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {/* 1. RELACIÓN 1:1 (PERSONA a DNI) */}
        {(filter === 'all' || filter === '1:1') && (
          <div className="bg-white border border-slate-300 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0F172A]">Relación 1 : 1 (Uno a Uno)</h2>
                <p className="text-base text-slate-800 leading-relaxed">
                  Una <strong className="text-[#0F2942]">PERSONA</strong> referencia a un único{' '}
                  <strong className="text-[#0F2942]">DNI</strong>, y ese DNI pertenece pura y exclusivamente a esa
                  misma persona.
                </p>
              </div>
              <span className="text-sm font-mono font-bold text-[#1D4ED8]">1 Persona ↔ 1 Único DNI</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Tabla PERSONA */}
              <div className="lg:col-span-5 border-2 border-slate-400 rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 text-sm font-bold text-center text-[#0F172A]">
                  PERSONA
                </div>
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                      <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_Persona</th>
                      <th className="py-2.5 px-4 font-bold">Nombre</th>
                      <th className="py-2.5 px-4 bg-amber-100 font-bold">ID_DNI (FK)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                    {CARD_11_PERSONAS.map((p) => {
                      const isSelected = selectedPersona.id_persona === p.id_persona;
                      return (
                        <tr
                          key={p.id_persona}
                          onClick={() => setSelectedPersonaId(p.id_persona)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50 font-semibold ring-2 ring-inset ring-[#2563EB]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold tabular-nums">
                            {p.id_persona}
                          </td>
                          <td className="py-3 px-4">{p.nombre}</td>
                          <td className="py-3 px-4 bg-amber-50 font-mono font-bold text-[#1D4ED8] tabular-nums">
                            {p.id_dni}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Conector central 1:1 */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center text-center gap-1.5 py-2">
                <span className="text-sm font-bold text-[#0F172A]">RELACIÓN 1 : 1</span>
                <span className="font-mono text-sm font-bold text-[#1D4ED8]">
                  {selectedPersona.id_persona} ↔ {selectedPersona.id_dni}
                </span>
                <span className="text-sm text-slate-700 font-medium">Vínculo exclusivo</span>
              </div>

              {/* Tabla DNI */}
              <div className="lg:col-span-5 border-2 border-slate-400 rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 text-sm font-bold text-center text-[#0F172A]">
                  DNI
                </div>
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                      <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_DNI (PK)</th>
                      <th className="py-2.5 px-4 font-bold">Número DNI</th>
                      <th className="py-2.5 px-4 font-bold">Emisión</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                    {CARD_11_DNI.map((d) => {
                      const matches = d.id_dni === selectedPersona.id_dni;
                      return (
                        <tr
                          key={d.id_dni}
                          onClick={() => handleSelectDni(d.id_dni)}
                          className={`cursor-pointer transition-colors ${
                            matches
                              ? 'bg-blue-50 font-semibold ring-2 ring-inset ring-[#2563EB]'
                              : 'bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold tabular-nums">
                            {d.id_dni}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold tabular-nums">{d.numero_dni}</td>
                          <td className="py-3 px-4 font-mono tabular-nums">{d.fecha_emision}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. RELACIÓN 1:N (CLIENTES a PEDIDOS) */}
        {(filter === 'all' || filter === '1:N') && (
          <div className="bg-white border border-slate-300 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0F172A]">Relación 1 : N (Uno a Muchos)</h2>
                <p className="text-base text-slate-800 leading-relaxed">
                  Un cliente aparece <strong>una vez</strong> en <span className="font-mono font-semibold">CLIENTES</span>,
                  pero puede tener <strong>muchos pedidos</strong> en{' '}
                  <span className="font-mono font-semibold">PEDIDOS</span>. Hacé clic en un cliente para ver sus compras.
                </p>
              </div>
              <span className="text-sm font-mono font-bold text-[#1D4ED8]">1 Cliente → N Pedidos</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Tabla CLIENTES */}
              <div className="lg:col-span-5 border-2 border-slate-400 rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 text-sm font-bold text-center text-[#0F172A]">
                  CLIENTES
                </div>
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                      <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_Cliente</th>
                      <th className="py-2.5 px-4 font-bold">Nombre</th>
                      <th className="py-2.5 px-4 font-bold">Ciudad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                    {CARD_1N_CLIENTES.map((c) => {
                      const isSelected = selectedClientId === c.id_cliente;
                      return (
                        <tr
                          key={c.id_cliente}
                          onClick={() => setSelectedClientId(c.id_cliente)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'ring-2 ring-inset ring-[#2563EB] bg-blue-50 font-semibold' : 'hover:bg-slate-50'
                          }`}
                        >
                          <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold tabular-nums">
                            {c.id_cliente}
                          </td>
                          <td className="py-3 px-4">{c.nombre}</td>
                          <td className="py-3 px-4">{c.ciudad}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Conector visual */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center text-center gap-1.5 py-2">
                <span className="text-sm font-bold text-[#0F172A]">RELACIÓN 1 : N</span>
                <span className="font-mono text-sm font-bold text-[#1D4ED8]">
                  ID_Cliente = {selectedClientId}
                </span>
                <span className="text-sm text-slate-700 font-medium tabular-nums">
                  {CARD_1N_PEDIDOS.filter((p) => p.id_cliente === selectedClientId).length} pedidos asociados
                </span>
              </div>

              {/* Tabla PEDIDOS */}
              <div className="lg:col-span-5 border-2 border-slate-400 rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-300 text-sm font-bold text-center text-[#0F172A]">
                  PEDIDOS
                </div>
                <table className="w-full text-left text-sm sm:text-base border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                      <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_Pedido</th>
                      <th className="py-2.5 px-4 font-bold">ID_Cliente</th>
                      <th className="py-2.5 px-4 font-bold">Fecha</th>
                      <th className="py-2.5 px-4 font-bold text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                    {CARD_1N_PEDIDOS.map((p) => {
                      const matches = p.id_cliente === selectedClientId;
                      return (
                        <tr
                          key={p.id_pedido}
                          className={matches ? 'bg-blue-50 font-semibold' : 'bg-slate-50/70 text-slate-600'}
                        >
                          <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold tabular-nums">{p.id_pedido}</td>
                          <td className="py-3 px-4 font-mono font-bold text-[#1D4ED8] tabular-nums">{p.id_cliente}</td>
                          <td className="py-3 px-4 font-mono tabular-nums">{p.fecha}</td>
                          <td className="py-3 px-4 font-mono text-right tabular-nums">{p.monto}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. RELACIÓN N:N (PELICULAS a ACTORES) */}
        {(filter === 'all' || filter === 'N:N') && (
          <div className="bg-white border border-slate-300 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0F172A]">Relación N : N (Muchos a Muchos)</h2>
                <p className="text-base text-slate-800 leading-relaxed">
                  Una película tiene varios actores, y un actor trabaja en varias películas. Se resuelve creando una{' '}
                  <strong>tabla intermedia</strong> con ambas claves foráneas.
                </p>
              </div>
              <div className="inline-flex p-1 bg-slate-200/80 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setNnView('problem')}
                  className={`px-3.5 py-2 text-sm font-bold rounded-md transition-colors cursor-pointer ${
                    nnView === 'problem' ? 'bg-white text-[#B91C1C] shadow-xs' : 'text-slate-800'
                  }`}
                >
                  Sin tabla puente (Error)
                </button>
                <button
                  type="button"
                  onClick={() => setNnView('solution')}
                  className={`px-3.5 py-2 text-sm font-bold rounded-md transition-colors cursor-pointer ${
                    nnView === 'solution' ? 'bg-white text-[#047857] shadow-xs' : 'text-slate-800'
                  }`}
                >
                  Con DETALLE_PELICULAS (Solución)
                </button>
              </div>
            </div>

            {nnView === 'problem' ? (
              <div className="space-y-4">
                <div className="border-2 border-[#DC2626] rounded-lg overflow-hidden">
                  <table className="w-full text-left text-sm sm:text-base border-collapse">
                    <thead>
                      <tr className="bg-red-100/80 border-b border-red-300 text-[#0F172A]">
                        <th className="py-3 px-4 font-bold">Película</th>
                        <th className="py-3 px-4 font-bold text-right">Año</th>
                        <th className="py-3 px-4 font-bold">Actor</th>
                        <th className="py-3 px-4 font-bold">País del Actor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                      {CARD_NN_PLANA.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3 px-4 font-semibold">{row.pelicula}</td>
                          <td className="py-3 px-4 font-mono text-right tabular-nums">{row.anio}</td>
                          <td className="py-3 px-4">{row.actor}</td>
                          <td className="py-3 px-4">{row.pais}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-start gap-2.5 text-sm font-medium text-[#B91C1C]">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    En una sola tabla se repiten el título &ldquo;El Secreto de sus Ojos&rdquo; (2009) y el país de
                    Ricardo Darín (&ldquo;Argentina&rdquo;).
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* PELICULAS */}
                  <div className="border-2 border-[#2563EB] rounded-lg overflow-hidden">
                    <div className="px-4 py-2.5 bg-blue-100/80 border-b border-blue-300 text-sm font-bold text-center text-[#0F172A]">
                      PELICULAS
                    </div>
                    <table className="w-full text-left text-sm sm:text-base border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                          <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_Peli (PK)</th>
                          <th className="py-2.5 px-4 font-bold">Título</th>
                          <th className="py-2.5 px-4 font-bold text-right">Año</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                        {CARD_NN_PELICULAS.map((p) => (
                          <tr
                            key={p.id_peli}
                            onClick={() => {
                              setSelectedPeliId(p.id_peli);
                              setSelectedActorId(null);
                            }}
                            className={`cursor-pointer ${
                              selectedPeliId === p.id_peli ? 'bg-blue-50 font-semibold' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold">{p.id_peli}</td>
                            <td className="py-3 px-4">{p.titulo}</td>
                            <td className="py-3 px-4 font-mono text-right tabular-nums">{p.anio}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* ACTORES */}
                  <div className="border-2 border-[#2563EB] rounded-lg overflow-hidden">
                    <div className="px-4 py-2.5 bg-blue-100/80 border-b border-blue-300 text-sm font-bold text-center text-[#0F172A]">
                      ACTORES
                    </div>
                    <table className="w-full text-left text-sm sm:text-base border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 bg-white text-[#0F172A]">
                          <th className="py-2.5 px-4 bg-amber-200 font-bold">ID_Actor (PK)</th>
                          <th className="py-2.5 px-4 font-bold">Nombre</th>
                          <th className="py-2.5 px-4 font-bold">País</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-[#0F172A]">
                        {CARD_NN_ACTORES.map((a) => (
                          <tr
                            key={a.id_actor}
                            onClick={() => {
                              setSelectedActorId(a.id_actor);
                              setSelectedPeliId(null);
                            }}
                            className={`cursor-pointer ${
                              selectedActorId === a.id_actor ? 'bg-blue-50 font-semibold' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-3 px-4 bg-amber-100/70 font-mono font-bold">{a.id_actor}</td>
                            <td className="py-3 px-4">{a.nombre}</td>
                            <td className="py-3 px-4">{a.pais}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Tabla intermedia DETALLE_PELICULAS */}
                <div className="max-w-lg mx-auto border-2 border-[#16A34A] rounded-lg overflow-hidden">
                  <div className="px-4 py-2.5 bg-emerald-100 border-b border-emerald-300 text-sm font-bold text-center text-[#0F172A]">
                    DETALLE_PELICULAS (Tabla intermedia)
                  </div>
                  <table className="w-full text-left text-sm sm:text-base border-collapse">
                    <thead>
                      <tr className="border-b border-emerald-300 bg-amber-200 text-[#0F172A]">
                        <th className="py-2.5 px-5 font-mono font-bold">ID_Peli (FK)</th>
                        <th className="py-2.5 px-5 font-mono font-bold">ID_Actor (FK)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-200 bg-amber-50 font-mono font-bold text-[#0F172A]">
                      {CARD_NN_DETALLE.map((d, idx) => {
                        const highlighted =
                          (selectedPeliId && d.id_peli === selectedPeliId) ||
                          (selectedActorId && d.id_actor === selectedActorId);
                        return (
                          <tr
                            key={idx}
                            className={highlighted ? 'bg-emerald-100 text-[#064E3B]' : 'text-slate-700'}
                          >
                            <td className="py-3 px-5">{d.id_peli}</td>
                            <td className="py-3 px-5">{d.id_actor}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Comprobación rápida de cardinalidad */}
      <div className="bg-white border border-slate-300 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-bold text-[#1D4ED8]">Comprobación rápida</p>
          <h3 className="text-lg font-bold text-[#0F172A]">
            Si cada ciudadano tiene un único pasaporte vigente y cada pasaporte pertenece exclusivamente a ese
            ciudadano, ¿qué tipo de relación existe?
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(
            [
              { id: '1:1', label: 'Relación 1 : 1 (Uno a Uno)' },
              { id: '1:N', label: 'Relación 1 : N (Uno a Muchos)' },
              { id: 'N:N', label: 'Relación N : N (Muchos a Muchos)' },
            ] as { id: '1:1' | '1:N' | 'N:N'; label: string }[]
          ).map((opt) => {
            const isSelected = quizAnswer === opt.id;
            const isCorrect = opt.id === '1:1';
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleQuiz(opt.id)}
                className={`p-4 rounded-lg border text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? isCorrect
                      ? 'bg-emerald-50 border-[#059669] text-[#064E3B]'
                      : 'bg-red-50 border-[#DC2626] text-[#7F1D1D]'
                    : 'bg-slate-50 border-slate-300 hover:border-slate-400 text-[#0F172A]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {quizAnswer === '1:1' && (
          <div className="flex items-center gap-2 text-sm font-semibold text-[#047857]">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Exacto: es una relación 1 : 1 exclusiva, igual que PERSONA y DNI.</span>
          </div>
        )}
        {quizAnswer && quizAnswer !== '1:1' && (
          <p className="text-sm font-medium text-[#B91C1C]">
            Revisá el ejemplo de PERSONA y DNI: ninguna de las dos partes puede repetirse con otra.
          </p>
        )}
      </div>
    </section>
  );
}
