import { useState } from "react";
import { cn, formatDate } from "../lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate);

  const today = new Date();
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Получаем первый день месяца и количество дней
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Названия дней недели
  const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

  // Названия месяцев
  const monthNames = [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
  ];

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(year, month, day);
    onDateSelect(newDate);
  };

  const isToday = (day: number) => {
    const date = new Date(year, month, day);
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (day: number) => {
    const date = new Date(year, month, day);
    return date.toDateString() === selectedDate.toDateString();
  };

  const isPastDate = (day: number) => {
    const date = new Date(year, month, day);
    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    return date < todayStart;
  };

  const isFutureDate = (day: number) => {
    const date = new Date(year, month, day);
    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    return date > todayStart;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="h-5 w-5 text-gray-600" />
        </button>

        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900">
            {monthNames[month]} {year}
          </h3>
          <p className="text-sm text-gray-500">
            Выберите дату для просмотра курсов валют (будущие даты недоступны)
          </p>
        </div>

        <button
          onClick={goToNextMonth}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronRight className="h-5 w-5 text-gray-600" />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((dayName) => (
          <div
            key={dayName}
            className="text-center text-sm font-medium text-gray-500 py-2"
          >
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for days before the first day of the month */}
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="h-10" />
        ))}

        {/* Days of the month */}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const isDayToday = isToday(day);
          const isDaySelected = isSelected(day);
          const isDayPast = isPastDate(day);
          const isDayFuture = isFutureDate(day);

          return (
            <button
              key={day}
              onClick={() => !isDayFuture && handleDateClick(day)}
              disabled={isDayFuture}
              className={cn(
                "h-10 w-10 text-sm font-medium rounded-lg transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-blue-500",
                // Selected date styling
                isDaySelected && "bg-blue-600 text-white hover:bg-blue-700",
                // Today styling (when not selected)
                isDayToday &&
                  !isDaySelected &&
                  "bg-blue-100 text-blue-600 hover:bg-blue-200",
                // Past date styling (clickable)
                isDayPast &&
                  !isDaySelected &&
                  !isDayToday &&
                  "text-gray-500 hover:bg-gray-50",
                // Future date styling (disabled)
                isDayFuture && "text-gray-300 cursor-not-allowed hover:bg-transparent",
                // Normal date styling (today only)
                !isDaySelected &&
                  !isDayToday &&
                  !isDayPast &&
                  !isDayFuture &&
                  "text-gray-700 hover:bg-gray-100"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Selected date info */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-500">Выбранная дата:</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatDate(selectedDate.toISOString().split("T")[0])}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-300 rounded"></div>
            <span>Исторические</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-100 rounded"></div>
            <span>Сегодня</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-200 rounded"></div>
            <span>Будущие</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-600 rounded"></div>
            <span>Выбрано</span>
          </div>
        </div>
      </div>
    </div>
  );
}
