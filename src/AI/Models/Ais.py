"""
ai_integration_module.py
Модуль для интеграции с различными ИИ-сервисами через API
"""

import json
import requests
from abc import ABC, abstractmethod
from typing import Dict, List, Optional, Union
from datetime import datetime
import hashlib
from cryptography.fernet import Fernet
import time
from collections import defaultdict
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import LatentDirichletAllocation
from textblob import TextBlob
import matplotlib.pyplot as plt
import logging

# Настройка логгера
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AIAgent(ABC):
    """Абстрактный базовый класс для ИИ-агентов"""
    
    @abstractmethod
    def send_request(self, prompt: str, format: str = "text", **kwargs) -> Dict:
        """Отправка запроса к ИИ-агенту"""
        pass
    
    @abstractmethod
    def validate_config(self, config: Dict) -> bool:
        """Валидация конфигурации агента"""
        pass
    
    @abstractmethod
    def get_available_models(self) -> List[str]:
        """Получение списка доступных моделей"""
        pass

class OpenAIAgent(AIAgent):
    """Реализация агента для OpenAI API"""
    
    def __init__(self, config: Dict):
        self.base_url = config.get('base_url', 'https://api.openai.com/v1')
        self.api_key = config['api_key']
        self.models = ['gpt-4', 'gpt-3.5-turbo']
        self.current_model = config.get('model', 'gpt-3.5-turbo')
        self.headers = {
            'Authorization': f'Bearer {self.api_key}',
            'Content-Type': 'application/json'
        }
        self.rate_limit = 3  # запросов в минуту
        self.last_request_time = 0
    
    def validate_config(self, config: Dict) -> bool:
        required = ['api_key']
        return all(key in config for key in required)
    
    def get_available_models(self) -> List[str]:
        return self.models
    
    def send_request(self, prompt: str, format: str = "text", **kwargs) -> Dict:
        # Реализация rate limiting
        current_time = time.time()
        time_since_last = current_time - self.last_request_time
        if time_since_last < 60 / self.rate_limit:
            time.sleep((60 / self.rate_limit) - time_since_last)
        
        url = f"{self.base_url}/chat/completions"
        messages = [{"role": "user", "content": prompt}]
        
        data = {
            "model": self.current_model,
            "messages": messages,
            **kwargs
        }
        
        try:
            response = requests.post(url, headers=self.headers, json=data)
            response.raise_for_status()
            result = response.json()
            
            if format == "json":
                try:
                    result['choices'][0]['message']['content'] = json.loads(
                        result['choices'][0]['message']['content']
                    )
                except json.JSONDecodeError:
                    pass
                    
            self.last_request_time = time.time()
            return result
            
        except requests.exceptions.RequestException as e:
            logger.error(f"OpenAI API request failed: {e}")
            raise

class AnthropicAgent(AIAgent):
    """Реализация агента для Anthropic API"""
    
    def __init__(self, config: Dict):
        self.base_url = config.get('base_url', 'https://api.anthropic.com/v1')
        self.api_key = config['api_key']
        self.models = ['claude-2', 'claude-instant']
        self.current_model = config.get('model', 'claude-2')
        self.headers = {
            'x-api-key': self.api_key,
            'Content-Type': 'application/json'
        }
        self.rate_limit = 3
        
    # ... аналогичные методы как у OpenAIAgent ...

class HuggingFaceAgent(AIAgent):
    """Реализация агента для HuggingFace API"""
    
    def __init__(self, config: Dict):
        self.base_url = config.get('base_url', 'https://api-inference.huggingface.co/models')
        self.api_key = config['api_key']
        self.headers = {
            'Authorization': f'Bearer {self.api_key}',
            'Content-Type': 'application/json'
        }
    
    # ... аналогичные методы как у OpenAIAgent ...

class AIAgentManager:
    """Менеджер для управления несколькими ИИ-агентами"""
    
    def __init__(self):
        self.agents: Dict[str, AIAgent] = {}
        self.current_agent: Optional[str] = None
        self.encryption_key = None
        
    def add_agent(self, name: str, agent_type: str, config: Dict) -> bool:
        """Добавление нового агента"""
        if name in self.agents:
            return False
            
        agent_class = {
            'openai': OpenAIAgent,
            'anthropic': AnthropicAgent,
            'huggingface': HuggingFaceAgent
        }.get(agent_type.lower())
        
        if not agent_class:
            return False
            
        agent = agent_class(config)
        if not agent.validate_config(config):
            return False
            
        self.agents[name] = agent
        if not self.current_agent:
            self.current_agent = name
        return True
    
    def remove_agent(self, name: str) -> bool:
        """Удаление агента"""
        if name in self.agents:
            del self.agents[name]
            if self.current_agent == name:
                self.current_agent = next(iter(self.agents.keys()), None) if self.agents else None
            return True
        return False
    
    def switch_agent(self, name: str) -> bool:
        """Переключение текущего агента"""
        if name in self.agents:
            self.current_agent = name
            return True
        return False
    
    def get_current_agent(self) -> Optional[AIAgent]:
        """Получение текущего активного агента"""
        return self.agents.get(self.current_agent)
    
    def encrypt_api_key(self, key: str) -> str:
        """Шифрование API-ключа"""
        if not self.encryption_key:
            self.encryption_key = Fernet.generate_key()
        cipher_suite = Fernet(self.encryption_key)
        return cipher_suite.encrypt(key.encode()).decode()
    
    def decrypt_api_key(self, encrypted_key: str) -> str:
        """Дешифрование API-ключа"""
        if not self.encryption_key:
            raise ValueError("Encryption key not set")
        cipher_suite = Fernet(self.encryption_key)
        return cipher_suite.decrypt(encrypted_key.encode()).decode()

class ChatHistory:
    """Класс для управления историей чата"""
    
    def __init__(self):
        self.history: List[Dict] = []
        self.current_page = 0
        self.page_size = 10
    
    def add_message(self, user_message: str, ai_response: str, agent_name: str, metadata: Dict = None):
        """Добавление сообщения в историю"""
        message = {
            'timestamp': datetime.now().isoformat(),
            'user_message': user_message,
            'ai_response': ai_response,
            'agent_name': agent_name,
            'metadata': metadata or {}
        }
        self.history.append(message)
    
    def get_messages(self, page: int = None, filter_agent: str = None, 
                    filter_date: str = None) -> List[Dict]:
        """Получение сообщений с возможностью пагинации и фильтрации"""
        messages = self.history
        
        if filter_agent:
            messages = [m for m in messages if m['agent_name'] == filter_agent]
            
        if filter_date:
            messages = [m for m in messages if m['timestamp'].startswith(filter_date)]
            
        if page is not None:
            start = page * self.page_size
            end = start + self.page_size
            return messages[start:end]
            
        return messages
    
    def edit_message(self, index: int, new_message: str) -> bool:
        """Редактирование сообщения пользователя"""
        if 0 <= index < len(self.history):
            self.history[index]['user_message'] = new_message
            return True
        return False
    
    def clear_history(self):
        """Очистка истории"""
        self.history = []
        self.current_page = 0

class NLPAnalyzer:
    """Класс для NLP-анализа ответов ИИ"""
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_df=0.95, min_df=2, stop_words='english')
        self.lda = LatentDirichletAllocation(n_components=5, random_state=42)
        self.topics_initialized = False
    
    def analyze_sentiment(self, text: str) -> Dict:
        """Анализ тональности текста"""
        blob = TextBlob(text)
        return {
            'polarity': blob.sentiment.polarity,
            'subjectivity': blob.sentiment.subjectivity,
            'sentiment': 'positive' if blob.sentiment.polarity > 0 else 
                        'negative' if blob.sentiment.polarity < 0 else 'neutral'
        }
    
    def extract_keywords(self, texts: List[str], n_keywords: int = 5) -> List[str]:
        """Извлечение ключевых слов"""
        if not texts:
            return []
            
        if not self.topics_initialized:
            self._initialize_topics(texts)
            
        tfidf = self.vectorizer.transform(texts)
        lda_output = self.lda.transform(tfidf)
        
        feature_names = self.vectorizer.get_feature_names_out()
        keywords = []
        
        for topic_idx, topic in enumerate(self.lda.components_):
            top_features = topic.argsort()[:-n_keywords - 1:-1]
            keywords.extend([feature_names[i] for i in top_features])
            
        return list(set(keywords))
    
    def _initialize_topics(self, texts: List[str]):
        """Инициализация тематической модели"""
        if not texts:
            return
            
        tfidf = self.vectorizer.fit_transform(texts)
        self.lda.fit(tfidf)
        self.topics_initialized = True
    
    def visualize_sentiment(self, sentiment_data: Dict):
        """Визуализация данных тональности"""
        labels = ['Polarity', 'Subjectivity']
        values = [sentiment_data['polarity'], sentiment_data['subjectivity']]
        
        plt.figure(figsize=(8, 4))
        plt.bar(labels, values, color=['blue', 'green'])
        plt.ylim(-1, 1)
        plt.title('Sentiment Analysis')
        plt.show()

class AIIntegrationModule:
    """Основной модуль интеграции с ИИ"""
    
    def __init__(self):
        self.agent_manager = AIAgentManager()
        self.chat_history = ChatHistory()
        self.nlp_analyzer = NLPAnalyzer()
        self.settings = {
            'default_format': 'text',
            'enable_nlp_analysis': True,
            'sync_enabled': False
        }
    
    def send_message(self, message: str, format: str = None, **kwargs) -> Dict:
        """Отправка сообщения текущему агенту"""
        if not format:
            format = self.settings['default_format']
            
        agent = self.agent_manager.get_current_agent()
        if not agent:
            raise ValueError("No AI agent selected")
            
        try:
            response = agent.send_request(message, format=format, **kwargs)
            
            # Анализ ответа с помощью NLP
            metadata = {}
            if self.settings['enable_nlp_analysis']:
                sentiment = self.nlp_analyzer.analyze_sentiment(response)
                keywords = self.nlp_analyzer.extract_keywords([response])
                metadata = {
                    'sentiment': sentiment,
                    'keywords': keywords
                }
            
            # Сохранение в историю
            self.chat_history.add_message(
                user_message=message,
                ai_response=response,
                agent_name=self.agent_manager.current_agent,
                metadata=metadata
            )
            
            return {
                'response': response,
                'metadata': metadata
            }
            
        except Exception as e:
            logger.error(f"Failed to send message: {e}")
            # Попытка fallback к другому агенту
            if len(self.agent_manager.agents) > 1:
                for name, agent in self.agent_manager.agents.items():
                    if name != self.agent_manager.current_agent:
                        self.agent_manager.switch_agent(name)
                        return self.send_message(message, format, **kwargs)
            raise
    
    def get_chat_history(self, **kwargs) -> List[Dict]:
        """Получение истории чата"""
        return self.chat_history.get_messages(**kwargs)
    
    def edit_and_resend(self, index: int, new_message: str) -> Dict:
        """Редактирование и повторная отправка сообщения"""
        if self.chat_history.edit_message(index, new_message):
            return self.send_message(new_message)
        raise ValueError("Invalid message index")
    
    def update_settings(self, **kwargs):
        """Обновление настроек модуля"""
        self.settings.update(kwargs)
    
    def export_history(self, file_path: str, format: str = 'json'):
        """Экспорт истории чата"""
        history = self.chat_history.get_messages()
        
        if format == 'json':
            with open(file_path, 'w') as f:
                json.dump(history, f, indent=2)
        elif format == 'text':
            with open(file_path, 'w') as f:
                for msg in history:
                    f.write(f"User ({msg['timestamp']}):\n{msg['user_message']}\n\n")
                    f.write(f"AI ({msg['agent_name']}):\n{msg['ai_response']}\n\n")
                    f.write("---\n\n")
        else:
            raise ValueError("Unsupported export format")