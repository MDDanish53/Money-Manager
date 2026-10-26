import { ArrowRight } from "lucide-react";
import moment from "moment";
import TransactionInfoCard from "./TransactionInfoCard"

const RecentTransactions = ({transactions, onMore}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <h4 className="text-lg">Recent Transactions</h4>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm hover:bg-gray-100 hover:text-purple-600 transition-colors duration-200">
          More <ArrowRight className="text-base" size={15} />
        </button>

      </div>
      <div className="mt-6">
        {transactions?.slice(0, 5)?.map((transaction) => (
          <TransactionInfoCard 
            key={transaction.id}
            title={transaction.name}
            icon={transaction.icon}
            date={moment(transaction.date).format("Do MMM YYYY")}
            amount={transaction.amount}
            type={transaction.type}
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  )
};

export default RecentTransactions;
