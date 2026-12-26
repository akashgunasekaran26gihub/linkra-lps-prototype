import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';

interface AIOperationsPageProps {
  section:
    | 'AI Command Center'
    | 'AI Actions'
    | 'Risk Radar'
    | 'Recommendations'
    | 'Automation Rules'
    | 'AI History';
}

export const AIOperationsPage: React.FC<AIOperationsPageProps> = ({
  section,
}) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader
        title={section}
        subtitle="Advanced intelligence layer on top of Linkra LPS manufacturing operations"
        breadcrumbs={[
          { label: 'AI Operations', to: '/ai' },
          { label: section },
        ]}
        actions={
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Dashboard
          </button>
        }
      />

      <div className="rounded-lg border border-[#E3E8ED] bg-white p-8 text-center max-w-2xl">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#167C80]/10 text-[#167C80]">
          <Sparkles className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-[#17212B]">
          {section} — Module Placeholder
        </h2>
        <p className="mt-1.5 text-sm text-[#667085]">
          This route is wired into the{' '}
          <span className="font-medium text-[#172B3A]">AI Operations</span>{' '}
          module of the Linkra LPS navigation hierarchy. Core manufacturing
          workflows remain under Production, Products, Materials, and Quality.
        </p>
      </div>
    </div>
  );
};
