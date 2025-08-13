import { Link } from "react-router-dom";

export default function TransactionCard({ transaction }) {
  return (
    <div className="bg-white p-4 shadow-md rounded-lg">
      <h2 className="text-xl font-bold">{transaction.propertyAddress}</h2>
      <p className="text-gray-600">Client: {transaction.clientName}</p>
      <p className="text-gray-600">
        Closing: {new Date(transaction.closingDate).toLocaleDateString()}
      </p>
      <p className="mt-2">
        Status: <span className="font-semibold">{transaction.status}</span>
      </p>
      <Link to={`/transaction/${transaction.id}`}>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          View Details
        </button>
      </Link>
    </div>
  );
}