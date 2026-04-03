import { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Lightbulb, TrendingDown, Target } from 'lucide-react';

export function Insights() {
  const transactions = useStore((state) => state.transactions);

  const insights = useMemo(() => {
    if (transactions.length === 0) return null;

    const expenses = transactions.filter(tx => tx.type === 'expense');
    
    // Highest spending category
    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {} as Record<string, number>);
    
    let topCategory = { name: 'N/A', amount: 0 };
    Object.entries(categoryTotals).forEach(([name, amount]) => {
      if (amount > topCategory.amount) topCategory = { name, amount };
    });

    // Largest single expense
    let largestExpense = { description: 'N/A', amount: 0 };
    expenses.forEach(tx => {
      if (tx.amount > largestExpense.amount) largestExpense = { description: tx.description, amount: tx.amount };
    });

    return { topCategory, largestExpense };
  }, [transactions]);

  if (!insights) return null;

  return (
    <Card className="mt-4 bg-primary/5 border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-primary" /> 
          Financial Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3 p-3 bg-background/50 rounded-lg border">
            <Target className="w-8 h-8 text-rose-500 mt-1" />
            <div>
              <p className="text-sm font-medium">Top Spending Category</p>
              <p className="text-2xl font-bold tracking-tight text-foreground">
                {insights.topCategory.name}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                ₹{insights.topCategory.amount.toFixed(2)} total spent
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-background/50 rounded-lg border">
            <TrendingDown className="w-8 h-8 text-amber-500 mt-1" />
            <div>
              <p className="text-sm font-medium">Largest Single Expense</p>
              <p className="text-2xl font-bold tracking-tight text-foreground line-clamp-1">
                {insights.largestExpense.description}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                ₹{insights.largestExpense.amount.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
