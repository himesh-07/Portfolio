import React from 'react'
import { useState, useEffect, useRef } from "react";
import check from '../assets/check.png';
function Submit({close}) {

  const [open, setOpen] = useState(false);

    return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
   
       <div className=' bg-white border-t-4  border-indigo-500  font-mono p-6 rounded max-w-2xl space-x-3'>
         <h2 className='flex justify-center  text-blue-400 text-2xl font-mono '>THANK YOU</h2>
        <div className='flex justify-center mt-3 '>
         <img src={check}
         alt="Logos"
         className=" rounded-2xl  flex justify-center w-[49px] md:w-[45px] "
     
      
         /></div>
        
        <p className='text-blue-400 text-2xl font-mono'> Submitted Sucessfully</p>
     
   
         
           <div className='flex justify-center mt-8 '>
          <button onClick={close} className="text-white font-mono py-2 px-3 bg-red-600   border border-black rounded-full">
            Close
            
          </button>
            </div>

        </div>
   
   </div>
  )
}

export default Submit