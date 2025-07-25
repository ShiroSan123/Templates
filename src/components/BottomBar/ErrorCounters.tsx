import { useErrorCounts } from '@/shared/hooks/useErrorCounts';

export const ErrorCounters: React.FC = () => {
  const { red, yellow } = useErrorCounts();
  return (
    <div className="flex items-center space-x-3 text-sm">
      <span className="flex items-center">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5" />
        {red}
      </span>
      <span className="flex items-center">
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-1.5" />
        {yellow}
      </span>
    </div>
  );
};