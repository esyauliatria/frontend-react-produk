import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Nav';
import Produk from './pages/Produk';
import Kategori from './pages/Kategori';
import AddProduk from './pages/Add.Produk';
import EditProduk from './pages/Edit.Produk';


function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/produk' element={<Produk />} />
        <Route path='/kategori' element={<Kategori />} />
        <Route path='/produk/add' element={<AddProduk />} />
        <Route path='/produk/edit/:id' element={<EditProduk />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;