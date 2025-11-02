// /src/pages/List.js
import React, { useEffect, useState } from 'react';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import app from '../firebase';

const db = getFirestore(app);

function List() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const snapshot = await getDocs(collection(db, 'reviews'));
      const reviewsList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReviews(reviewsList);
    };
    fetchReviews();
  }, []);

  return (
    <div className="container mt-4">
      <h2>User Reviews</h2>
      {reviews.map((review) => (
        <div key={review.id} className="card mb-2">
          <div className="card-body">
            <p>{review.text}</p>
            {/* Add edit/delete buttons if needed */}
          </div>
        </div>
      ))}
    </div>
  );
}

export default List;