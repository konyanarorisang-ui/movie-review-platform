import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import home from './pages/home';
import list from './pages/list';
import details from './pages/details';
import AddReview from './pages/AddReview';
import profile from './pages/profile';
import ReviewForm from './components/ReviewForm';
import ReviewList from './components/ReviewList';
import PrivateRoute from './components/PrivateRoute';


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<home />} />
        <Route path="/list" element={<list />} />
        <Route path="/details/:id" element={<details />} />
        <Route path="/AddReview" element={<AddReview />} />
        <Route path="/profile" element={<profile />} />
      </Routes>
    </Router>
  );
}

export default App;
