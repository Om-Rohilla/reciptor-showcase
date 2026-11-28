import { useState, useEffect } from 'react';
import { getPreferredCurrency, savePreferredCurrency, convertCurrency } from '@/lib/currency';

export function useCurrency() {
  const [currency, setCurrency] = useState<string>('USD');

  useEffect(() => {
    // Load preferred currency from localStorage on mount
    const preferred = getPreferredCurrency();
    setCurrency(preferred);
  }, []);

  const changeCurrency = (newCurrency: string) => {
    setCurrency(newCurrency);
    savePreferredCurrency(newCurrency);
  };

  const convert = (amount: number, fromCurrency: string = 'USD') => {
    return convertCurrency(amount, fromCurrency, currency);
  };

  return {
    currency,
    changeCurrency,
    convert,
  };
}

