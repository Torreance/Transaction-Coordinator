import TransactionCard from "./TransactionCard";

export default function Dashboard({ transactions }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {transactions.map(tx => (
        <TransactionCard key={tx.id} transaction={tx} />
      ))}
    </div>
  );
}