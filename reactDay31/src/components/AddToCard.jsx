import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

const AddToCard = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
const fetchProduct = async () => {
  try {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setProduct(res.data);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchProduct();
}, [id]);
console.log("Product ID:", id);


  if (!product)
    return (
      <div className="flex items-center justify-center min-h-screen text-xl text-gray-700">
        Loading...
      </div>
    );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-100">
      <div className="max-w-md p-6 text-center bg-white shadow-lg rounded-xl">
        <img
          src={product.image}
          alt={product.title}
          className="object-contain w-full h-64 mb-4"
        />
        <h2 className="mb-2 text-2xl font-bold">{product.title}</h2>
        <p className="mb-2 text-gray-600">{product.category}</p>
        <p className="mb-4 text-gray-700">{product.description}</p>
        <p className="mb-2 text-lg font-bold text-green-600">
          ${product.price}
        </p>
        <p className="text-yellow-500">⭐ {product.rating.rate}</p>
      </div>
    </div>
  );
};

export default AddToCard;
