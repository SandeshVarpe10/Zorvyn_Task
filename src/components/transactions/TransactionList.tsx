import { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import type { TransactionType } from '../../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Search, Filter, Plus, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { format } from 'date-fns';

export function TransactionList() {
  const { transactions, role, addTransaction, deleteTransaction } = useStore();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');
  
  // Basic mock form state for Admin 
  const [isAdding, setIsAdding] = useState(false);
  const [newTx, setNewTx] = useState({
    amount: '', date: format(new Date(), 'yyyy-MM-dd'), category: '', description: '', type: 'expense' as TransactionType
  });

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(tx => filterType === 'all' || tx.type === filterType)
      .filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchTerm, filterType]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTx.amount || !newTx.category) return;
    
    addTransaction({
      amount: Number(newTx.amount),
      date: newTx.date,
      category: newTx.category,
      description: newTx.description || newTx.category,
      type: newTx.type
    });
    
    setIsAdding(false);
    setNewTx({ amount: '', date: format(new Date(), 'yyyy-MM-dd'), category: '', description: '', type: 'expense' });
  };

  return (
    <Card className="mt-4">
      <CardHeader className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
        <CardTitle>Recent Transactions</CardTitle>
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="relative">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as TransactionType | 'all')}
              className="appearance-none pl-8 pr-8 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
          {role === 'admin' && (
            <Button onClick={() => setIsAdding(!isAdding)} size="sm">
              <Plus className="h-4 w-4 mr-1" /> Add
            </Button>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        {isAdding && role === 'admin' && (
          <form onSubmit={handleAdd} className="mb-6 p-4 border rounded-lg bg-muted/30 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-6 items-end">
            <div className="space-y-1 sm:col-span-1">
              <label className="text-xs font-medium">Type</label>
              <select 
                value={newTx.type} 
                onChange={e => setNewTx({...newTx, type: e.target.value as TransactionType})}
                className="w-full p-2 text-sm border rounded-md bg-background"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="space-y-1 sm:col-span-1">
              <label className="text-xs font-medium">Amount</label>
              <input type="number" required value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} className="w-full p-2 text-sm border rounded-md bg-background" placeholder="100.00" />
            </div>
            <div className="space-y-1 sm:col-span-1 md:col-span-2">
              <label className="text-xs font-medium">Category</label>
              <input type="text" required value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} className="w-full p-2 text-sm border rounded-md bg-background" placeholder="Groceries" />
            </div>
            <div className="space-y-1 sm:col-span-1">
              <label className="text-xs font-medium">Date</label>
              <input type="date" required value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})} className="w-full p-2 text-sm border rounded-md bg-background" />
            </div>
            <div className="sm:col-span-1 flex space-x-2">
              <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} className="w-full">Cancel</Button>
              <Button type="submit" className="w-full">Save</Button>
            </div>
          </form>
        )}

        <div className="rounded-md border overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium text-right">Amount</th>
                {role === 'admin' && <th className="px-4 py-3 font-medium text-right w-16">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={role === 'admin' ? 5 : 4} className="px-4 py-8 text-center text-muted-foreground">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{tx.date}</td>
                    <td className="px-4 py-3 font-medium">{tx.description}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground">
                        {tx.category}
                      </span>
                    </td>
                    <td className={cn("px-4 py-3 text-right font-medium", tx.type === 'income' ? 'text-emerald-500' : 'text-foreground')}>
                      {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toFixed(2)}
                    </td>
                    {role === 'admin' && (
                      <td className="px-4 py-3 text-right">
                        <Button variant="ghost" size="icon" onClick={() => deleteTransaction(tx.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
