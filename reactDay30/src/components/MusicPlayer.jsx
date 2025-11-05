// import React, { useEffect, useState, useRef } from "react";

// export default function MusicPlayer() {
//   const [song, setSong] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const audioRef = useRef(null);

//   // Fetch song data from iTunes API
//     useEffect(() => {
//         fetch("https://itunes.apple.com/search?term=arijit+singh&entity=song&limit=2")
//         .then((res) => {
//             console.log(res);
            
//         return res.json()})
//         .then((data) => setSong(data.results[0]));
//     }, []);

//   const togglePlay = () => {
//     if (!audioRef.current) return;
//     if (isPlaying) {
//       audioRef.current.pause();
//     } else {
//       audioRef.current.play();
//     }
//     setIsPlaying(!isPlaying);
//   };

//   if (!song) return <p className="mt-10 text-center text-gray-400">Loading song...</p>;

//   return (
//     <div className="flex flex-col items-center justify-center h-screen text-white bg-gradient-to-b from-gray-900 to-gray-800">
//       <div className="p-6 text-center bg-gray-700 shadow-2xl rounded-2xl w-80">
//         <img
//           src={song.artworkUrl100.replace("100x100", "600x600")}
//           alt={song.trackName}
//           className="mb-4 shadow-lg rounded-xl"
//         />
//         <h2 className="mb-1 text-xl font-bold">{song.trackName}</h2>
//         <p className="mb-3 text-sm text-gray-300">{song.artistName}</p>

//         <audio ref={audioRef} src={song.previewUrl} />

//         <button
//           onClick={togglePlay}
//           className="px-6 py-2 text-white transition-all duration-200 bg-blue-500 rounded-full shadow-md hover:bg-blue-600"
//         >
//           {isPlaying ? "⏸️ Pause" : "▶️ Play"}
//         </button>
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState, useRef } from "react";

export default function MusicPlayer() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Fetch 10 songs from iTunes
  useEffect(() => {
    fetch("https://itunes.apple.com/search?term=arijit+singh&entity=song&limit=10")
      .then((res) => res.json())
      .then((data) => {
        setSongs(data.results);
        setCurrentSong(data.results[0]); // default to first song
      })
      .catch((err) => console.error("Error fetching songs:", err));
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(false);
  };

  if (!currentSong) return <p className="mt-10 text-center text-gray-400">Loading songs...</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-white bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Player */}
      <div className="p-6 mb-6 text-center bg-gray-700 shadow-2xl rounded-2xl w-80">
        <img
          src={currentSong.artworkUrl100.replace("100x100", "600x600")}
          alt={currentSong.trackName}
          className="mb-4 shadow-lg rounded-xl"
        />
        <h2 className="mb-1 text-xl font-bold">{currentSong.trackName}</h2>
        <p className="mb-3 text-sm text-gray-300">{currentSong.artistName}</p>

        <audio ref={audioRef} src={currentSong.previewUrl} />

        <button
          onClick={togglePlay}
          className="px-6 py-2 text-white transition-all duration-200 bg-blue-500 rounded-full shadow-md hover:bg-blue-600"
        >
          {isPlaying ? "⏸️ Pause" : "▶️ Play"}
        </button>
      </div>

      {/* Song List */}
      <div className="p-4 overflow-y-auto bg-gray-700 shadow-lg w-80 rounded-2xl max-h-96">
        <h3 className="mb-3 text-lg font-bold">Song List</h3>
        <ul>
          {songs.map((song, index) => (
            <li
              key={song.trackId}
              onClick={() => playSong(song)}
              className={`p-2 mb-2 rounded cursor-pointer transition-colors ${
                currentSong.trackId === song.trackId ? "bg-blue-600" : "hover:bg-gray-600"
              }`}
            >
              {index + 1}. {song.trackName} - {song.artistName}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
  