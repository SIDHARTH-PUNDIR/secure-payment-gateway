import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const [secureData, setSecureData] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        // Fetch User Data & History simultaneously
        const [userRes, historyRes] = await Promise.all([
          axios.get('http://localhost:5001/api/auth/protected-data', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://localhost:5001/api/payments/history', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        setSecureData(userRes.data);
        setTransactions(historyRes.data.transactions);
      } catch (err) {
        console.error(err);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    fetchData();
  }, [navigate]);

  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentStatus('');
    const token = localStorage.getItem('token');

    try {
      const response = await axios.post(
        'http://localhost:5001/api/payments/charge',
        { amount: parseFloat(amount), currency: 'USD' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPaymentStatus('Payment Successful! ✅');
      setAmount('');
      // Add the new transaction directly to the top of the ledger UI
      setTransactions([response.data.transaction, ...transactions]);
      
      // Clear success message after 3 seconds
      setTimeout(() => setPaymentStatus(''), 3000);
    } catch (err) {
      setPaymentStatus(err.response?.data?.error || 'Payment failed ❌');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="bg-white p-6 rounded-xl shadow-lg flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">FinTech Dashboard</h1>
            {secureData && <p className="text-gray-500 text-sm mt-1">Authenticated ID: {secureData.userId}</p>}
          </div>
          <button onClick={handleLogout} className="bg-slate-800 text-white px-5 py-2 rounded hover:bg-slate-700 transition">
            Sign Out
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Payment Terminal (Left Column) */}
          <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg h-fit border-t-4 border-blue-600">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Process Payment</h2>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input 
                    type="number" 
                    step="0.01"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded hover:bg-blue-700 transition shadow-md">
                Charge Account
              </button>
            </form>
            
            {paymentStatus && (
              <div className={`mt-4 p-3 rounded text-sm text-center font-medium ${paymentStatus.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {paymentStatus}
              </div>
            )}
          </div>

          {/* Transaction Ledger (Right Column) */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
            
            {transactions.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 rounded border border-dashed border-gray-300">
                <p className="text-gray-500 italic">No transactions found for this account.</p>
              </div>
            ) : (
              <div className="overflow-hidden border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(tx.created_at).toLocaleDateString()} <span className="text-gray-400">at</span> {new Date(tx.created_at).toLocaleTimeString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                          ${parseFloat(tx.amount).toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}