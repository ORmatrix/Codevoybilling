import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './Components/Sidebar/Sidebar';
import Unit from './Components/Pages/Unit';
import GST from './Components/Pages/GST';
import Category from './Components/Pages/Category';
import Product from './Components/Pages/Product';
import Invoice from './Components/Pages/Invoice';
import Purchase from './Components/Pages/Purchase';
import PurchaseReport from './Components/Pages/PurchaseReport';
import Invoicereport from './Components/Pages/Invoicereport';
import Balancesheet from './Components/Pages/Balancesheet';
import Stock from './Components/Pages/Stock';

const App = () => {
  const menuItems = [
    { name: 'Unit', path: '/unit' },
    { name: 'GST', path: '/gst' },
    { name: 'Category', path: '/category' },
    { name: 'Product', path: '/product' },
    { name: 'Invoice', path: '/invoice' },
    { name: 'Purchase', path: '/purchase' },
    { name: 'PurchaseReport', path: '/purchasereport' },
    { name: 'InvoiceReport', path: '/invoicereport' },
    { name: 'Balancesheet', path: '/balancesheet' },
    { name: 'Stock', path: '/stock' },
  ];

  return (
    <Router>
      <div className="flex h-screen bg-blue-100">
        <Sidebar menuItems={menuItems} />

        <div className="flex-1 p-10 overflow-auto ">
          <Routes>
            <Route path="/" element={<Navigate to="/unit" replace />} />
            <Route path="/unit" element={<Unit />} />
            <Route path="/gst" element={<GST />} />
            <Route path="/category" element={<Category />} />
            <Route path="/product" element={<Product />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/purchase" element={<Purchase />} />
            <Route path="/purchasereport" element={<PurchaseReport />} />
            <Route path="/invoicereport" element={<Invoicereport />} />
            <Route path="/balancesheet" element={<Balancesheet />} />
            <Route path="/stock" element={<Stock />} />
            <Route path="*" element={<div>Page Not Found</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
