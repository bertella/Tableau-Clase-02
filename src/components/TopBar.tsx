import { Check } from 'lucide-react';
import { ModuleId } from '../types/curriculum';

interface TopBarProps {
  activeModule: ModuleId;
  completedModules: ModuleId[];
  onSelectModule: (id: ModuleId) => void;
  onPrimaryAction: () => void;
}

const MODULES: { id: ModuleId; shortLabel: string }[] = [
  { id: 'module1', shortLabel: 'Tablas planas' },
  { id: 'module2', shortLabel: 'Modelo relacional' },
  { id: 'module3', shortLabel: 'Relaciones' },
  { id: 'module4', shortLabel: 'Simulador JOIN' },
  { id: 'module5', shortLabel: 'Dim. y medidas' },
];

export function TopBar({
  activeModule,
  completedModules,
  onSelectModule,
  onPrimaryAction,
}: TopBarProps) {
  const activeIndex = MODULES.findIndex((m) => m.id === activeModule);
  const progressPercent = Math.round((completedModules.length / MODULES.length) * 100);
  const isLastModule = activeModule === 'module5';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectModule('module1')}
          className="text-base sm:text-lg font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
        >
          Tableau · Clase 02
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Módulos del curso"
          className="hidden lg:flex items-center gap-5 text-sm font-medium"
        >
          {MODULES.map((mod, idx) => {
            const isActive = mod.id === activeModule;
            const isDone = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`relative py-4 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'text-[#0F2942] font-bold'
                    : 'text-slate-700 hover:text-[#0F2942]'
                }`}
              >
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">0{idx + 1}</span>
                <span>{mod.shortLabel}</span>
                {isDone && (
                  <Check className="w-3.5 h-3.5 text-[#059669]" aria-label="Completado" />
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#1E3A5F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {isLastModule ? 'Volver al inicio' : `Ir a Módulo 0${activeIndex + 2}`}
          </button>
        </div>
      </div>

      {/* Tablet/Mobile horizontal module strip */}
      <div className="flex lg:hidden border-t border-slate-100 overflow-x-auto px-4 gap-4">
        {MODULES.map((mod, idx) => {
          const isActive = mod.id === activeModule;
          const isDone = completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className={`py-2.5 text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[#2563EB] text-[#0F2942] font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              <span className="font-mono tabular-nums">0{idx + 1}</span>
              <span>{mod.shortLabel}</span>
              {isDone && <Check className="w-3 h-3 text-[#059669]" />}
            </button>
          );
        })}
      </div>

      {/* Subtle course progress line */}
      <div
        className="w-full h-1 bg-slate-100"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso de la clase"
      >
        <div
          className="h-full bg-[#2563EB] transition-all duration-300 ease-out"
          style={{ width: `${Math.max(12, progressPercent)}%` }}
        />
      </div>
    </header>
  );
}
