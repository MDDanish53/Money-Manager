import { ArrowRight } from "lucide-react";
import moment from "moment";
import TransactionInfoCard from "./TransactionInfoCard";

const Transactions = ({ transactions, onMore, type, title }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">{title}</h5>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm hover:bg-gray-100 hover:text-purple-600 transition-colors duration-200" onClick={onMore}>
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
            type={type}
            hidenDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default Transactions;
