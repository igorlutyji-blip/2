
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Doctors from './pages/Doctors';
import Booking from './pages/Booking';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <header className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-2xl font-bold">LIBdentalClinik</h1>
          <nav className="space-x-4">
            <Link to="/">Головна</Link>
            <Link to="/services">Послуги</Link>
            <Link to="/doctors">Лікарі</Link>
            <Link to="/booking">Онлайн-запис</Link>
            <Link to="/reviews">Відгуки</Link>
            <Link to="/contact">Контакти</Link>
          </nav>
        </header>

        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white p-4 text-center">
          LIBdentalClinik © 2025
        </footer>
      </div>
    </Router>
  );
}

export default App;
