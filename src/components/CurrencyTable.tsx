import { useState } from "react";
import type { CurrencyData, SortConfig } from "../types/currency";
import { cn, formatCurrency, getCurrencyFlag } from "../lib/utils";
import { ChevronDown, ChevronUp, ArrowUpDown } from "lucide-react";

interface CurrencyTableProps {
  currencies: CurrencyData[];
  loading: boolean;
  onCurrencySelect: (currency: CurrencyData) => void;
  selectedCurrency?: CurrencyData;
}

export function CurrencyTable({
  currencies,
  loading,
  onCurrencySelect,
  selectedCurrency,
}: CurrencyTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const handleSort = (field: "name" | "value") => {
    setSortConfig((prev) => {
      if (prev?.field === field && prev?.direction === "asc") {
        return { field, direction: "desc" };
      } else if (prev?.field === field && prev?.direction === "desc") {
        return null; // Вернуться к исходному порядку
      } else {
        return { field, direction: "asc" };
      }
    });
  };

  const sortedCurrencies = sortConfig
    ? [...currencies].sort((a, b) => {
        let aValue: string | number;
        let bValue: string | number;

        switch (sortConfig.field) {
          case "name":
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case "value":
            aValue = parseFloat(a.value);
            bValue = parseFloat(b.value);
            break;
          default:
            return 0;
        }

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      })
    : currencies; // Показываем в исходном порядке

  const SortButton = ({
    field,
    children,
  }: {
    field: "name" | "value";
    children: React.ReactNode;
  }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded transition-colors"
    >
      {children}
      {sortConfig?.field === field ? (
        sortConfig.direction === "asc" ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )
      ) : (
        <ArrowUpDown className="h-4 w-4 text-gray-400" />
      )}
    </button>
  );

  if (loading) {
    return (
      <div className="overflow-hidden">
        <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50">
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
        </div>
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-4 p-4 border-b border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="h-6 w-6 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Хедер */}
      <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 text-sm md:text-base font-semibold text-gray-700">
        <SortButton field="name">Валюта</SortButton>
        <SortButton field="value">Курс</SortButton>
        <div className="flex items-center">Изменение за день</div>
        <div className="flex items-center">
          Изменение за месяц <br />
          (рандом пока что)
        </div>
      </div>

      {/* Роу */}
      <div className="divide-y divide-gray-200">
        {sortedCurrencies.map((currency) => (
          <div
            key={currency.currency}
            onClick={() => onCurrencySelect(currency)}
            className={cn(
              "grid grid-cols-4 gap-4 p-4 cursor-pointer transition-colors hover:bg-gray-50",
              selectedCurrency?.currency === currency.currency && "bg-blue-50"
            )}
          >
            {/* Валюта */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center rounded-full">
                <span className="text-lg font-semibold text-blue-600">
                  {getCurrencyFlag(currency.currency)}
                </span>
              </div>
              <div>
                <div className="font-medium text-gray-900 md:text-base text-xs">
                  {currency.name}
                </div>
                <div className="md:text-sm text-xs text-gray-500">
                  {currency.quant} {currency.currency}
                </div>
              </div>
            </div>

            {/* Курс */}
            <div className="flex items-center">
              <span className="font-semibold text-gray-900 md:text-base text-xs">
                {formatCurrency(currency.value)} 〒
              </span>
            </div>

            {/* Изменение за день */}
            <div className="flex items-center md:text-base text-sm">
              <span
                className={cn(
                  "font-medium",
                  currency.index === "UP" ? "text-green-600" : "text-red-600"
                )}
              >
                {currency.index === "UP" ? "+" : "-"}
                {currency.delta}
              </span>
              <span
                className={cn(
                  "ml-1",
                  currency.index === "UP" ? "text-green-600" : "text-red-600"
                )}
              >
                {currency.index === "UP" ? "▲" : "▼"}
              </span>
            </div>

            {/* Изменение за месяц */}
            <div className="flex items-center">
              {(() => {
                // фейкуем дельту для месяцпа(отличное от дневного)
                const monthlyDelta = (Math.random() - 0.5) * 0.1; 
                const monthlyIndex = monthlyDelta >= 0 ? "UP" : "DOWN";
                const monthlyValue = Math.abs(monthlyDelta).toFixed(2);

                return (
                  <>
                    <span
                      className={cn(
                        "font-medium md:text-base text-sm",
                        monthlyIndex === "UP"
                          ? "text-green-600"
                          : "text-red-600"
                      )}
                    >
                      {monthlyIndex === "UP" ? "+" : "-"}
                      {monthlyValue}
                    </span>
                    <span
                      className={cn(
                        "ml-1",
                        monthlyIndex === "UP"
                          ? "text-green-600"
                          : "text-red-600"
                      )}
                    >
                      {monthlyIndex === "UP" ? "▲" : "▼"}
                    </span>
                  </>
                );
              })()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
