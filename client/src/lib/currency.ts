// Currency conversion utilities

export interface CurrencyInfo {
  code: string;
  symbol: string;
  name: string;
}

export const currencies: Record<string, CurrencyInfo> = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound' },
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  NGN: { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  ZAR: { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  AED: { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
};

// Exchange rates relative to USD (base currency)
export const exchangeRates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.12,
  AUD: 1.53,
  CAD: 1.36,
  NGN: 1580.00,
  ZAR: 18.75,
  AED: 3.67,
  SGD: 1.34,
};

export function convertPrice(usdPrice: number, targetCurrency: string): number {
  const rate = exchangeRates[targetCurrency] || 1;
  return Math.round(usdPrice * rate);
}

export function formatPrice(amount: number, currencyCode: string): string {
  const currency = currencies[currencyCode];
  if (!currency) return `$${amount}`;
  
  // Format with appropriate decimals
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
  
  return `${currency.symbol}${formatted}`;
}

export async function getUserCountryCode(): Promise<string> {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return data.country_code || 'US';
  } catch (error) {
    console.error('Error fetching user location:', error);
    return 'US';
  }
}

export function getCurrencyFromCountry(countryCode: string): string {
  const countryToCurrency: Record<string, string> = {
    US: 'USD',
    GB: 'GBP',
    EU: 'EUR',
    DE: 'EUR',
    FR: 'EUR',
    IT: 'EUR',
    ES: 'EUR',
    IN: 'INR',
    AU: 'AUD',
    CA: 'CAD',
    NG: 'NGN',
    ZA: 'ZAR',
    AE: 'AED',
    SG: 'SGD',
  };
  
  return countryToCurrency[countryCode] || 'USD';
}
