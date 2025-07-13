import React, { useState, useContext } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Filter, User, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useAppContext } from "@/app/AppContext";

const CalendarPage: React.FC = () => {
  const { settings } = useAppContext();
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("week");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Цвета для темной и светлой темы
  const getThemeColors = () => ({
    cardBg: settings.darkMode ? "bg-gray-800" : "bg-white",
    cardBorder: settings.darkMode ? "border-gray-700" : "border-gray-200",
    textPrimary: settings.darkMode ? "text-white" : "text-gray-900",
    textSecondary: settings.darkMode ? "text-gray-300" : "text-gray-600",
    hoverBg: settings.darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50",
    divider: settings.darkMode ? "divide-gray-700" : "divide-gray-200",
    todayBg: settings.darkMode ? "bg-blue-900" : "bg-blue-100",
    todayText: settings.darkMode ? "text-white" : "text-blue-900"
  });

  const colors = getThemeColors();
  
  // Mock data
  const users = [
    { id: "1", name: "Иван Петров", color: "bg-blue-500" },
    { id: "2", name: "Анна Сидорова", color: "bg-green-500" },
    { id: "3", name: "Сергей Иванов", color: "bg-purple-500" },
  ];
  
  const events = [
    {
      id: "1",
      title: "Встреча с клиентом",
      start: "09:00",
      end: "10:30",
      date: "2023-05-15",
      user: "1",
      color: settings.darkMode ? "bg-blue-900/30" : "bg-blue-100",
      border: "border-l-blue-500",
    },
    {
      id: "2",
      title: "Разработка новой фичи",
      start: "11:00",
      end: "13:15",
      date: "2023-05-15",
      user: "2",
      color: settings.darkMode ? "bg-green-900/30" : "bg-green-100",
      border: "border-l-green-500",
    },
    {
      id: "3",
      title: "Ревью кода",
      start: "14:30",
      end: "15:45",
      date: "2023-05-16",
      user: "3",
      color: settings.darkMode ? "bg-purple-900/30" : "bg-purple-100",
      border: "border-l-purple-500",
    },
    {
      id: "4",
      title: "Планирование спринта",
      start: "10:00",
      end: "11:30",
      date: "2023-05-17",
      user: "1",
      color: settings.darkMode ? "bg-blue-900/30" : "bg-blue-100",
      border: "border-l-blue-500",
    },
  ];

  const filteredEvents = selectedUser 
    ? events.filter(event => event.user === selectedUser) 
    : events;

  // Группировка событий по дате
  const eventsByDate = filteredEvents.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, typeof events>);

  // Проверка наличия событий в день
  const hasEventsOnDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return filteredEvents.some(event => event.date === dateStr);
  };

  // Форматирование даты
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  // Навигация по месяцам
  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + (direction === 'prev' ? -1 : 1));
    setCurrentDate(newDate);
  };

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} py-6`}>
      <div className="container mx-auto px-4 space-y-6">
        {/* Верхняя часть - управление */}
        <Card className={`${colors.cardBg} ${colors.cardBorder}`}>
          <CardHeader className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b ${colors.cardBorder}`}>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <h1 className={`text-xl font-bold ${colors.textPrimary}`}>Календарь событий</h1>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button 
                variant={viewMode === "day" ? "default" : "outline"}
                onClick={() => setViewMode("day")}
                size="sm"
              >
                День
              </Button>
              <Button 
                variant={viewMode === "week" ? "default" : "outline"}
                onClick={() => setViewMode("week")}
                size="sm"
              >
                Неделя
              </Button>
              <Button 
                variant={viewMode === "month" ? "default" : "outline"}
                onClick={() => setViewMode("month")}
                size="sm"
              >
                Месяц
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="pt-4">
            {/* Фильтр по исполнителю */}
            <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <span className={`text-sm font-medium ${colors.textPrimary}`}>Фильтр:</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={!selectedUser ? "default" : "outline"}
                  onClick={() => setSelectedUser(null)}
                  size="sm"
                >
                  Все
                </Button>
                
                {users.map(user => (
                  <Button
                    key={user.id}
                    variant={selectedUser === user.id ? "default" : "outline"}
                    onClick={() => setSelectedUser(user.id)}
                    className={`flex items-center gap-1 ${selectedUser === user.id ? user.color : ""}`}
                    size="sm"
                  >
                    <User className="w-4 h-4" />
                    {user.name}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Центральная часть - список событий с датами и временем */}
        <Card className={`${colors.cardBg} ${colors.cardBorder}`}>
          <CardContent className="p-0">
            {Object.entries(eventsByDate).map(([date, dateEvents]) => (
              <div key={date} className={`border-b last:border-b-0 ${colors.cardBorder}`}>
                <div className={`sticky top-0 z-10 px-4 py-3 border-b ${colors.cardBg} ${colors.cardBorder}`}>
                  <h3 className={`font-medium ${colors.textPrimary}`}>
                    {formatDate(date)}
                  </h3>
                </div>
                
                <div className={`divide-y ${colors.divider}`}>
                  {dateEvents.map(event => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`p-4 ${event.color} ${event.border} border-l-4 ${colors.hoverBg}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className={`font-medium ${colors.textPrimary}`}>{event.title}</h4>
                          <div className="flex items-center gap-4 mt-2">
                            <div className={`flex items-center gap-1 text-sm ${colors.textSecondary}`}>
                              <Clock className="w-4 h-4" />
                              <span>{event.start} - {event.end}</span>
                            </div>
                            <div className={`flex items-center gap-1 text-sm ${colors.textSecondary}`}>
                              <User className="w-4 h-4" />
                              <span>{users.find(u => u.id === event.user)?.name}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Подробнее
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Нижняя часть - мини-календарь */}
        <Card className={`${colors.cardBg} ${colors.cardBorder}`}>
          <CardHeader className={`flex flex-row items-center justify-between p-4 border-b ${colors.cardBorder}`}>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className={`text-lg font-semibold ${colors.textPrimary}`}>
                {currentDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}
              </h2>
            </div>
            <div className="flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateMonth('prev')}
                className="p-1 h-8 w-8"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigateMonth('next')}
                className="p-1 h-8 w-8"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-2">
            <div className="grid grid-cols-7 gap-1 text-center">
              {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
                <div key={day} className={`text-xs font-medium p-1 ${colors.textSecondary}`}>
                  {day}
                </div>
              ))}
              
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay() + 2;
                const isCurrentMonth = day > 0 && day <= new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
                const isToday = isCurrentMonth && 
                  day === new Date().getDate() && 
                  currentDate.getMonth() === new Date().getMonth();
                
                const cellDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                const hasEvents = isCurrentMonth && hasEventsOnDate(cellDate);

                return (
                  <div 
                    key={i}
                    className={`text-sm p-1 rounded-md h-10 flex flex-col items-center justify-center ${
                      isToday ? `${colors.todayBg} ${colors.todayText}` : 
                      isCurrentMonth ? `${settings.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}` : 
                      'opacity-30'
                    }`}
                  >
                    {isCurrentMonth ? day : ''}
                    {hasEvents && (
                      <div className="flex space-x-1 mt-1">
                        {users.map(user => {
                          const userHasEvents = filteredEvents.some(
                            event => event.user === user.id && 
                            event.date === cellDate.toISOString().split('T')[0]
                          );
                          return userHasEvents ? (
                            <span 
                              key={user.id} 
                              className={`w-2 h-2 rounded-full ${user.color}`}
                            />
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CalendarPage;