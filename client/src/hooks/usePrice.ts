import { useCurrency } from '@/contexts/CurrencyContext';
import { convertPrice, formatPrice } from '@/lib/currency';

export function usePrice() {
  const { currency } = useCurrency();

  const convertAndFormat = (usdPriceString: string): string => {
    // Extract numeric value from price string like "$1,299"
    const numericValue = parseInt(usdPriceString.replace(/[^0-9]/g, ''), 10);
    
    if (isNaN(numericValue)) return usdPriceString;

    const converted = convertPrice(numericValue, currency);
    return formatPrice(converted, currency);
  };

  return { convertAndFormat, currency };
}
