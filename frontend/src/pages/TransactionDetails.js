import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import DealView from "../components/DealView";

export default function TransactionDetails() {
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/transactions/${id}`)
      .then(res => setTransaction(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!transaction) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <DealView transaction={transaction} />
    </div>
  );
}