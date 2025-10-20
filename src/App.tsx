import { useState, useEffect } from "react";
import type { CurrencyData, CurrencyResponse } from "./types/currency";
import { currencyApi } from "./services/api";
import { CurrencyTable } from "./components/CurrencyTable";
import { CurrencyDetail } from "./components/CurrencyDetail";
import { Calendar } from "./components/Calendar";
import { ToastProvider } from "./components/ui/Toast";
import "./index.css";

function App() {
  const [currencies, setCurrencies] = useState<CurrencyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState<
    CurrencyData | undefined
  >(undefined);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const fetchCurrencies = async (date?: Date) => {
    try {
      setLoading(true);
      setError(null);

      // Форматирую дату для апишки
      const dateStr = date
        ? `${String(date.getDate()).padStart(2, "0")}.${String(
            date.getMonth() + 1
          ).padStart(2, "0")}.${date.getFullYear()}`
        : undefined;

      const data: CurrencyResponse = await currencyApi.getCurrencies(dateStr);

      // данные в массив
      const currencyArray: CurrencyData[] = [];
      Object.values(data).forEach((dateData) => {
        Object.values(dateData).forEach((currency) => {
          currencyArray.push(currency);
        });
      });

      setCurrencies(currencyArray);
    } catch (err) {
      const errorMessage = "Ошибка при загрузке данных о валютах";
      setError(errorMessage);
      console.error("Error fetching currencies:", err);

      // тост уведомляшка
      if ((window as any).addToast) {
        (window as any).addToast(errorMessage, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrencies(selectedDate);
  }, [selectedDate]);

  const handleCurrencySelect = (currency: CurrencyData) => {
    setSelectedCurrency(currency);
  };

  const handleCloseDetail = () => {
    setSelectedCurrency(undefined);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Хедер */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Курсы валют
            </h1>
            <p className="text-gray-600">
              Актуальные курсы валют к казахстанскому тенге
            </p>
          </div>

          {/* Главный лейаут */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Таблица валют - левая сторона (2/3 на десктопе) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                {/* Хедер таблицы */}
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        Курсы валют
                      </h2>
                      <p className="text-gray-500">
                        {selectedDate.toLocaleDateString("ru-RU", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => fetchCurrencies(selectedDate)}
                        disabled={loading}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors font-medium text-sm"
                      >
                        {loading ? "Обновление..." : "Обновить"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Контент таблицы */}
                <div className="md:p-6 p-0">
                  <CurrencyTable
                    currencies={currencies}
                    loading={loading}
                    onCurrencySelect={handleCurrencySelect}
                    selectedCurrency={selectedCurrency}
                  />
                </div>
              </div>

              {/* Ошибка */}
              {error && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="text-red-600">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">
                        Ошибка загрузки
                      </h3>
                      <p className="text-sm text-red-700 mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Календарь - правая сторона (1/3 на десктопе) */}
            <div className="lg:col-span-1">
              <Calendar
                selectedDate={selectedDate}
                onDateSelect={handleDateSelect}
              />

              {/* Инфо сообщение */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start">
                  <div className="text-blue-600 mt-0.5">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">
                      Информация
                    </h3>
                    <div className="text-sm text-blue-700 mt-1 space-y-1">
                      <p>
                        Выберите дату в календаре для просмотра курсов валют.
                      </p>
                      <p>Доступны исторические данные - выберите любую дату.</p>
                      <p>
                        Кликните по валюте для просмотра детальной информации.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Детальная информация о валюте модалка */}
        {selectedCurrency && (
          <CurrencyDetail
            currency={selectedCurrency}
            onClose={handleCloseDetail}
          />
        )}
      </div>
    </ToastProvider>
  );
}

export default App;
