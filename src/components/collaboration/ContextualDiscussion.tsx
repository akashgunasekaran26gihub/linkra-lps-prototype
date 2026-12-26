import React, { useState } from 'react';
import {
  AtSign,
  CheckSquare,
  Image as ImageIcon,
  Paperclip,
  Send,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { CONTROLLED_MENTIONS } from '../../mock/collaboration/mentions';
import { SETUP_IMAGE_SVG } from '../../mock/collaboration/files';
import { ChatAttachment, DepartmentName } from '../../types/collaboration';
import { Modal } from '../ui/Modal';
import { PriorityLevel } from '../../types/lps';

interface ContextualDiscussionProps {
  relatedRecordId: string;
  relatedRecordLink?: string;
  conversationId?: string;
  title?: string;
}

export const ContextualDiscussion: React.FC<ContextualDiscussionProps> = ({
  relatedRecordId,
  relatedRecordLink,
  conversationId,
  title,
}) => {
  const {
    messages,
    sendMessage,
    uploadMockFile,
    createTask,
    currentUser,
    currentRole,
  } = useAppState();

  const [draft, setDraft] = useState('');
  const [mentionOpen, setMentionOpen] = useState(false);
  const [selectedMentions, setSelectedMentions] = useState<string[]>([]);
  const [pendingAttachments, setPendingAttachments] = useState<ChatAttachment[]>([]);

  // Turn message into task modal
  const [taskModalMsg, setTaskModalMsg] = useState<string | null>(null);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDept, setTaskDept] = useState<DepartmentName>('Quality');
  const [taskAssignee, setTaskAssignee] = useState('Quality Manager');
  const [taskPriority, setTaskPriority] = useState<PriorityLevel>('High');
  const [taskDue, setTaskDue] = useState('Today, 4:00 PM');

  const recordMessages = messages.filter((m) =>
    conversationId
      ? m.conversationId === conversationId || m.relatedRecordId === relatedRecordId
      : m.relatedRecordId === relatedRecordId
  );

  const handleAttachMock = (kind: 'file' | 'image') => {
    const fileName =
      kind === 'image'
        ? `Inspection_${relatedRecordId}_${Date.now().toString().slice(-3)}.png`
        : `Note_${relatedRecordId}_${Date.now().toString().slice(-3)}.pdf`;
    const created = uploadMockFile({
      name: fileName,
      fileType: kind === 'image' ? 'PNG' : 'PDF',
      isImage: kind === 'image',
      previewUrl: kind === 'image' ? SETUP_IMAGE_SVG : undefined,
      category: kind === 'image' ? 'Inspection Images' : 'Work Instructions',
      size: kind === 'image' ? '820 KB' : '410 KB',
      uploadedBy: currentUser.name,
      department: currentRole === 'Quality Manager' ? 'Quality' : 'Production',
      relatedRecord: relatedRecordId,
      relatedLink: relatedRecordLink,
      version: 'v1',
      description: `Attached to ${relatedRecordId} discussion`,
      visibility: 'Related Teams',
    });

    setPendingAttachments((prev) => [
      ...prev,
      {
        id: `att-${Date.now()}`,
        name: created.name,
        kind,
        size: created.size,
        fileId: created.id,
      },
    ]);
  };

  const handleAddMention = (handle: string) => {
    if (!draft.includes(handle)) {
      setDraft((prev) => (prev ? `${prev} ${handle} ` : `${handle} `));
    }
    if (!selectedMentions.includes(handle)) {
      setSelectedMentions((prev) => [...prev, handle]);
    }
    setMentionOpen(false);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() && pendingAttachments.length === 0) return;
    sendMessage({
      conversationId,
      relatedRecordId,
      body: draft.trim(),
      mentions: selectedMentions,
      attachments: pendingAttachments,
    });
    setDraft('');
    setSelectedMentions([]);
    setPendingAttachments([]);
  };

  const openTaskFromMessage = (body: string) => {
    setTaskModalMsg(body);
    setTaskTitle(body.length > 55 ? `${body.slice(0, 52)}...` : body);
  };

  const handleCreateTask = () => {
    if (!taskTitle.trim()) return;
    createTask({
      title: taskTitle.trim(),
      description: taskModalMsg || taskTitle,
      assignedTo: taskAssignee,
      department: taskDept,
      priority: taskPriority,
      dueDate: taskDue,
      status: 'Open',
      relatedRecord: relatedRecordId,
      relatedLink: relatedRecordLink,
      attachments: [],
      checklist: [{ id: `chk-${Date.now()}`, label: 'Review & confirm action', done: false }],
    });
    setTaskModalMsg(null);
  };

  return (
    <div className="space-y-4">
      {title && (
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#17212B]">{title}</h3>
          <span className="font-mono text-xs text-[#667085]">
            {recordMessages.length} message{recordMessages.length === 1 ? '' : 's'}
          </span>
        </div>
      )}

      {/* Messages Feed */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {recordMessages.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#E3E8ED] bg-[#F6F8FA] p-6 text-center text-xs text-[#667085]">
            No discussion messages for {relatedRecordId} yet. Start a cross-department thread below.
          </div>
        ) : (
          recordMessages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA]/60 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#172B3A]">
                    {msg.senderName}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#167C80] border border-[#E3E8ED]">
                    {msg.department}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#667085]">{msg.timestamp}</span>
                  <button
                    type="button"
                    onClick={() => openTaskFromMessage(msg.body)}
                    title="Turn message into Task"
                    className="inline-flex items-center gap-1 rounded border border-[#E3E8ED] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#172B3A] hover:border-[#167C80] hover:text-[#167C80]"
                  >
                    <CheckSquare className="h-3 w-3" />
                    Create Task
                  </button>
                </div>
              </div>

              <p className="mt-1.5 text-sm text-[#17212B] leading-relaxed">
                {msg.body}
              </p>

              {msg.attachments && msg.attachments.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {msg.attachments.map((att) => (
                    <span
                      key={att.id}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E8ED] bg-white px-2.5 py-1 text-xs font-medium text-[#172B3A]"
                    >
                      {att.kind === 'image' ? (
                        <ImageIcon className="h-3.5 w-3.5 text-[#167C80]" />
                      ) : (
                        <Paperclip className="h-3.5 w-3.5 text-[#667085]" />
                      )}
                      {att.name}
                      <span className="text-[10px] text-[#667085]">({att.size})</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Pending Attachments */}
      {pendingAttachments.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {pendingAttachments.map((att) => (
            <span
              key={att.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#167C80]/10 px-3 py-1 text-xs font-medium text-[#167C80]"
            >
              {att.name}
            </span>
          ))}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={handleSend}
        className="rounded-lg border border-[#E3E8ED] bg-white p-3 space-y-2.5"
      >
        <textarea
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Add operational note or @mention a department for ${relatedRecordId}...`}
          className="w-full resize-none text-sm text-[#17212B] placeholder:text-[#667085] focus:outline-none"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8ED] pt-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleAttachMock('file')}
              className="inline-flex items-center gap-1 rounded-md border border-[#E3E8ED] px-2.5 py-1 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <Paperclip className="h-3.5 w-3.5 text-[#667085]" />
              Attach
            </button>
            <button
              type="button"
              onClick={() => handleAttachMock('image')}
              className="inline-flex items-center gap-1 rounded-md border border-[#E3E8ED] px-2.5 py-1 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <ImageIcon className="h-3.5 w-3.5 text-[#667085]" />
              Image
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMentionOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded-md border border-[#E3E8ED] px-2.5 py-1 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
              >
                <AtSign className="h-3.5 w-3.5 text-[#167C80]" />
                Mention
              </button>
              {mentionOpen && (
                <div className="absolute bottom-9 left-0 z-30 w-64 rounded-lg border border-[#E3E8ED] bg-white p-1 shadow-lg">
                  {CONTROLLED_MENTIONS.map((m) => (
                    <button
                      key={m.handle}
                      type="button"
                      onClick={() => handleAddMention(m.handle)}
                      className="flex w-full flex-col rounded px-2.5 py-1.5 text-left hover:bg-[#F6F8FA]"
                    >
                      <span className="text-xs font-semibold text-[#167C80]">
                        {m.handle}
                      </span>
                      <span className="text-[11px] text-[#667085]">{m.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#D71920] px-3.5 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Send className="h-3.5 w-3.5" />
            Send
          </button>
        </div>
      </form>

      {/* Create Task Modal */}
      <Modal
        open={Boolean(taskModalMsg)}
        onClose={() => setTaskModalMsg(null)}
        title="Create Task from Message"
        subtitle={`Linked Record: ${relatedRecordId}`}
        footer={
          <>
            <button
              type="button"
              onClick={() => setTaskModalMsg(null)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreateTask}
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
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Department
              </label>
              <select
                value={taskDept}
                onChange={(e) => setTaskDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                {['Quality', 'Production', 'Store', 'Maintenance', 'Engineering'].map(
                  (d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Assigned To
              </label>
              <input
                type="text"
                value={taskAssignee}
                onChange={(e) => setTaskAssignee(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Priority
              </label>
              <select
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value as PriorityLevel)}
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
                Due Date
              </label>
              <input
                type="text"
                value={taskDue}
                onChange={(e) => setTaskDue(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};
