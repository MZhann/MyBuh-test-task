import axios from "axios";
import type { CurrencyResponse } from "../types/currency";

// В режиме разработки прокси, в продакшене - прямой URL
const API_BASE_URL = import.meta.env.DEV ? "/api" : "https://mybuh.kz/valuta";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Mock данные на всякий если апишка не сработает
const mockData: CurrencyResponse = {
  "2025-03-03": {
    USD: {
      name: "ДОЛЛАР США",
      currency: "USD",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "499.22",
      sort: "1",
    },
    EUR: {
      name: "ЕВРО",
      currency: "EUR",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "519.14",
      sort: "2",
    },
    RUB: {
      name: "РОССИЙСКИЙ РУБЛЬ",
      currency: "RUB",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "5.64",
      sort: "3",
    },
    CNY: {
      name: "КИТАЙСКИЙ ЮАНЬ",
      currency: "CNY",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "68.59",
      sort: "4",
    },
    KGS: {
      name: "КЫРГЫЗСКИЙ СОМ",
      currency: "KGS",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "5.71",
      sort: "5",
    },
    UZS: {
      name: "УЗБЕКСКИХ СУМОВ",
      currency: "UZS",
      date: "2025-03-03",
      logo: null,
      quant: "100",
      index: "DOWN",
      delta: 0.03,
      value: "3.88",
      sort: "6",
    },
    GBP: {
      name: "ФУНТ СТЕРЛИНГОВ СОЕДИНЕННОГО КОРОЛЕВСТВА",
      currency: "GBP",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "628.57",
      sort: "500",
    },
    JPY: {
      name: "ЯПОНСКАЯ ЙЕНА",
      currency: "JPY",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "3.32",
      sort: "500",
    },
    CHF: {
      name: "ШВЕЙЦАРСКИЙ ФРАНК",
      currency: "CHF",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.03,
      value: "553.09",
      sort: "500",
    },
    AUD: {
      name: "АВСТРАЛИЙСКИЙ ДОЛЛАР",
      currency: "AUD",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "UP",
      delta: 0.05,
      value: "310.17",
      sort: "500",
    },
    CAD: {
      name: "КАНАДСКИЙ ДОЛЛАР",
      currency: "CAD",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "DOWN",
      delta: 0.02,
      value: "345.77",
      sort: "500",
    },
    SGD: {
      name: "СИНГАПУРСКИЙ ДОЛЛАР",
      currency: "SGD",
      date: "2025-03-03",
      logo: null,
      quant: "1",
      index: "UP",
      delta: 0.01,
      value: "370.26",
      sort: "500",
    },
  },
};

export const currencyApi = {
  async getCurrencies(date?: string): Promise<CurrencyResponse> {
    try {
      const params = new URLSearchParams();

      // Форматирование даты в нужном формате день.месяц.год
      const formatDate = (dateStr?: string) => {
        if (dateStr) {
          return dateStr;
        }
        const today = new Date();
        const day = String(today.getDate()).padStart(2, "0");
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const year = today.getFullYear();
        return `${day}.${month}.${year}`;
      };

      params.append("date", formatDate(date));

      // Добавляю параметр currency_month если нужен для месяца
      params.append("currency_month", "");

      const url = `/get_currencies_data.php?${params.toString()}`;
      console.log("🔗 Запрос к API:", url);

      const response = await apiClient.get(url);

      // Проверяю, что ответ содержит данные
      if (response.data && Object.keys(response.data).length > 0) {
        console.log("✅ Данные успешно получены с API");
        return response.data;
      } else {
        throw new Error("Пустой ответ от API");
      }
    } catch (error) {
      console.warn("API недоступен, использую mock данные:", error);
      return mockData;
    }
  },
};
