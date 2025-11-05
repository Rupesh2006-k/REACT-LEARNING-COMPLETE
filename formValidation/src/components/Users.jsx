import React from 'react'

const Users = ({elem,idx}) => {
  return (
    <div>
        <p key={idx} className="px-5 py-2 m-1 text-white border-1 bprder-zinc-200">{elem.Email }</p>
    </div>
  )
}

export default Users