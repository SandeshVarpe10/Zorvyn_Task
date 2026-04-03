import { useStore } from '../../store/useStore';
import { Card, CardContent } from '../ui/Card';
import { ArrowDownRight, ArrowUpRight, IndianRupee } from 'lucide-react';
import { cn } from '../../lib/utils';

export function SummaryCards() {
  const transactions = useStore((state) => state.transactions);

  const { income, expense } = transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'income') acc.income += tx.amount;
      else acc.expense += tx.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );

  const balance = income - expense;

  const data = [
    {
      title: 'Total Balance',
      value: balance,
      icon: IndianRupee,
      color: balance >= 0 ? 'text-primary' : 'text-destructive',
      bgColor: balance >= 0 ? 'bg-primary/10' : 'bg-destructive/10',
    },
    {
      title: 'Total Income',
      value: income,
      icon: ArrowUpRight,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Total Expenses',
      value: expense,
      icon: ArrowDownRight,
      color: 'text-rose-500',
      bgColor: 'bg-rose-500/10',
    },
  ];

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
      {data.map((item, index) => (
        <Card key={index} className="overflow-hidden transition-all hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
              <div className={cn("p-2 rounded-full", item.bgColor)}>
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <h2 className="text-3xl font-bold tracking-tight">
                ₹{Math.abs(item.value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
