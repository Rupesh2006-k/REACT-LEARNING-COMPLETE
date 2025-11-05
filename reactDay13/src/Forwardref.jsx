import React, { forwardRef } from 'react'

const Forwardref = forwardRef((props, ref) => {
  return (
    <div>
      <input type="text" placeholder="Enter your name" ref={ref} /> <br /><br />
    </div>
  );
});

export default Forwardref;
