import React from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="py-10">
        <h1 className="text-center text-4xl font-extrabold text-slate-900 mb-10">Our Products</h1>
        <ProductList />
      </main>
      <Footer />
    </div>
  );
}

export default App;