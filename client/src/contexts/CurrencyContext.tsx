import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getUserCountryCode, getCurrencyFromCountry } from '@/lib/currency';

interface CurrencyContextType {
  currency: string;
  setCurrency: (currency: string) => void;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<string>('USD');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUserCurrency = async () => {
      try {
        // Check if user has a saved preference
        const savedCurrency = localStorage.getItem('preferredCurrency');
        if (savedCurrency) {
          setCurrency(savedCurrency);
        } else {
          // Auto-detect based on location
          const countryCode = await getUserCountryCode();
          const detectedCurrency = getCurrencyFromCountry(countryCode);
          setCurrency(detectedCurrency);
        }
      } catch (error) {
        console.error('Error loading currency:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserCurrency();
  }, []);

  const handleSetCurrency = (newCurrency: string) => {
    setCurrency(newCurrency);
    localStorage.setItem('preferredCurrency', newCurrency);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: handleSetCurrency, isLoading }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
}
