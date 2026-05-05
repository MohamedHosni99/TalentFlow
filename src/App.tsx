import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { CandidatePage } from './pages/CandidatePage';
import { ErrorBoundary } from './components/ErrorBoundary';
import './styles/globals.css';

function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.07)] py-6 text-center text-[13px] text-txt-3">
      © 2024 TalentFlow · Built with Vite + React + Tailwind CSS
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className="flex flex-col min-h-screen">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/candidate/:id" element={<CandidatePage />} />
          </Routes>
          <Footer />
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
