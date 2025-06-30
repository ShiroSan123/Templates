import React from 'react';

interface DynamicPageProps {
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
}

const DynamicPage: React.FC<DynamicPageProps> = ({ components, tags = [] }) => {
  const baseClass = tags.includes('glass') ? 'bg-glass' : tags.includes('gradient') ? 'bg-gradient' : 'bg-solid';
  const accentClass = tags.includes('teal-accent') ? 'teal-accent' : tags.includes('coral-accent') ? 'coral-accent' : 'teal-accent';

  return (
    <div className={`${baseClass} ${accentClass}`}>
      {components.map((Component, index) => (
        <Component key={index} tags={tags} />
      ))}
    </div>
  );
};

export default DynamicPage;