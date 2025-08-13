export default function DealView({ transaction }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">{transaction.propertyAddress}</h2>
      <p><strong>Client:</strong> {transaction.clientName}</p>
      <p><strong>Closing Date:</strong> {new Date(transaction.closingDate).toLocaleDateString()}</p>
      <p><strong>Status:</strong> {transaction.status}</p>
      <h3 className="text-xl mt-4 font-bold">Checklist</h3>
      <ul className="list-disc list-inside">
        {transaction.checklist?.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}