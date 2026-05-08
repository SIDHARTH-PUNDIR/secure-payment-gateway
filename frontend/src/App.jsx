import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center flex-col space-y-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Secure Pay</h1>
      <div className="flex space-x-4">
        <Link to="/login" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Log In</Link>
        <Link to="/register" className="px-6 py-2 bg-white text-blue-600 border border-blue-600 rounded hover:bg-slate-50">Register</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;