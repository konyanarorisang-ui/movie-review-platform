// Example in /src/pages/AddReview.js
import React, { useState } from 'react';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import app from '../firebase';

const db = getFirestore(app);

function AddReview() {
  const [review, setReview] = useState('');
  
  const handleSubmit = async () => {
    try {
      await addDoc(collection(db, 'reviews'), {
        review,
        // Add more fields like user, rating, movieId, etc.
      });
      alert('Review added!');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>Add a Review</h2>
      <textarea value={review} onChange={(e) => setReview(e.target.value)} rows={4} />
      <button className="btn btn-primary" onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default AddReview;