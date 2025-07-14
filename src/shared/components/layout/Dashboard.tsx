import React, { useEffect, useState, useMemo } from 'react';
import { Chart } from 'react-google-charts';
import { useAppContext } from '@/app/AppContext';
import { supabase } from '@/shared/utils/supabaseClient';
import { bg, text, cardBg, accentText, subtleText } from '@/data/theme';
import type { FullTask } from '@/shared/types';

const Dashboard: React.FC = () => {
  const { settings } = useAppContext();
  const dark = settings.darkMode;
	const safeDate = (d?: string) => (d ? new Date(d) : new Date());

  /* ---------- 1. Загружаем задачи и имена ---------- */
  const [tasks, setTasks] = useState<FullTask[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});

  useEffect(() => {
    const load = async () => {
      // задачи
      const { data: t } = await supabase.from('tasks').select('*');
      setTasks(t ?? []);

      // имена из profiles
      const { data: p } = await supabase.from('profiles').select('id, name');
      const map: Record<string, string> = {};
      p?.forEach(u => (map[u.id] = u.name));
      setNames(map);
    };
    load();
  }, []);

  /* ---------- 2. KPI ---------- */
  const kpi = useMemo(() => {
    const active    = tasks.filter(t => t.status === 'active').length;
    const overdue = tasks.filter(
			t =>
				t.status === 'active' &&
				t.due_date &&
				new Date(t.due_date) < new Date() &&
				!t.date_completed
		).length;
    const completed = tasks.filter(t => ['completed', 'completedLate'].includes(t.status)).length;
    return { active, overdue, completed };
  }, [tasks]);

  /* ---------- 3. График ---------- */
  // просто группируем по неделям за последние 4 недели
	const [viewMode, setViewMode] = useState<'week' | 'day'>('week'); // week по умолчанию
	const [span, setSpan] = useState(4); // кол-во дней или недель

	const trendData = useMemo(() => {
		const now = new Date();
		const bucketMs = viewMode === 'week' ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
		const points: { label: string; to: Date }[] = [];

		for (let i = span - 1; i >= 0; i--) {
			const to = new Date(now);
			to.setTime(to.getTime() - i * bucketMs);
			to.setHours(23, 59, 59, 999);

			const from = new Date(to);
			from.setTime(from.getTime() - (bucketMs - 1));
			from.setHours(0, 0, 0, 0);

			const label =
				viewMode === 'week'
					? from.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })
					: from.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' });
			points.push({ label, to });
		}

		const header = [viewMode === 'week' ? 'Неделя' : 'День', 'Активные', 'Просрочено', 'Завершено'];
		const rows = points.map(({ label, to }) => {
			const activeAtDate = tasks.filter(t => {
				const created = safeDate((t as any).created_at ?? t.date_received);
				const due = t.due_date ? new Date(t.due_date) : null;
				const done = t.date_completed ? new Date(t.date_completed) : null;
				if (created > to) return false;
				if (done && done <= to) return false;
				const isOverdue = !!(due && due < to && (!done || done > to));
				return !isOverdue;
			}).length;

			const overdueAtDate = tasks.filter(t => {
				const created = safeDate((t as any).created_at ?? t.date_received);
				const due = t.due_date ? new Date(t.due_date) : null;
				const done = t.date_completed ? new Date(t.date_completed) : null;
				if (created > to) return false;
				if (done && done <= to) return false;
				return !!(due && due < to);
			}).length;

			const completedInBucket = tasks.filter(t => {
				const done = t.date_completed ? new Date(t.date_completed) : null;
				if (!done) return false;
				const from = new Date(to);
				from.setTime(from.getTime() - (bucketMs - 1));
				from.setHours(0, 0, 0, 0);
				return done >= from && done <= to;
			}).length;

			return [label, activeAtDate, overdueAtDate, completedInBucket];
		});

		return [header, ...rows];
	}, [tasks, span, viewMode]);

  /* ---------- 4. Топ-5 перегруженных ---------- */
  const overloaded = useMemo(() => {
		const map: Record<string, { tasks: number; overdue: number }> = {};

		tasks
			.filter(t => t.status === 'active')                // ← ONLY active
			.forEach(t => {
				const id = t.assigned_to ?? t.author_id;
				if (!id) return;

				map[id] = map[id] || { tasks: 0, overdue: 0 };
				map[id].tasks++;

				if (t.due_date && new Date(t.due_date) < new Date()) {
					map[id].overdue++;
				}
			});

		return Object.entries(map)
			.map(([id, v]) => ({ name: names[id] || id, ...v }))
			.sort((a, b) => b.tasks - a.tasks)
			.slice(0, 5);
	}, [tasks, names]);

  /* ---------- 5. Alert ---------- */
  const isBurning = kpi.overdue > 0 || overloaded.some(e => e.overdue > 2);

  /* ---------- 6. Render ---------- */
  return (
    <div className={`p-6 min-h-screen ${bg(dark)} ${text(dark)}`}>
      {isBurning && (
        <div className={`border-l-4 border-red-500 p-4 mb-6 rounded ${dark ? 'bg-red-900/50 text-red-200' : 'bg-red-100 text-red-700'}`}>
          ⚠️ Внимание! Есть просроченные задачи или перегруженные сотрудники
        </div>
      )}

      <h1 className={`text-2xl font-bold mb-6 ${accentText(dark)}`}>Обзор выполнения задач</h1>

      {/* KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Просроченные', value: kpi.overdue, color: 'red' },
          { title: 'Активные',    value: kpi.active,  color: 'blue' },
          { title: 'Завершённые', value: kpi.completed, color: 'green' }
        ].map(({ title, value, color }) => (
          <div key={title} className={`p-6 rounded-lg shadow ${cardBg(dark)}`}>
            <h3 className={`text-lg font-medium ${subtleText(dark)}`}>{title}</h3>
            <p className={`text-3xl font-bold mt-2 ${accentText(dark)}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* График */}
			<div className={`p-6 rounded-lg shadow mb-8 ${cardBg(dark)}`}>
				<div className="flex justify-between items-center mb-4">
					<h2 className={`text-xl font-semibold ${text(dark)}`}>Динамика</h2>

					{/* выбор вида и масштаб */}
					<div className="flex items-center space-x-3">
						{/* переключатель Недели / Дни */}
						<select
							value={viewMode}
							onChange={e => {
								setViewMode(e.target.value as 'week' | 'day');
								setSpan(e.target.value === 'week' ? 4 : 14); // дефолт 4 недели или 14 дней
							}}
							className={`px-2 py-1 rounded text-sm ${dark ? 'bg-gray-700' : 'bg-gray-200'}`}
						>
							<option value="week">Недели</option>
							<option value="day">Дни</option>
						</select>

						{/* кнопки масштаба */}
						<button
							onClick={() => setSpan(s => Math.max(1, s - 1))}
							className={`px-2 py-1 rounded text-sm ${dark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
						>
							–
						</button>

						<select
							value={span}
							onChange={e => setSpan(Number(e.target.value))}
							className={`px-2 py-1 rounded text-sm ${dark ? 'bg-gray-700' : 'bg-gray-200'}`}
						>
							{(viewMode === 'week' ? [1, 2, 3, 4, 6, 8, 12] : [1, 3, 7, 14, 30, 60]).map(n => (
								<option key={n} value={n}>
									{n} {viewMode === 'week' ? 'нед.' : 'дн.'}
								</option>
							))}
						</select>

						<button
							onClick={() => setSpan(s => Math.min(viewMode === 'week' ? 12 : 60, s + 1))}
							className={`px-2 py-1 rounded text-sm ${dark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
						>
							+
						</button>
					</div>
				</div>

				<Chart
					chartType="LineChart"
					data={trendData}
					options={{
						backgroundColor: 'transparent',
						hAxis: { textStyle: { color: dark ? '#d1d5db' : '#6b7280' } },
						vAxis: { textStyle: { color: dark ? '#d1d5db' : '#6b7280' } },
						legend: { textStyle: { color: dark ? '#d1d5db' : '#6b7280' } },
						colors: ['#3b82f6', '#ef4444', '#10b981'],
						chartArea: { width: '80%', height: '70%' }
					}}
				/>
			</div>

      {/* Таблица */}
      <div className={`p-6 rounded-lg shadow ${cardBg(dark)}`}>
        <h2 className={`text-xl font-semibold mb-4 ${text(dark)}`}>Топ-5 перегруженных</h2>
        <div className="overflow-x-auto">
          <table className={`min-w-full divide-y ${dark ? 'divide-gray-700' : 'divide-gray-200'}`}>
            <thead className={dark ? 'bg-gray-700' : 'bg-gray-50'}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium ${subtleText(dark)}`}>Исполнитель</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${subtleText(dark)}`}>Задач</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${subtleText(dark)}`}>Просрочено</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark ? 'divide-gray-700' : 'divide-gray-200'}`}>
              {overloaded.map(e => (
                <tr key={e.name} className={`${dark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                  <td className={`px-6 py-4 font-medium ${text(dark)}`}>{e.name}</td>
                  <td className={`px-6 py-4 ${subtleText(dark)}`}>{e.tasks}</td>
                  <td className={`px-6 py-4 ${subtleText(dark)}`}>{e.overdue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;