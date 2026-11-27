import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import WorkPage from './pages/WorkPage';
import ServicesPage from './pages/ServicesPage';
import StoryPage from './pages/StoryPage';
import EstimatorPage from './pages/EstimatorPage';
import ConsultPage from './pages/ConsultPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { PROJECTS } from './data/studioData';

export default function App() {
  const [activePage, setActivePage] = useState('work');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [estimatorScope, setEstimatorScope] = useState('full');
  const [consultPrefill, setConsultPrefill] = useState(null);

  const selectedProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0]
    : null;

  function handleNavigate(page) {
    setSelectedProjectId(null);
    setActivePage(page);
    window.scrollTo(0, 0);
  }

  function handleOpenEstimator(scopeType = 'full') {
    setEstimatorScope(scopeType);
    setSelectedProjectId(null);
    setActivePage('estimator');
    window.scrollTo(0, 0);
  }

  function handleConsultWithEstimate(estimateInfo) {
    setConsultPrefill({
      scope: estimateInfo.scope,
      label: `${estimateInfo.config} • ${estimateInfo.tier}`,
      estimate: estimateInfo.estimate,
    });
    setSelectedProjectId(null);
    setActivePage('consult');
    window.scrollTo(0, 0);
  }

  function handleCommissionFromProject(project) {
    setConsultPrefill({
      scope: project.categories.includes('modular')
        ? 'Modular Kitchen'
        : project.categories.includes('commercial')
        ? 'Commercial / Retail'
        : 'Residential Home',
      label: project.title,
      estimate: null,
    });
    setSelectedProjectId(null);
    setActivePage('consult');
    window.scrollTo(0, 0);
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Header
        activePage={activePage}
        isDetail={Boolean(selectedProject)}
        onNavigate={handleNavigate}
        onBack={() => setSelectedProjectId(null)}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto pt-16 pb-20 md:pb-12">
        {selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            onSelectProject={(id) => setSelectedProjectId(id)}
            onBack={() => setSelectedProjectId(null)}
            onCommission={handleCommissionFromProject}
          />
        ) : activePage === 'work' ? (
          <WorkPage
            onSelectProject={(id) => setSelectedProjectId(id)}
            onNavigate={handleNavigate}
          />
        ) : activePage === 'services' ? (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenEstimator={handleOpenEstimator}
          />
        ) : activePage === 'story' ? (
          <StoryPage />
        ) : activePage === 'estimator' ? (
          <EstimatorPage
            key={estimatorScope}
            initialScope={estimatorScope}
            onConsultWithEstimate={handleConsultWithEstimate}
          />
        ) : (
          <ConsultPage prefillContext={consultPrefill} />
        )}
      </main>

      {!selectedProject && (
        <BottomNav activePage={activePage} onNavigate={handleNavigate} />
      )}
    </div>
  );
}
