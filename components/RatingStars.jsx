"use client";

export default function RatingStars({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <svg
      key={i}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={i < Math.round(rating) ? "gold" : "gray"}
      className="w-5 h-5"
    >
      <path d="M12 .587l3.668 7.568L24 9.753l-6 5.85 1.417 8.266L12 19.771l-7.417 4.098L6 15.603 0 9.753l8.332-1.598z" />
    </svg>
  ));

  return <div className="flex">{stars}</div>;
}
