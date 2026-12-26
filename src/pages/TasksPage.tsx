import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Paperclip, Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { Modal } from '../components/ui/Modal';
import { DepartmentName, TaskStatus } from '../types/collaboration';
import { PriorityLevel } from '../types/lps';

export const TasksPage: React.FC = () => {
  const { tasks, createTask, updateTaskStatus, toggleTaskChecklist } = useAppState();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [dept, setDept] = useState<DepartmentName>('Quality');
  const [assignee, setAssignee] = useState('Kumaravel S');
  const [priority, setPriority] = useState<PriorityLevel>('High');
  const [dueDate, setDueDate] = useState('Today, 4:00 PM');
  const [relatedRecord, setRelatedRecord] = useState('JC-1026');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (deptFilter !== 'All' && t.department !== deptFilter) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !(t.relatedRecord || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, search, statusFilter, deptFilter]);

  const handleCreate = () => {
    if (!title.trim()) return;
    createTask({
      title: title.trim(),
      description: desc.trim() || title.trim(),
      assignedTo: assignee,
      department: dept,
      priority,
      dueDate,
      status: 'Open',
      relatedRecord: relatedRecord || undefined,
      attachments: [],
      checklist: [{ id: `chk-${Date.now()}`, label: 'Complete verification', done: false }],
    });
    setCreateOpen(false);
    setTitle('');
    setDesc('');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Actionable Tasks"
        subtitle="Turn operational discussions and QC findings into tracked department tasks"
        breadcrumbs={[
          { label: 'Collaboration & Workflow', to: '/communication' },
          { label: 'Tasks' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Create Task
          </button>
        }
      />

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search tasks or related record (JC-1026)...',
        }}
        filters={[
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: ['Open', 'In Progress', 'Blocked', 'Completed', 'Cancelled'].map(
              (s) => ({ label: s, value: s })
            ),
          },
          {
            key: 'dept',
            label: 'Department',
            value: deptFilter,
            onChange: setDeptFilter,
            options: ['Production', 'Quality', 'Store', 'Maintenance'].map((d) => ({
              label: d,
              value: d,
            })),
          },
        ]}
        onReset={() => {
          setSearch('');
          setStatusFilter('All');
          setDeptFilter('All');
        }}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((task) => (
          <div
            key={task.id}
            className="rounded-xl border border-[#E3E8ED] bg-white p-5 space-y-3.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={task.status} />
                  <PriorityBadge priority={task.priority} />
                  {task.relatedRecord && (
                    <button
                      type="button"
                      onClick={() =>
                        task.relatedLink && navigate(task.relatedLink)
                      }
                      className="rounded bg-[#F6F8FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#167C80] border border-[#E3E8ED] hover:border-[#167C80]"
                    >
                      {task.relatedRecord}
                    </button>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-semibold text-[#17212B]">
                  {task.title}
                </h3>
                <p className="mt-1 text-xs text-[#667085]">{task.description}</p>
              </div>
            </div>

            {/* Checklist */}
            {task.checklist.length > 0 && (
              <div className="space-y-1.5 rounded-lg bg-[#F6F8FA] p-3 border border-[#E3E8ED]">
                {task.checklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-2 text-xs text-[#17212B] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleTaskChecklist(task.id, item.id)}
                      className="rounded border-[#CBD5E1] text-[#167C80]"
                    />
                    <span className={item.done ? 'line-through text-[#667085]' : ''}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {task.attachments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {task.attachments.map((att) => (
                  <span
                    key={att}
                    className="inline-flex items-center gap-1 rounded border border-[#E3E8ED] bg-[#F6F8FA] px-2 py-0.5 text-[11px] text-[#172B3A]"
                  >
                    <Paperclip className="h-3 w-3 text-[#667085]" />
                    {att}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8ED] pt-3 text-xs">
              <div className="text-[#667085]">
                Assigned: <strong className="text-[#17212B]">{task.assignedTo}</strong> ({task.department}) · Due: {task.dueDate}
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={task.status}
                  onChange={(e) =>
                    updateTaskStatus(task.id, e.target.value as TaskStatus)
                  }
                  className="h-7 rounded border border-[#E3E8ED] bg-[#F6F8FA] px-2 text-[11px] font-medium"
                >
                  {['Open', 'In Progress', 'Blocked', 'Completed', 'Cancelled'].map(
                    (s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    )
                  )}
                </select>
                {task.status !== 'Completed' && (
                  <button
                    type="button"
                    onClick={() => updateTaskStatus(task.id, 'Completed')}
                    className="inline-flex h-7 items-center gap-1 rounded bg-[#16A34A] px-2.5 text-[11px] font-semibold text-white"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Complete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Workflow Task"
        footer={
          <>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Create Task
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Review Drawing v3 before production"
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Department
              </label>
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                {['Quality', 'Production', 'Store', 'Maintenance'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Assigned To
              </label>
              <input
                type="text"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Related Record
              </label>
              <input
                type="text"
                value={relatedRecord}
                onChange={(e) => setRelatedRecord(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Due Date
            </label>
            <input
              type="text"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full rounded-md border border-[#E3E8ED] p-3 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
