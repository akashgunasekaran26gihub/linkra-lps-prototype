import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { GlobalSearchModal } from './GlobalSearchModal';
import { Modal } from '../ui/Modal';
import { useAppState } from '../../context/AppStateContext';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const { toastMessage } = useAppState();

  return (
    <div className="flex h-screen overflow-hidden bg-[#F6F8FA] text-[#17212B]">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <Topbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          onOpenHelp={() => setHelpOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>

      <GlobalSearchModal />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-[#16A34A]/30 bg-[#172B3A] px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Demo Help Modal */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="Linkra LPS — Prototype Demo Guide"
        subtitle="Meeting walkthrough & interactive capabilities"
      >
        <div className="space-y-3 text-sm text-[#667085]">
          <p>
            This interactive frontend prototype demonstrates the redesigned{' '}
            <strong className="text-[#17212B]">Linkra LPS Manufacturing Management System</strong>:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs">
            <li>
              <strong className="text-[#17212B]">Demo 1 (Job Card Workflow):</strong> Open{' '}
              <code>JC-1024</code> from Dashboard or Job Cards to inspect the 8-stage lifecycle,
              operations, materials, quality, and activity.
            </li>
            <li>
              <strong className="text-[#17212B]">Demo 2 (Kanban Board):</strong> Switch to{' '}
              <code>Kanban</code> in Job Cards to view Draft → Approved → Scheduled → In Progress → QC Pending → Rework → Completed.
            </li>
            <li>
              <strong className="text-[#17212B]">Demo 3 & 4 (Role Switching):</strong> Use{' '}
              <code>Demo Role</code> in the top bar to switch between Production Manager, Operator, Quality Manager, and Store / Materials.
            </li>
            <li>
              <strong className="text-[#17212B]">Global Search:</strong> Press{' '}
              <kbd className="rounded border px-1 py-0.5 text-[10px]">Ctrl + K</kbd> anytime to jump to any Job Card, Product, or QC Inspection.
            </li>
          </ul>
        </div>
      </Modal>
    </div>
  );
};
