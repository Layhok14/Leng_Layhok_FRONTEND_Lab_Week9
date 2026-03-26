import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ToggleBox from './components/ToggleBox/ToggleBox';
import AsyncCounter from './components/AsyncCounter/AsyncCounter';

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 flex gap-4 bg-gray-800 text-white">
        <Link to="/">Toggle</Link>
        <Link to="/counter">Counter</Link>
      </nav>

      <Routes>
        {/* GAP: Define the Route for the Home path "/" */}
        <Route path="/" element={<ToggleBox />} />

        {/* GAP: Define the Route for the "/counter" path */}
        <Route path="/counter" element={<AsyncCounter />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
