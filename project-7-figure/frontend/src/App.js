import React from 'react';
import { Toaster } from './components/ui/toaster';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Companies from './components/Companies';
import Compensation from './components/Compensation';
import Framework from './components/Framework';
import Support from './components/Support';
import Eligibility from './components/Eligibility';
import Guarantee from './components/Guarantee';
import MoneyBack from './components/MoneyBack';
import ApplyForm from './components/ApplyForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App bg-white text-[#0f0f10] antialiased overflow-x-hidden">
      <Nav />
      <Hero />
      <Companies />
      <Compensation />
      <Framework />
      <Support />
      <Eligibility />
      <Guarantee />
      <MoneyBack />
      <ApplyForm />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
