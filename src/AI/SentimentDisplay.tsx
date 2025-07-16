// src/components/SentimentDisplay.tsx
import React from 'react';
import { SentimentData } from './lib/types';

const SentimentDisplay = ({ sentiment }: { sentiment: SentimentData }) => {
  const getColor = () => {
    switch (sentiment.sentiment) {
      case 'very positive': return 'bg-green-500';
      case 'positive': return 'bg-green-300';
      case 'negative': return 'bg-yellow-300';
      case 'very negative': return 'bg-red-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="flex items-center">
      <div className="text-xs font-medium mr-2">Тональность:</div>
      <div className="flex items-center">
        <span className={`w-3 h-3 rounded-full ${getColor()} mr-1`}></span>
        <span className="text-xs capitalize">{sentiment.sentiment}</span>
      </div>
    </div>
  );
};

export default SentimentDisplay;