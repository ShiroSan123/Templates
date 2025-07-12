import React from 'react';
import { FullTask } from '../../../shared/types';
import { TaskCard } from './TaskCard';

interface Props {
  title: string;
  tasks: FullTask[];
  userMap: Record<string, any>;
  onClick: (t: FullTask) => void;
  onDelete: (id: string) => void; // ← новая пропса
}

export const TaskColumn: React.FC<Props> = ({ title, tasks, userMap, onClick, onDelete }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>

    {tasks.length === 0 && <p className="text-gray-500 text-center py-4">Нет задач</p>}

    <div className="space-y-3">
      {tasks.map(t => (
        <TaskCard
          key={t.id}
          task={t}
          authorName={userMap[t.author_id]?.name ?? t.author_id}
          assigneeName={t.assigned_to ? userMap[t.assigned_to]?.name : undefined}
          onClick={() => onClick(t)}
          onDelete={() => onDelete(t.id)}
          mode="column"
        />
      ))}
    </div>
  </div>
);
