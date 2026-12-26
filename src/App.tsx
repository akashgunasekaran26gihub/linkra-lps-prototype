import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { JobCardsListPage } from './pages/JobCardsListPage';
import { JobCardDetailPage } from './pages/JobCardDetailPage';
import { CreateJobCardPage } from './pages/CreateJobCardPage';
import { ProductionOverviewPage } from './pages/ProductionOverviewPage';
import { ProductionOrdersPage } from './pages/ProductionOrdersPage';
import { ProductionSchedulePage } from './pages/ProductionSchedulePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { QualityPage } from './pages/QualityPage';
import { QCDetailPage } from './pages/QCDetailPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ActivityPage } from './pages/ActivityPage';
import { AdminPage } from './pages/AdminPage';
import { AIOperationsPage } from './pages/AIOperationsPage';
import { CommunicationCenterPage } from './pages/CommunicationCenterPage';
import { DepartmentRequestsPage } from './pages/DepartmentRequestsPage';
import { TasksPage } from './pages/TasksPage';
import { HandoffsPage } from './pages/HandoffsPage';
import { SharedFilesPage } from './pages/SharedFilesPage';
import { NotificationsPage } from './pages/NotificationsPage';

export function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />

            <Route
              path="/production/overview"
              element={<ProductionOverviewPage mode="overview" />}
            />
            <Route
              path="/production/work-centers"
              element={<ProductionOverviewPage mode="work-centers" />}
            />
            <Route path="/production/job-cards" element={<JobCardsListPage />} />
            <Route
              path="/production/job-cards/create"
              element={<CreateJobCardPage />}
            />
            <Route
              path="/production/job-cards/:id"
              element={<JobCardDetailPage />}
            />
            <Route path="/production/orders" element={<ProductionOrdersPage />} />
            <Route
              path="/production/schedule"
              element={<ProductionSchedulePage />}
            />

            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />

            <Route path="/materials" element={<MaterialsPage />} />

            <Route path="/quality" element={<QualityPage />} />
            <Route path="/quality/inspection/:id" element={<QCDetailPage />} />

            <Route path="/communication" element={<CommunicationCenterPage />} />
            <Route
              path="/communication/requests"
              element={<DepartmentRequestsPage />}
            />
            <Route path="/communication/tasks" element={<TasksPage />} />
            <Route path="/communication/handoffs" element={<HandoffsPage />} />
            <Route path="/communication/files" element={<SharedFilesPage />} />
            <Route
              path="/communication/notifications"
              element={<NotificationsPage />}
            />

            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/admin" element={<AdminPage />} />

            <Route
              path="/ai"
              element={<AIOperationsPage section="AI Command Center" />}
            />
            <Route
              path="/ai/actions"
              element={<AIOperationsPage section="AI Actions" />}
            />
            <Route
              path="/ai/risks"
              element={<AIOperationsPage section="Risk Radar" />}
            />
            <Route
              path="/ai/recommendations"
              element={<AIOperationsPage section="Recommendations" />}
            />
            <Route
              path="/ai/automation"
              element={<AIOperationsPage section="Automation Rules" />}
            />
            <Route
              path="/ai/history"
              element={<AIOperationsPage section="AI History" />}
            />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
