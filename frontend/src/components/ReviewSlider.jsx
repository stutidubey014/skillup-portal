import React from 'react';
import { FaStar } from 'react-icons/fa';

// Static Mock Review Data
const mockReviews = [
    { name: "Anuj", title: "Software Engineer", rating: 5, review: "The instructor support was incredible. I landed my job at Google six months after completing the Full Stack program. Highly recommend SkillUp to anyone serious about tech." },
    { name: "Aman", title: "Data Analyst", rating: 5, review: "The projects are very relevant to industry standards. No theoretical fluff, just practical, hands-on learning. The best course platform I've used." },
    { name: "Abhishek", title: "DevOps Specialist", rating: 4, review: "Solid curriculum, especially the cloud modules. The community forum is active and helpful. Wish there was slightly more content on advanced Kubernetes." },
    { name: "Deepanshu", title: "Front-End Developer", rating: 5, review: "A game-changer for my career! The portfolio review sessions were invaluable. The course content is always up-to-date with the latest frameworks." },
    { name: "Adarsh", title: "TCS Associate", rating: 5, review: "Fantastic value. The courses helped me switch careers seamlessly. The learning path is clear and well-structured, suitable for both beginners and intermediates." },
    { name: "Rishabh", title: "Software Engineer", rating: 5, review: "The instructor support was incredible. I landed my job at Google six months after completing the Full Stack program. Highly recommend SkillUp to anyone serious about tech." },
];

// Helper to render stars
const StarRating = ({ rating }) => (
    <div className="flex text-yellow-500">
        {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={`w-4 h-4 ${i < rating ? 'opacity-100' : 'opacity-30'}`} />
        ))}
    </div>
);


const ReviewSlider = () => {
    return (
        <div className="w-full relative overflow-hidden py-4">
            <style>
                {`
                @keyframes scroll-reviews {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); } /* Half the list to loop seamlessly */
                }
                .review-scroll-container {
                    display: flex;
                    width: 200%; /* Double the width to accommodate duplicate items */
                    animation: scroll-reviews 60s linear infinite;
                }
                .review-card-wrapper {
                    flex-shrink: 0;
                    width: 300px; /* Fixed width for each card */
                    margin-right: 20px;
                }
                @media (max-width: 768px) {
                    .review-card-wrapper {
                        width: 90vw; 
                        margin-right: 16px;
                    }
                }
                `}
            </style>
            <div className="review-scroll-container">
                {[...mockReviews, ...mockReviews].map((review, index) => (
                    <div 
                        key={index} 
                        className="review-card-wrapper p-6 bg-gray-900 rounded-xl border border-gray-800 shadow-lg hover:shadow-indigo-500/20 transition-shadow"
                    >
                        <StarRating rating={review.rating} />
                        <h3 className="text-lg font-semibold text-white mt-3">{review.name}</h3>
                        <p className="text-sm text-indigo-400 mb-4">{review.title}</p>
                        <p className="text-gray-300 text-sm italic line-clamp-4">"{review.review}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewSlider;
