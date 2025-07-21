import clsx from "clsx";

const CompactDescription: React.FC<{ raw: string }> = ({ raw }) => {
  if (!raw) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400 italic">
        Описание отсутствует
      </p>
    );
  }

  // --- проверяем, чек-лист ли это ---
  const isChecklist = /^\[(x| )\] \d+\./m.test(raw);

  if (isChecklist) {
    // берём только первые 2 пункта, чтобы не раздувать карточку
    const items = raw
      .split(/; |(?=\[.\] \d+\.)/)
      .slice(0, 2)
      .map((l, i) => {
        const m = l.match(/^\[(.)\] \d+\.\s*(.+)/);
        return m ? { done: m[1] === 'x', text: m[2] } : null;
      })
      .filter(Boolean);

    return (
      <ul className="space-y-1 text-sm">
        {items.map((it, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={it!.done}
              readOnly
              className="w-3 h-3 accent-blue-500"
            />
            <span
              className={clsx(
                'truncate',
                it!.done && 'line-through opacity-60'
              )}
            >
              {it!.text}
            </span>
          </li>
        ))}
        {raw.split(/; |(?=\[.\] \d+\.)/).length > 2 && (
          <li className="text-xs text-gray-400 dark:text-gray-500">
            + ещё пункты…
          </li>
        )}
      </ul>
    );
  }

  // Обычное описание
  return (
    <p className="text-sm line-clamp-2 whitespace-pre-wrap">{raw}</p>
  );
};

export default CompactDescription;