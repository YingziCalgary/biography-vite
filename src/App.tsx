import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import SecondPage from './Components/SecondPage';
import ThirdPage from './Components/ThirdPage';
import NotFound from './Components/NotFound'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/"  element={<Home />} />
        <Route path="/secondPage" element={<SecondPage />} />
        <Route path="/thirdPage" element={<ThirdPage />} />
        <Route element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
