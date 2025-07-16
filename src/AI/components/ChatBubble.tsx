import { ChatMessage, ProviderConfig, CommunicationStyle } from '../lib/types';

interface ChatBubbleProps {
  message: ChatMessage;
  currentProvider?: ProviderConfig;
  currentStyle?: CommunicationStyle;
}

const styleEmojis: Record<CommunicationStyle, string> = {
  friendly: '😊',
  professional: '💼',
  formal: '🎩',
  academic: '📚',
  aggressive: '🔥',
  sarcastic: '🤨',
  poetic: '🌸',
  pirate: '🏴‍☠️',
  yoda: '🧙‍♂️',
  shakespeare: '🎭',
  robot: '🤖'
};

const styleNames: Record<CommunicationStyle, string> = {
  friendly: 'Friendly',
  professional: 'Professional',
  formal: 'Formal',
  academic: 'Academic',
  aggressive: 'Aggressive',
  sarcastic: 'Sarcastic',
  poetic: 'Poetic',
  pirate: 'Pirate',
  yoda: 'Yoda',
  shakespeare: 'Shakespeare',
  robot: 'Robot'
};

  const cleanContent = (content: string) => {
    return content.replace(/"style":"[^"]*"/g, '').trim();
  };

export default function ChatBubble({ 
  message, 
  currentProvider,
  currentStyle = 'friendly'
}: ChatBubbleProps) {
  const isAI = message.role === 'assistant';
  const isLoading = message.status === 'loading';
  const isError = message.status === 'error';

  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[80%] rounded-lg px-4 py-2 ${
        isAI 
          ? `bg-gray-200 dark:bg-gray-700 ${
              currentStyle === 'aggressive' ? 'border-2 border-red-500' :
              currentStyle === 'sarcastic' ? 'border-2 border-orange-500' :
              currentStyle === 'poetic' ? 'border-2 border-pink-500' :
              currentStyle === 'pirate' ? 'border-2 border-yellow-500' :
              currentStyle === 'yoda' ? 'border-2 border-green-500' :
              currentStyle === 'shakespeare' ? 'border-2 border-purple-500' :
              currentStyle === 'robot' ? 'border-2 border-gray-500' : ''
            }`
          : 'bg-indigo-600 text-white'
      }`}>
        {isAI && currentProvider && (
          <div className="text-xs font-bold mb-1 flex items-center gap-1">
            {currentProvider.name} 
            <span className="text-xs opacity-70">
              {styleEmojis[currentStyle]} {styleNames[currentStyle]}
            </span>
          </div>
        )}
        
        <div className={`whitespace-pre-wrap ${
          currentStyle === 'aggressive' ? 'font-bold' : ''
        } ${
          isLoading ? 'opacity-70 italic' : ''
        } ${
          isError ? 'text-red-500' : ''
        }`}>
          {isLoading ? 'Thinking...' : isError ? `Error: ${message.content}` : message.content}
        </div>
        
        {message.sentiment && (
          <div className="text-xs mt-1 opacity-70">
            Sentiment: {message.sentiment.sentiment} ({message.sentiment.score.toFixed(2)})
          </div>
        )}
        
        {message.topics && message.topics.length > 0 && (
          <div className="text-xs mt-1 opacity-70">
            Topics: {message.topics.join(', ')}
          </div>
        )}
      </div>
    </div>
  );
}