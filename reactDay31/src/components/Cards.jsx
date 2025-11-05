import React from "react";
import { useNavigate } from "react-router";

const Cards = ({ elem }) => {
  const { category, title, description, id, image, price, rating } = elem;
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/addtocard/${id}`)}
      className="mx-auto overflow-hidden transition-shadow duration-300 bg-white shadow-md cursor-pointer max-w-80 h-120 rounded-xl hover:shadow-lg"
    >
      <img src={image} alt={title} className="object-contain w-full p-4 h-50" />
      <div className="px-6 py-4">
        <h2 className="mb-2 text-lg font-semibold">{title.slice(0, 20)}</h2>
        <p className="mb-2 text-sm text-gray-600">{category}</p>
        <p className="text-sm text-gray-700 line-clamp-2">{description}</p>
      </div>
      <div className="flex items-center justify-between px-6 py-4">
        <span className="text-xl font-bold text-green-600">${price}</span>
        <span className="text-sm text-yellow-500">⭐ {rating.rate}</span>
      </div>
    </div>
  );
};

export default Cards;
