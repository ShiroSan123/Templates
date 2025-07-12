import React, { useState, useContext } from 'react';
import { BellIcon, EnvelopeIcon, ClockIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';

type Notification = {
  id: string;
  type: 'task' | 'system' | 'message';
  title: string;
  message: string;
  date: Date;
  read: boolean;
  source: 'push' | 'email';
  taskId?: string;
};

const NotificationsCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'task',
      title: 'Новая задача',
      message: 'Вам назначена задача "Подготовить отчет за Q3"',
      date: new Date(Date.now() - 1000 * 60 * 5),
      read: false,
      source: 'push',
      taskId: '123'
    },
    {
      id: '2',
      type: 'message',
      title: 'Новое сообщение',
      message: 'Алексей оставил комментарий к вашему проекту',
      date: new Date(Date.now() - 1000 * 60 * 60),
      read: true,
      source: 'email'
    },
    {
      id: '3',
      type: 'system',
      title: 'Обновление системы',
      message: 'Запланировано обновление системы на 15.11 в 23:00',
      date: new Date(Date.now() - 1000 * 60 * 60 * 24),
      read: true,
      source: 'push'
    }
  ]);

  const [settings, setSettings] = useState({
    mute: false,
    digestMode: true,
    subscribeOwnTasks: true,
    subscribeAssignedTasks: true
  });

  const authContext = useContext(AuthContext);
  const unreadCount = notifications.filter(n => !n.read).length;

  const toggleNotifications = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Помечаем все как прочитанные при открытии
      setNotifications(notifs => notifs.map(n => ({ ...n, read: true })));
    }
  };

  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  const handleSettingChange = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60 * 1000) return 'только что';
    if (diff < 60 * 60 * 1000) return `${Math.floor(diff / (60 * 1000))} мин назад`;
    if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / (60 * 60 * 1000))} ч назад`;
    
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="relative">
      <button 
        onClick={toggleNotifications}
        className="p-2 rounded-full relative hover:bg-gray-100 transition-colors"
      >
        <BellIcon className="h-6 w-6 text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-semibold text-lg">Уведомления</h3>
            <button 
              onClick={toggleSettings}
              className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
            >
              Настройки
              {showSettings ? (
                <ChevronUpIcon className="h-4 w-4 ml-1" />
              ) : (
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              )}
            </button>
          </div>

          {showSettings && (
            <div className="p-4 border-b border-gray-200">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Отключить звук</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.mute}
                      onChange={() => handleSettingChange('mute')}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Digest-режим</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.digestMode}
                      onChange={() => handleSettingChange('digestMode')}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Мои задачи</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.subscribeOwnTasks}
                      onChange={() => handleSettingChange('subscribeOwnTasks')}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Назначенные задачи</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={settings.subscribeAssignedTasks}
                      onChange={() => handleSettingChange('subscribeAssignedTasks')}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                Нет новых уведомлений
              </div>
            ) : (
              <ul>
                {notifications.map(notification => (
                  <li 
                    key={notification.id} 
                    className={`border-b border-gray-100 last:border-b-0 ${!notification.read ? 'bg-blue-50' : ''}`}
                  >
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 pt-1">
                          {notification.source === 'push' ? (
                            <BellIcon className="h-5 w-5 text-blue-500" />
                          ) : (
                            <EnvelopeIcon className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                        <div className="ml-3 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium">
                              {notification.title}
                            </h4>
                            <span className="text-xs text-gray-500">
                              {formatDate(notification.date)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message}
                          </p>
                          {notification.taskId && (
                            <button className="mt-2 text-xs text-blue-600 hover:text-blue-800">
                              Перейти к задаче
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-3 bg-gray-50 text-center border-t border-gray-200">
            <button className="text-sm text-blue-600 hover:text-blue-800">
              Показать все уведомления
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsCenter;