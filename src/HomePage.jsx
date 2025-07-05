// App.jsx   (or wherever you define routes)
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import UpcomingLittersPage from './pages/UpcomingLittersPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/upcoming-litters" element={<UpcomingLittersPage />} />
        {/* …other routes */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
