import { Download, LoaderCircle, Mail } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard";
import moment from "moment";
import { useState } from "react";

const ExpenseList = ({ transactions, onDelete, onDownload, onEmail }) => {
  const [downloadLoader, setDownloadLoader] = useState(false);
  const [mailLoader, setMailLoader] = useState(false);

  const handleDownload = async () => {
    setDownloadLoader(true);
    try {
      await onDownload();
    } finally {
      setDownloadLoader(false);
    }
  };

  const handleEmail = async () => {
    setMailLoader(true);
    try {
      await onEmail();
    } finally {
      setMailLoader(false);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expense Sources</h5>

        <div className="flex items-center justify-end gap-2">
          <button
            disabled={mailLoader}
            onClick={handleEmail}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 cursor-pointer transition-colors"
          >
            {mailLoader ? (
              <>
                <LoaderCircle className="w-4 h-4 animate-spin" />
                Emailing...
              </>
            ) : (
              <>
                <Mail size={15} />
                Email
              </>
            )}
          </button>

          <button
            disabled={downloadLoader}
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 cursor-pointer transition-colors"
          >
            {downloadLoader ? (
              <>
                <LoaderCircle className="w-4 h-4 animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                <Download size={15} />
                Download
              </>
            )}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* display the expenses */}
        {transactions?.map((expense) => (
          <TransactionInfoCard
            key={expense.id}
            title={expense.name}
            icon={expense.icon}
            date={moment(expense.date).format("Do MMM YYYY")}
            amount={expense.amount}
            type="expense"
            onDelete={() => onDelete(expense.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
