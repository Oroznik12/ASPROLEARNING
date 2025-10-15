import { useCurrency } from '@/contexts/CurrencyContext';
import { currencies } from '@/lib/currency';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DollarSign } from 'lucide-react';

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex items-center gap-2">
      <DollarSign className="h-4 w-4 text-muted-foreground" />
      <Select value={currency} onValueChange={setCurrency}>
        <SelectTrigger className="w-[140px] h-9" data-testid="select-currency">
          <SelectValue placeholder="Currency" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(currencies).map(([code, info]) => (
            <SelectItem key={code} value={code} data-testid={`option-currency-${code.toLowerCase()}`}>
              {info.symbol} {code}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
