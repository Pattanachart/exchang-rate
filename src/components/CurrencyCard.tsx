import { ArrowUp, ArrowDown } from 'lucide-react';
import { MiniChart } from './MiniChart';

interface CurrencyCardProps {
  pair: string;
  rate: string;
  change: string;
  isPositive: boolean;
  chartData: number[];
}

export function CurrencyCard({ pair, rate, change, isPositive, chartData }: CurrencyCardProps) {
  const borderColor = isPositive ? 'border-green-500' : 'border-red-500';
  const textColor = isPositive ? 'text-green-500' : 'text-red-500';
  const bgGradient = isPositive 
    ? 'bg-gradient-to-br from-green-950/20 to-green-900/10' 
    : 'bg-gradient-to-br from-red-950/20 to-red-900/10';

  return (
    <div
      className={`${borderColor} ${bgGradient} border-2 rounded-xl p-6 backdrop-blur-sm relative overflow-hidden`}
    >
      {/* Subtle glow effect */}
      <div
        className={`absolute inset-0 ${
          isPositive ? 'bg-green-500/5' : 'bg-red-500/5'
        } blur-xl`}
      ></div>

      <div className="relative z-10">
        {/* Currency Pair */}
        <h2 className="text-white mb-4">{pair}</h2>

        {/* Rate */}
        <div className={`${textColor} mb-2 text-5xl`}>
          {rate}
        </div>

        {/* Change Percentage */}
        <div className={`${textColor} flex items-center gap-1 mb-4`}>
          {isPositive ? (
            <ArrowUp className="w-4 h-4" />
          ) : (
            <ArrowDown className="w-4 h-4" />
          )}
          <span>{change}</span>
        </div>

        {/* Mini Chart */}
        <MiniChart data={chartData} isPositive={isPositive} />
      </div>
    </div>
  );
}
