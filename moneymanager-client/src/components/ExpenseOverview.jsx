import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { prepareLineChartData } from "../util/util";
import CustomLineChart from "./CustomLineChart";

const ExpenseOverview = ({ transactions, onAddExpense }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareLineChartData(transactions);
    setChartData(result);

    return () => {};
  }, [transactions]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg">Expense Overview</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Track your spending over time and analyze your expense trends.
          </p>
        </div>
        <button
          onClick={onAddExpense}
          className="flex items-center gap-1.5 rounded-md bg-green-100 px-3 py-2 text-sm font-semibold text-green-700 transition-colors duration-200 hover:bg-green-200 hover:text-green-800 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Plus size={15} className="text-lg" /> Add Expense
        </button>
      </div>
      <div className="mt-10">
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverview;
