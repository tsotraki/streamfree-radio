// ============================================================
// StreamFree — App Entry with Router & Providers
// ============================================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PlayerProvider } from './context/PlayerContext';
import { LibraryProvider } from './context/LibraryContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import Country from './pages/Country';
import Genres from './pages/Genres';
import TopStations from './pages/TopStations';

function App() {
  return (
    <BrowserRouter>
      <LibraryProvider>
        <PlayerProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/genres" element={<Genres />} />
              <Route path="/genres/:genre" element={<Genres />} />
              <Route path="/country" element={<Country />} />
              <Route path="/country/:code" element={<Country />} />
              <Route path="/top" element={<TopStations />} />
              <Route path="/library" element={<Library />} />
            </Route>
          </Routes>
        </PlayerProvider>
      </LibraryProvider>
    </BrowserRouter>
  );
}

export default App;
