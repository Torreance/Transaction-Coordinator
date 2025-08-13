import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "../components/Dashboard";

export default function Home() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/transactions`)
      .then(res => setTransactions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Transaction Dashboard</h1>
      <Dashboard transactions={transactions} />
    </div>
  );
}