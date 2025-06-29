import React from 'react';

interface DynamicPageProps {
  components: React.FC[];
}

const DynamicPage: React.FC<DynamicPageProps> = ({ components }) => {
  return (
    <div>
      {components.map((Component, index) => (
        <Component key={index} />
      ))}
    </div>
  );
};

export default DynamicPage;