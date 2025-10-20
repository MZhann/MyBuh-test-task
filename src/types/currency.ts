export interface CurrencyData {
  name: string;
  currency: string;
  date: string;
  logo: string | null;
  quant: string;
  index: "UP" | "DOWN";
  delta: number;
  value: string;
  sort: string;
}

export interface CurrencyResponse {
  [date: string]: {
    [currencyCode: string]: CurrencyData;
  };
}

export interface CurrencyTableRow extends CurrencyData {
  isExpanded?: boolean;
}

export type SortField = "name" | "value" | "currency";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}
