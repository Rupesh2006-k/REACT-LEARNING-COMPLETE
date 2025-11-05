import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [datas, setdatas] = useState([])
    let abc =  async ()=>{
        
        let res = await axios.get('https://picsum.photos/v2/list')
         setdatas(res.data)
       console.log(datas);
       
     }

     useEffect(() => {
       abc()
     },[])
     
  return (
    <div className='p-20'>

        <button className='px-10 py-5 rounded-xl text-2xl text-white  bg-green-500' onClick={abc}>Get Data </button>
    <div className='p-5 bg-red-500 m-5 rounded'> 
        {datas.map(function(elem ,idx){
            return <div key={idx} className='bg-blue-400 w-full p-6 rounded flex items-center justify-between align-center text-white mb-7'>
                  <img className='w-[50%] rounded-xl'  src={elem.download_url} />
                  <h1 className='text-4xl'>{elem.author}</h1>
            </div>
        })}
    </div>
    </div>
  )
}

export default App