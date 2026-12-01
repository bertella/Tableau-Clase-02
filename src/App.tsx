import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Module1FlatTables } from './components/Module1FlatTables';
import { TopBar } from './components/TopBar';
import { ModuleId } from './types/curriculum';

const Module2RelationalModel = lazy(() =>
  import('./components/Module2RelationalModel').then((m) => ({ default: m.Module2RelationalModel }))
);
const Module3TableauRelationships = lazy(() =>
  import('./components/Module3TableauRelationships').then((m) => ({
    default: m.Module3TableauRelationships,
  }))
);
const Module4JoinSimulator = lazy(() =>
  import('./components/Module4JoinSimulator').then((m) => ({ default: m.Module4JoinSimulator }))
);
const Module5DimensionsMeasures = lazy(() =>
  import('./components/Module5DimensionsMeasures').then((m) => ({
    default: m.Module5DimensionsMeasures,
  }))
);

const MODULE_ORDER: ModuleId[] = ['module1', 'module2', 'module3', 'module4', 'module5'];

const MODULE_PATHS: Record<ModuleId, string> = {
  module1: '/tablas-planas',
  module2: '/modelo-relacional',
  module3: '/relaciones',
  module4: '/simulador-join',
  module5: '/dimensiones-y-medidas',
};

function getModuleFromPathname(pathname: string): ModuleId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.keys(MODULE_PATHS) as ModuleId[]).find(
    (key) => MODULE_PATHS[key] === clean
  );
  return match ?? 'module1';
}

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>(() =>
    getModuleFromPathname(window.location.pathname)
  );
  const [completedModules, setCompletedModules] = useState<ModuleId[]>([]);

  const currentIdx = MODULE_ORDER.indexOf(activeModule);

  useEffect(() => {
    function handlePopState() {
      setActiveModule(getModuleFromPathname(window.location.pathname));
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function markCompleted(id: ModuleId) {
    setCompletedModules((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function goToModule(id: ModuleId) {
    setActiveModule(id);
    const targetPath = id === 'module1' ? '/' : MODULE_PATHS[id];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ moduleId: id }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePrimaryAction() {
    if (activeModule === 'module5') {
      goToModule('module1');
    } else {
      const next = MODULE_ORDER[currentIdx + 1];
      if (next) goToModule(next);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeModule={activeModule}
        completedModules={completedModules}
        onSelectModule={goToModule}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <Suspense
          fallback={
            <div className="py-16 text-center text-sm font-medium text-slate-600">
              Cargando módulo interactivo...
            </div>
          }
        >
          {activeModule === 'module1' && (
            <Module1FlatTables
              onComplete={() => markCompleted('module1')}
              isCompleted={completedModules.includes('module1')}
            />
          )}
          {activeModule === 'module2' && (
            <Module2RelationalModel
              onComplete={() => markCompleted('module2')}
              isCompleted={completedModules.includes('module2')}
            />
          )}
          {activeModule === 'module3' && (
            <Module3TableauRelationships
              onComplete={() => markCompleted('module3')}
              isCompleted={completedModules.includes('module3')}
            />
          )}
          {activeModule === 'module4' && (
            <Module4JoinSimulator
              onComplete={() => markCompleted('module4')}
              isCompleted={completedModules.includes('module4')}
            />
          )}
          {activeModule === 'module5' && (
            <Module5DimensionsMeasures
              onComplete={() => markCompleted('module5')}
              isCompleted={completedModules.includes('module5')}
            />
          )}
        </Suspense>

        {/* Navegación inferior entre módulos */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
          {currentIdx > 0 ? (
            <button
              type="button"
              onClick={() => goToModule(MODULE_ORDER[currentIdx - 1])}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Módulo anterior</span>
            </button>
          ) : (
            <div />
          )}

          {currentIdx < MODULE_ORDER.length - 1 && (
            <button
              type="button"
              onClick={() => {
                markCompleted(activeModule);
                goToModule(MODULE_ORDER[currentIdx + 1]);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              <span>Continuar al Módulo 0{currentIdx + 2}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
