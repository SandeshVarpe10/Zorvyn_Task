# Finance Dashboard Task

Hey there! This is my submission for the Finance Dashboard frontend assignment. I built this using React, Vite, and Tailwind CSS.

## How to run it
Make sure you have Node installed, then just run:
```bash
npm install
npm run dev
```
Then visit `http://localhost:5173/` in your browser.

## Features
- **Dashboard Overview**: Shows total balance, income, and expenses using cards. I also added some charts using `recharts` to show the balance trend and a pie chart for category breakdowns.
- **Transactions**: Displays a list of recent transactions. You can search by text or filter by Income/Expense.
- **Role Switching**: Added a quick dropdown in the top navbar. If you switch from Viewer to Admin, you'll see a button to add new transactions and delete existing ones.
- **Insights**: A small section that calculates your top spending category and largest expense.
- **State Management**: Used `zustand` to keep track of the transactions and roles. It's also hooked up to localStorage so if you refresh, you don't lose your data!
- Dark mode toggle is also included the navbar. 

## Approach
I wanted to keep the UI clean but functional, so I went with a modern layout using Tailwind variables for the theme. Creating reusable components (like `Card` and `Button`) made it way easier to structure the dashboard sections. I used `date-fns` for dealing with dates and `lucide-react` for the icons.

