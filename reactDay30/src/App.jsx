// import React from "react";
// import { Link, Route, Routes } from "react-router-dom";
// import Home from "./components/Home";
// import User from "./components/User";
// import Product from "./components/Product";

// const App = () => {
//   return (
//     <div className="flex flex-col items-center justify-start min-h-screen p-6 bg-gray-100">
//       <nav className="flex justify-around w-full max-w-md px-6 py-4 mb-6 bg-white rounded-lg shadow-md">
//         <Link
//           to="/"
//           className="font-semibold text-blue-600 transition hover:text-blue-800"
//         >
//           Home
//         </Link>
//         <Link
//           to="/user"
//           className="font-semibold text-blue-600 transition hover:text-blue-800"
//         >
//           User
//         </Link>
//         <Link
//           to="/product"
//           className="font-semibold text-blue-600 transition hover:text-blue-800"
//         >
//           Product
//         </Link>
//       </nav>

//       <div className="text-center text-gray-700">
//         <h1 className="text-2xl font-bold">Welcome to the App!</h1>
//       </div>

//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/user" element={<User/>}/>
//         <Route path="/product" element={<Product/>}/>
//       </Routes>
//     </div>
//   );
// };

// export default App;


import React from 'react'
import MusicPlayer from './components/MusicPlayer'

const App = () => {
  return (
    <div>
      <MusicPlayer/>
    </div>

  )
}

export default App