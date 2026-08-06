import { createBrowserRouter } from 'react-router-dom';
import { OverviewPage } from './pages/Overview';
import { CurrentFunnelPage } from './pages/CurrentFunnel';
import { FirstRunPage } from './pages/FirstRun';
import { FirstRunInputPage } from './pages/FirstRunInput';
import { FirstRunExecutionPage } from './pages/FirstRunExecution';
import { FirstRunResultPage } from './pages/FirstRunResult';
import { WorkflowRevealPage } from './pages/WorkflowReveal';
import { ActivationPage } from './pages/Activation';
import { ExperimentsPage } from './pages/Experiments';
import { DocsPage } from './pages/Docs';

export const router = createBrowserRouter([
  { path: '/', element: <OverviewPage /> },
  { path: '/current-funnel', element: <CurrentFunnelPage /> },
  { path: '/first-run', element: <FirstRunPage /> },
  { path: '/first-run/input', element: <FirstRunInputPage /> },
  { path: '/first-run/execute', element: <FirstRunExecutionPage /> },
  { path: '/first-run/result', element: <FirstRunResultPage /> },
  { path: '/first-run/workflow', element: <WorkflowRevealPage /> },
  { path: '/activation', element: <ActivationPage /> },
  { path: '/experiments', element: <ExperimentsPage /> },
  { path: '/docs', element: <DocsPage /> },
]);
