import React, { useState } from 'react'

const LikeButton = () => {
  const [liked, setLiked] = useState(false)

  return (
    <div>
      <h1 className="flex items-center gap-3 text-2xl">
        {liked ? (
          <i className="fa-solid fa-thumbs-up text-blue-500"></i>
        ) : (
          <i className="fa-regular fa-thumbs-down text-gray-500"></i>
        )}
        {liked ? "Liked" : "Disliked"}
      </h1>

      <button
        className="bg-red-500 p-3 mt-4 rounded text-white"
        onClick={() => setLiked(!liked)}
      >
        Toggle
      </button>
    </div>
  )
}

export default LikeButton
