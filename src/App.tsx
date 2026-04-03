import { Layout } from './components/layout/Layout';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { OverviewCharts } from './components/dashboard/OverviewCharts';
import { TransactionList } from './components/transactions/TransactionList';
import { Insights } from './components/dashboard/Insights';

function App() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">
            Hey! Here's a quick look at your recent transactions.
          </p>
        </div>
        
        <SummaryCards />
        <Insights />
        <OverviewCharts />
        <TransactionList />
      </div>
    </Layout>
  );
}

export default App;
