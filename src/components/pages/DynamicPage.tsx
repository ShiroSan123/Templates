import React from 'react';

interface DynamicPageProps {
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  className?: string;
}

const DynamicPage: React.FC<DynamicPageProps> = ({
  components,
  tags = [],
  className = '',
}) => {
  const baseClass = tags.includes('glass')
    ? 'bg-glass'
    : tags.includes('gradient')
    ? 'bg-gradient'
    : 'bg-solid';

  const accentClass = tags.includes('teal-accent')
    ? 'teal-accent'
    : tags.includes('coral-accent')
    ? 'coral-accent'
    : 'teal-accent';

  if (components.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        Нет компонентов для отображения
      </div>
    );
  }

  return (
    <div className={`${baseClass} ${accentClass} ${className}`}>
      {components.map((Comp, i) => (
        <Comp key={i} tags={tags} />
      ))}
    </div>
  );
};

export default DynamicPage;
