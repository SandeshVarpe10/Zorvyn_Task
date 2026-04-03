import { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Wallet, Moon, Sun, UserCircle } from 'lucide-react';

export function Navbar() {
  const { role, setRole } = useStore();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-8">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight mr-auto">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Wallet className="h-5 w-5" />
          </div>
          FinanceFlow
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 border rounded-full px-3 py-1.5 min-w-[140px]">
            <UserCircle className="h-4 w-4 text-muted-foreground mr-1" />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'admin' | 'viewer')}
              className="bg-transparent text-sm font-medium outline-none cursor-pointer flex-1"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            title="Toggle theme"
          >
            {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
