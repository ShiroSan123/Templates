// src/components/KeyTopicsDisplay.tsx
import React from 'react';

const KeyTopicsDisplay = ({ topics }: { topics: string[] }) => {
  return (
    <div className="flex items-center">
      <div className="text-xs font-medium mr-2">Ключевые темы:</div>
      <div className="flex flex-wrap">
        {topics.map((topic, idx) => (
          <span 
            key={idx} 
            className="text-xs bg-purple-100 text-purple-800 rounded px-2 py-1 mr-1 mb-1"
          >
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
};

export default KeyTopicsDisplay;