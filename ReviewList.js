import React from 'react';

const ReviewList = ({ reviews }) => {
  return (
    <div>
      <h2>Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((review, index) => (
          <div key={index} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h3>{review.name}</h3>
            <p>Rating: {review.rating} / 5</p>
            <p>{review.review}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default ReviewList;