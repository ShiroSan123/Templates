import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import OurTeam from './OurTeam';
import RenatProfile from './RenatProfile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Другие маршруты вашего приложения */}
        <Route path="/team" element={<OurTeam />} />
        <Route path="/renat" element={<RenatProfile />} />
      </Routes>
    </Router>
  );
}

export default App;