'use client';

import { useState, useMemo } from 'react';
import { useSidebar } from '@/components/providers/SidebarProvider';
import { useUser } from '@/hooks/useAuth';
import { useWarranties } from '@/hooks/useWarranties';
import { ChevronLeft, ChevronRight, AlertTriangle, CheckCircle, Shield } from 'lucide-react';

export default function CalendarPage() {
  const { width: sidebarWidth } = useSidebar();
  const { user } = useUser();
  const { data: warranties = [], isLoading } = useWarranties(user?.id || '');

  const [currentMonth, setCurrentMonth] = useState(() => new Date());

  const mainContentStyle = {
    marginLeft: `${sidebarWidth}px`,
    width: `calc(100% - ${sidebarWidth}px)`,
  };

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();

  const goToPrevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    let startOffset = firstDay.getDay() - 1;
    if (startOffset < 0) startOffset = 6;

    const days: { day: number; isCurrentMonth: boolean; date: Date }[] = [];

    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startOffset - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - i),
      });
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push({ day: d, isCurrentMonth: true, date: new Date(year, month, d) });
    }

    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push({ day: d, isCurrentMonth: false, date: new Date(year, month + 1, d) });
    }

    return days;
  }, [currentMonth]);

  const warrantyEventsByDate = useMemo(() => {
    const map: Record<string, { name: string; type: 'expiring' | 'expired' | 'active' }[]> = {};
    warranties.forEach(w => {
      if (!w.expiry_date) return;
      const key = new Date(w.expiry_date).toDateString();
      if (!map[key]) map[key] = [];
      const daysLeft = Math.ceil((new Date(w.expiry_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      map[key].push({
        name: w.product_name,
        type: daysLeft < 0 ? 'expired' : daysLeft <= 30 ? 'expiring' : 'active',
      });
    });
    return map;
  }, [warranties]);

  const upcomingEvents = useMemo(() => {
    return warranties
      .filter(w => w.expiry_date)
      .map(w => {
        const daysLeft = Math.ceil((new Date(w.expiry_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        return {
          title: w.product_name,
          type: daysLeft < 0 ? 'expired' as const : daysLeft <= 30 ? 'expiring' as const : 'active' as const,
          daysLeft,
          expiryDate: w.expiry_date,
        };
      })
      .sort((a, b) => a.daysLeft - b.daysLeft)
      .slice(0, 8);
  }, [warranties]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={mainContentStyle}>
      <div className="p-4 max-w-[1200px] mx-auto space-y-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <div>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Calendar View</h1>
              <p className="text-sm text-gray-500">Track warranty expiry dates and important events</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={goToPrevMonth}
                  className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-500" />
                </button>
                <button
                  onClick={goToToday}
                  className="px-2 py-1 text-sm font-medium bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  Today
                </button>
                <button
                  onClick={goToNextMonth}
                  className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                </button>
                <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <span className="text-xs text-gray-500">Expiring</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <span className="text-xs text-gray-500">Expired</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-500">Today</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Calendar Grid */}
          <div className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700">
              {daysOfWeek.map((day) => (
                <div key={day} className="p-2 text-xs font-medium text-gray-500 text-center">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 auto-rows-[90px]">
              {calendarDays.map((dayInfo, i) => {
                const isToday = dayInfo.isCurrentMonth &&
                  dayInfo.date.toDateString() === today.toDateString();
                const events = warrantyEventsByDate[dayInfo.date.toDateString()] || [];

                return (
                  <div
                    key={i}
                    className={`p-1.5 border-b border-r border-gray-200 dark:border-gray-700 ${
                      isToday ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                    } ${!dayInfo.isCurrentMonth ? 'opacity-40' : ''}`}
                  >
                    <div className="flex flex-col h-full">
                      <span className={`text-xs font-medium ${
                        isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'
                      }`}>
                        {dayInfo.day}
                      </span>
                      {events.slice(0, 2).map((ev, ei) => (
                        <div
                          key={ei}
                          className={`mt-0.5 p-1 text-[10px] rounded truncate ${
                            ev.type === 'expired'
                              ? 'bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-300'
                              : ev.type === 'expiring'
                              ? 'bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-300'
                              : 'bg-green-50 dark:bg-green-900/10 text-green-700 dark:text-green-300'
                          }`}
                          title={ev.name}
                        >
                          {ev.name}
                        </div>
                      ))}
                      {events.length > 2 && (
                        <div className="text-[9px] text-gray-500 mt-0.5">+{events.length - 2} more</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-3">
            <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
              Upcoming Events
            </h2>
            <div className="space-y-2">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => {
                  const IconComponent = event.type === 'expired' ? Shield
                    : event.type === 'expiring' ? AlertTriangle
                    : CheckCircle;
                  const colorClass = event.type === 'expired' ? 'text-red-500'
                    : event.type === 'expiring' ? 'text-amber-500'
                    : 'text-green-500';
                  const bgClass = event.type === 'expired' ? 'bg-red-50 dark:bg-red-900/10'
                    : event.type === 'expiring' ? 'bg-amber-50 dark:bg-amber-900/10'
                    : 'bg-green-50 dark:bg-green-900/10';

                  return (
                    <div key={index} className={`p-2 rounded-lg ${bgClass}`}>
                      <div className="flex items-center gap-2">
                        <IconComponent className={`w-4 h-4 ${colorClass}`} />
                        <div className="min-w-0 flex-1">
                          <h3 className="text-xs font-medium text-gray-900 dark:text-white truncate">
                            {event.title}
                          </h3>
                          <p className={`text-[10px] ${colorClass}`}>
                            {event.daysLeft < 0
                              ? `Expired ${Math.abs(event.daysLeft)}d ago`
                              : event.daysLeft === 0
                              ? 'Expires today'
                              : `${event.daysLeft}d remaining`}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6">
                  <Shield className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-xs text-gray-500">No warranty events</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
