export const bg        = (d: boolean) => (d ? 'bg-gray-900' : 'bg-white');
export const text      = (d: boolean) => (d ? 'text-white' : 'text-gray-900');
export const cardBg    = (d: boolean) => (d ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200');
export const accent    = (d: boolean) => (d ? 'text-blue-400' : 'text-[var(--accent-color)]');
export const subtleText    = (d: boolean) => (d ? 'text-gray-300' : 'text-gray-600');
export const accentText = (dark: boolean) => dark ? 'text-blue-400' : 'text-[var(--accent-color)]';