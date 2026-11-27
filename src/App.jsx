import { useState, useEffect } from 'react';
import VoiceInput from './components/VoiceInput';
import TransactionCard from './components/TransactionCard';
import { parseTransaction, validateTransaction } from './utils/hinglishParser';
import { calculateTransaction, calculateAggregateStats } from './utils/mandiCalculator';
import { FileText, TrendingUp } from 'lucide-react';

function App() {
  const [currentTransaction, setCurrentTransaction] = useState(null);
  const [currentCalculations, setCurrentCalculations] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [demoMode, setDemoMode] = useState(true); // Set to true for demo, false for live voice

  // Load transactions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bolikhata-transactions');
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load transactions', e);
      }
    }
  }, []);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (transactions.length > 0) {
      localStorage.setItem('bolikhata-transactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  const handleTranscript = (text) => {
    console.log('Processing transcript:', text);

    // Parse the transaction
    const parsed = parseTransaction(text);
    console.log('Parsed result:', parsed);

    if (parsed.success) {
      // Validate the transaction
      const validation = validateTransaction(parsed.data);
      console.log('Validation result:', validation);

      // Calculate values
      const calculations = calculateTransaction(parsed.data);
      console.log('Calculations:', calculations);

      // Combine everything
      const fullTransaction = {
        ...parsed,
        validation
      };

      setCurrentTransaction(fullTransaction);
      setCurrentCalculations(calculations);

      // Add to history if valid
      if (calculations.success) {
        setTransactions(prev => [...prev, fullTransaction]);
      }
    } else {
      alert('Failed to parse transaction: ' + parsed.error);
    }
  };

  const clearTransaction = () => {
    setCurrentTransaction(null);
    setCurrentCalculations(null);
  };

  const clearAllTransactions = () => {
    if (confirm('Clear all transactions? This cannot be undone.')) {
      setTransactions([]);
      setCurrentTransaction(null);
      setCurrentCalculations(null);
      localStorage.removeItem('bolikhata-transactions');
    }
  };

  const stats = calculateAggregateStats(transactions);

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            🎤 BoliKhata
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Voice-First Mandi Accounting
          </p>
          <p className="text-sm text-gray-600">
            Speak naturally in Hindi-English-Punjabi • 15 seconds vs 90 seconds
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={demoMode}
                onChange={(e) => setDemoMode(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-semibold text-gray-700">Demo Mode (Preset Buttons Only)</span>
            </label>
          </div>
        </div>
      </header>

      {/* Voice Input */}
      <div className="mb-8">
        <VoiceInput onTranscript={handleTranscript} demoMode={demoMode} />
      </div>

      {/* Current Transaction */}
      {currentTransaction && currentCalculations && (
        <div className="mb-8">
          <div className="max-w-5xl mx-auto mb-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Current Transaction</h2>
            <button
              onClick={clearTransaction}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              Clear
            </button>
          </div>
          <TransactionCard
            transaction={currentTransaction}
            calculations={currentCalculations}
          />
        </div>
      )}

      {/* Transaction History */}
      {transactions.length > 0 && (
        <div className="max-w-6xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FileText size={28} className="text-mandi-primary" />
                Transaction History
              </h2>
              <button
                onClick={clearAllTransactions}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
              >
                Clear All
              </button>
            </div>

            {/* Aggregate Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gradient-to-r from-mandi-light to-green-100 rounded-lg">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Lots</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalLots}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Bags</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBags}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Net Weight</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalNetWeight} kg</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Value</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{Number(stats.totalGrossValue).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            {/* Transaction List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {transactions.map((tx, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-mandi-primary transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="bg-mandi-primary text-white px-3 py-1 rounded-full text-sm font-bold">
                        Lot {tx.data.lotNumber}
                      </span>
                      <span className="font-semibold text-gray-900">{tx.data.farmerName}</span>
                      <span className="text-gray-600">→</span>
                      <span className="text-gray-700">{tx.data.buyerName}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {tx.data.cropVariety} • {tx.data.bagCount} {tx.data.bagType} •
                      ₹{tx.data.ratePerQuintal}/qtl
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">
                      ₹{calculateTransaction(tx.data).breakdown.netPayable}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(tx.data.timestamp).toLocaleTimeString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-12 text-center text-gray-600 text-sm">
        <p>🤖 Built with Claude Sonnet 4.5 • Scaler × Wispr Flow Hackathon 2026</p>
        <p className="mt-2">
          BIS IS-16186 Compliant • APMC Regulations 2024 • MSP Validation
        </p>
      </footer>
    </div>
  );
}

export default App;
