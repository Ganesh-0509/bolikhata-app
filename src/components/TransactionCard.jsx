import { AlertTriangle, CheckCircle, Copy, Download } from 'lucide-react';
import { generateReceipt, formatIndianCurrency } from '../utils/mandiCalculator';

export default function TransactionCard({ transaction, calculations }) {
  if (!transaction || !calculations) {
    return null;
  }

  const { data } = transaction;
  const { breakdown, warnings, errors, success } = calculations;

  const copyReceipt = () => {
    const receiptText = generateReceipt(data, calculations);
    navigator.clipboard.writeText(receiptText);
    alert('Receipt copied to clipboard! Paste in WhatsApp to send to farmer.');
  };

  const downloadReceipt = () => {
    const receiptText = generateReceipt(data, calculations);
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BoliKhata_Lot_${data.lotNumber}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-mandi-primary to-mandi-secondary p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Transaction #{data.lotNumber}</h2>
            <p className="text-mandi-light mt-1">{new Date(data.timestamp).toLocaleString('en-IN')}</p>
          </div>
          <div className={`px-4 py-2 rounded-full font-semibold ${
            success ? 'bg-green-500' : 'bg-red-500'
          }`}>
            {success ? '✓ Valid' : '✗ Invalid'}
          </div>
        </div>
      </div>

      {/* Errors */}
      {errors && errors.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 m-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-red-500 flex-shrink-0" size={24} />
            <div className="flex-1">
              <h4 className="font-bold text-red-800 mb-2">❌ ERRORS - Transaction Invalid:</h4>
              <ul className="list-disc list-inside space-y-1">
                {errors.map((error, i) => (
                  <li key={i} className="text-red-700">{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Warnings */}
      {warnings && warnings.length > 0 && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 m-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
            <div className="flex-1">
              <h4 className="font-bold text-yellow-800 mb-2">⚠️ WARNINGS - Review Required:</h4>
              <ul className="list-disc list-inside space-y-1">
                {warnings.map((warning, i) => (
                  <li key={i} className="text-yellow-700">{warning}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Details Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Farmer Details */}
        <div className="bg-gray-50 p-5 rounded-lg border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-mandi-primary">
            👨‍🌾 Farmer Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-semibold text-gray-900">{data.farmerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Crop:</span>
              <span className="font-semibold text-gray-900">{data.cropVariety}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bags:</span>
              <span className="font-semibold text-gray-900">{data.bagCount} {data.bagType}</span>
            </div>
          </div>
        </div>

        {/* Buyer Details */}
        <div className="bg-gray-50 p-5 rounded-lg border-2 border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-mandi-primary">
            🛒 Buyer Details
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Buyer:</span>
              <span className="font-semibold text-gray-900">{data.buyerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rate/Quintal:</span>
              <span className="font-semibold text-gray-900">₹{breakdown.ratePerQuintal}/qtl</span>
            </div>
            {breakdown.msp !== 'N/A' && (
              <div className="flex justify-between">
                <span className="text-gray-600">MSP:</span>
                <span className="text-sm text-gray-700">₹{breakdown.msp}/qtl</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Weight Calculations */}
      <div className="px-6 pb-6">
        <div className="bg-blue-50 p-5 rounded-lg border-2 border-blue-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-400">
            ⚖️ Weight Calculations (BIS Compliant)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Gross Weight</p>
              <p className="text-xl font-bold text-gray-900">{breakdown.grossWeightKg} kg</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Tare (BIS)</p>
              <p className="text-xl font-bold text-red-600">-{breakdown.tareWeightKg} kg</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Katoti</p>
              <p className="text-xl font-bold text-red-600">-{breakdown.totalKatotiKg} kg</p>
              {parseFloat(breakdown.katotiPercentage) > 5 && (
                <p className="text-xs text-red-600 font-semibold mt-1">({breakdown.katotiPercentage}% ⚠️)</p>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Net Weight</p>
              <p className="text-2xl font-bold text-green-600">{breakdown.netWeightKg} kg</p>
              <p className="text-sm text-gray-600">({breakdown.netWeightQuintals} qtl)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Breakdown */}
      <div className="px-6 pb-6">
        <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300">
          <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-green-400">
            💰 Payment Breakdown
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-lg">
              <span className="text-gray-700">Gross Value:</span>
              <span className="font-semibold text-gray-900">
                ₹{Number(breakdown.grossValue).toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>APMC Cess (2%):</span>
              <span className="text-red-600">-₹{Number(breakdown.apmcCess).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Agent Commission (1.5%):</span>
              <span className="text-red-600">-₹{Number(breakdown.agentCommission).toLocaleString('en-IN')}</span>
            </div>
            {data.cashAdvance > 0 && (
              <div className="flex justify-between text-sm text-gray-600">
                <span>Cash Advance:</span>
                <span className="text-red-600">-₹{data.cashAdvance.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="border-t-2 border-green-400 pt-3 mt-3">
              <div className="flex justify-between text-2xl font-bold">
                <span className="text-green-700">Net Payable:</span>
                <span className="text-green-700">
                  ₹{Number(breakdown.netPayable).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-6 flex gap-4">
        <button
          onClick={copyReceipt}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
        >
          <Copy size={20} />
          Copy Receipt
        </button>
        <button
          onClick={downloadReceipt}
          className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-semibold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
        >
          <Download size={20} />
          Download
        </button>
      </div>

      {/* Confidence Score */}
      <div className="px-6 pb-6">
        <div className="bg-gray-100 p-4 rounded-lg flex items-center gap-3">
          <CheckCircle className="text-green-500" size={24} />
          <div className="flex-1">
            <p className="text-sm text-gray-600">Parser Confidence</p>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex-1 bg-gray-300 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-green-500 h-full transition-all duration-300"
                  style={{ width: `${transaction.confidence}%` }}
                ></div>
              </div>
              <span className="font-bold text-gray-900">{transaction.confidence}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
