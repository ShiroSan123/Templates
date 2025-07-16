// src/services/nlpService.ts
import Sentiment from 'sentiment';
import compromise from 'compromise'

const sentiment = new Sentiment();

export function analyzeSentiment(text: string) {
  const result = sentiment.analyze(text);
  return {
    score: result.score,
    comparative: result.comparative,
    sentiment: 
      result.score > 2 ? 'very positive' :
      result.score > 0 ? 'positive' :
      result.score < -2 ? 'very negative' :
      result.score < 0 ? 'negative' : 'neutral',
  };
}

type TopicMap = {
  [key: string]: number;
};

export function extractKeyTopics(text: string, count = 3) {
  const doc = compromise(text);
  const topics = doc.nouns().out('array');
  
  // Фильтрация и ранжирование
const topicMap: TopicMap = {};

topics.forEach((topic: string) => {
  const normalized = topic.toLowerCase();
  if (normalized.length > 3) { // Игнорируем короткие слова
    topicMap[normalized] = (topicMap[normalized] || 0) + 1;
  }
});
  return Object.entries(topicMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([topic]) => topic);
}