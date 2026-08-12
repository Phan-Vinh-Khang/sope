import { useState } from 'react';
import './App.css';

function App() {
  const [cookies, setCookies] = useState('');
  const [voucherCodes, setVoucherCodes] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('http://localhost:3003/addVoucher_code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cookies: cookies,
          voucher_codes: voucherCodes,
          delay_ms: 100
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || `Lỗi HTTP ${response.status}`);
      }

      setResult(JSON.stringify(responseData, null, 2));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="form-container">
        <h2>Lọc Mã Dữ Liệu</h2>

        <label>Cookie (mỗi cookie 1 dòng):</label>
        <textarea
          placeholder="Dán cookie vào đây, mỗi cookie 1 dòng..."
          value={cookies}
          onChange={(e) => setCookies(e.target.value)}
          className="text-area"
          rows={8}
        />

        <label>Voucher Code (mỗi mã 1 dòng):</label>
        <textarea
          placeholder="Dán voucher code vào đây, mỗi mã 1 dòng..."
          value={voucherCodes}
          onChange={(e) => setVoucherCodes(e.target.value)}
          className="text-area"
          rows={8}
        />

        <button 
          onClick={handleSubmit} 
          className="filter-btn"
          disabled={loading}
        >
          {loading ? 'Đang gửi...' : 'Lọc mã'}
        </button>

        {error && (
          <div className="error-box">
            <strong>Lỗi:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result-box">
            <h3>Phản hồi từ Server:</h3>
            <pre>{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
