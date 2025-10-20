import { useState, useEffect } from "react";
import type { CurrencyData } from "../types/currency";
import { cn, formatCurrency, formatDate, getCurrencyFlag } from "../lib/utils";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { X, TrendingUp, TrendingDown } from "lucide-react";

interface CurrencyDetailProps {
  currency: CurrencyData | undefined;
  onClose: () => void;
}

// Фейкую дельту для месяца
const generateHistoricalData = (currency: CurrencyData) => {
  const baseValue = parseFloat(currency.value);
  const data = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const variation = (Math.random() - 0.5) * 0.02; 
    const value = baseValue * (1 + variation);

    data.push({
      date: date.toISOString().split("T")[0],
      value: value,
      formattedDate: formatDate(date.toISOString().split("T")[0]),
    });
  }

  return data;
};

export function CurrencyDetail({ currency, onClose }: CurrencyDetailProps) {
  const [historicalData, setHistoricalData] = useState<any[]>([]);

  useEffect(() => {
    if (currency) {
      setHistoricalData(generateHistoricalData(currency));
    }
  }, [currency]);

  if (!currency) return null;

  const isPositive = currency.index === "UP";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Хедер */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full">
              <span className="text-2xl font-semibold text-blue-600">
                {getCurrencyFlag(currency.currency)}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {currency.name}
              </h2>
              <p className="text-gray-500">
                {currency.quant} {currency.currency}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Контент */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Текущий курс */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Текущий курс
                </h3>
                <div className="text-3xl font-bold text-gray-900">
                  {formatCurrency(currency.value)} 〒
                </div>
              </div>
              <div className="text-right">
                <div
                  className={cn(
                    "flex items-center gap-2 text-lg font-semibold",
                    isPositive ? "text-green-600" : "text-red-600"
                  )}
                >
                  {isPositive ? (
                    <TrendingUp className="h-5 w-5" />
                  ) : (
                    <TrendingDown className="h-5 w-5" />
                  )}
                  {isPositive ? "+" : "-"}
                  {currency.delta}
                </div>
                <p className="text-sm text-gray-500">
                  {isPositive ? "Рост" : "Снижение"} за день
                </p>
              </div>
            </div>
          </div>

          {/* График */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Динамика курса за неделю
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="formattedDate"
                    stroke="#6b7280"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="#6b7280"
                    fontSize={12}
                    domain={["dataMin - 1", "dataMax + 1"]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "none",
                      borderRadius: "8px",
                      color: "#f9fafb",
                    }}
                    formatter={(value: number) => [
                      formatCurrency(value) + " 〒",
                      "Курс",
                    ]}
                    labelFormatter={(label) => `Дата: ${label}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: "#3b82f6", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Таблица истории курсов */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <h3 className="text-lg font-semibold text-gray-900 p-6 pb-0">
              История курсов
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Дата
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Курс
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Изменение
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {historicalData.map((data, index) => {
                    const prevValue =
                      index > 0 ? historicalData[index - 1].value : data.value;
                    const change = data.value - prevValue;
                    const changePercent = (change / prevValue) * 100;

                    return (
                      <tr key={data.date} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {data.formattedDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {formatCurrency(data.value)} 〒
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {index > 0 && (
                            <span
                              className={cn(
                                "font-medium",
                                change >= 0 ? "text-green-600" : "text-red-600"
                              )}
                            >
                              {change >= 0 ? "+" : ""}
                              {changePercent.toFixed(2)}%
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
