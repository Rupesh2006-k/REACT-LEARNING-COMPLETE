import React, { useState } from 'react'

const ColorGenerator = () => {
  let color = JSON.parse(localStorage.getItem("color") || '{"r":0,"g":0,"b":0}');
  console.log(color.r, color.g, color.b);

  const [r, setr] = useState(color.r);
  const [g, setg] = useState(color.g);
  const [b, setb] = useState(color.b);

  const save = () => {
    localStorage.setItem("color", JSON.stringify({ r, g, b }));
  };

  return (
    <div className='m-10'>
      <div
        className='w-[150px] m-2 h-[150px]'
        style={{ backgroundColor: `rgb(${r},${g},${b})` }}
      ></div>

      <input
        type="range"
        value={r}
        min={0}
        max={255}
        onChange={(e) => setr(Number(e.target.value))}
      /> <br /><br />

      <input
        type="range"
        value={g}
        min={0}
        max={255}
        onChange={(e) => setg(Number(e.target.value))}
      /> <br /><br />

      <input
        type="range"
        value={b}
        min={0}
        max={255}
        onChange={(e) => setb(Number(e.target.value))}
      /> <br /><br />

      <button
        className='bg-blue-500 text-white p-2 rounded'
        onClick={save}
      >
        Save Color
      </button>
    </div>
  );
};

export default ColorGenerator;
