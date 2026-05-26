import { SiContainerd } from "react-icons/si";

import hh from "../assets/HH.jpeg";
import hellodoctor from "../assets/hellodoctor.png";
import civicresolve from "../assets/civicresolve.png";
import fakenews from "../assets/fakenews.png";
import netflix from "../assets/netflix.png";
import student from  "../assets/student.png";
import resolve from  "../assets/resolve.png";
export default function Projects() {
  return (
   <section
  id="project"
  className="bg-gradient-to-b from-black via-blue-950 to-black w-full overflow-hidden scroll-smooth min-h-screen pt-26 pb-36 px-6 "
>
  
  {/* Heading */}
  <div className="flex justify-center mb-14">
    <h1 className="text-blue-500 text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
      Projects
    </h1>
  </div>

  {/* Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-14  ">

    <div className="bg-zinc-900  rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 hover:scale-110 transition duration-500  ">

      {/* Project Image */}
   <div className="w-full h-56  overflow-hidden ">
    <img
      src={hellodoctor}
      alt="project"
      className="w-full h-full object-contain"
    />
    </div>

      {/* Project Content */}
      <div className="p-5">
    
      <h2 className="text-white text-2xl font-bold mb-2">
      Doctor Appointment Website
       </h2>

       <p className="text-gray-400 text-sm leading-relaxed mb-4">
      patient easily book appointment at home.
      </p>

    {/* Buttons */}
      <div className="flex gap-4">
 
      <a href="https://himesh-07.github.io/hello-doctor/"
      target="_blank"
  rel="noopener noreferrer"
       className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-white font-semibold transition duration-300 inline-block">
        Live Demo
      </a>


       <a
  href="https://github.com/himesh-07/hello-doctor"
  target="_blank"
  rel="noopener noreferrer"
  className="border border-blue-500 hover:bg-blue-500 px-4 py-2 rounded-xl text-white font-semibold transition duration-300 inline-block"
>
  GitHub
  </a>
      
         
      </div>
     
     </div>
</div>
<div className="bg-zinc-900 rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 shadow-slate-300 hover:scale-105 transition duration-300">

  {/* Project Image */}
  <div className="w-full h-56  overflow-hidden">
    <img
      src={fakenews}
      alt="project"
      className="w-full h-full object-cover "
    />
  </div>

  {/* Project Content */}
  <div className="p-5">
    
    <h2 className="text-white text-2xl font-bold mb-2">
      Fake News Detector
    </h2>

    <p className="text-gray-400 text-sm leading-relaxed mb-4">
      They Detect fake News and give correct result
    </p>

    {/* Buttons */}
    <div className="flex gap-4">

      <a href="https://himesh-07.github.io/Ai-Fake-News-Detection/"
       target="_blank"
  rel="noopener noreferrer"
       className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-white font-semibold transition duration-300">
        Live Demo
      </a>

      <a  href="https://github.com/himesh-07/Ai-Fake-News-Detection"
       target="_blank"
  rel="noopener noreferrer"
      className="border border-blue-500 hover:bg-blue-500 px-4 py-2 rounded-xl text-white font-semibold transition duration-300">
        GitHub
      </a>

    </div>

  </div>
</div>
<div className="bg-zinc-900 rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 shadow-slate-300 hover:scale-105 transition duration-300">

  {/* Project Image */}
  <div className="w-full h-56 overflow-hidden  ">
    <img
      src={netflix}
      alt="project"
      className="w-full h-full object-contain "
    />
  </div>

  {/* Project Content */}
  <div className="p-5">
    
    <h2 className="text-white text-2xl font-bold mb-2">
      Netflix Data Anaysis
    </h2>

    <p className="text-gray-400 text-sm leading-relaxed mb-4">
      Anaysis backend  Data of Netflix Data Set .
    </p>

    {/* Buttons */}
    <div className="flex gap-4">

      

      <a href="https://github.com/himesh-07/PANDAS"
           target="_blank"
  rel="noopener noreferrer"
       className="border border-blue-500 hover:bg-blue-500 px-4 py-2 rounded-xl text-white font-semibold transition duration-300">
        GitHub
      </a>

    </div>

  </div>
</div>
<div className="bg-zinc-900 rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 shadow-slate-300 hover:scale-105 transition duration-300">

  {/* Project Image */}
  <div className="w-full h-56 overflow-hidden">
    <img
      src={civicresolve}
      alt="project"
      className="w-full h-full object-contain "
    />
  </div>

  {/* Project Content */}
  <div className="p-5">
    
    <h2 className="text-white text-2xl font-bold mb-2">
      Civic Resolve System
    </h2>

    <p className="text-gray-400 text-sm leading-relaxed mb-8">
       User upload issue report  the  Admin see and resolve it.
    </p>

    {/* Buttons */}
    <div className="flex justify-center">

     
      <a  href="https://github.com/himesh-07/civic-issue"
              target="_blank"
  rel="noopener noreferrer"
      className="border border-blue-500 hover:bg-blue-500 px-4 mt-10 py-2 rounded-xl text-white font-semibold transition duration-300">
        GitHub
      </a>

    </div>

  </div>
</div>
<div className="bg-zinc-900 rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 shadow-slate-300 hover:scale-105 transition duration-300">

  {/* Project Image */}
  <div className="w-full h-56 overflow-hidden">
    <img
      src={resolve}
      alt="project"
      className="w-full h-full object-contain "
    />
  </div>

  {/* Project Content */}
  <div className="p-5">
    
    <h2 className="text-white text-2xl font-bold mb-2">
      Wayback-difference
    </h2>

    <p className="text-gray-400 text-sm leading-relaxed mb-4">
      To compare between present interface to past interface of website 
    </p>

    {/* Buttons */}
    <div className="flex justify-center">

      <a  href="http://127.0.0.1:3000/c:/Users/thaku/OneDrive/Desktop/wayback_diff_sstc_ac_in__20201011_vs_20250101.html?serverWindowId=de95248f-6bd0-491f-9c8d-9c1092c748d5"
                   target="_blank"
  rel="noopener noreferrer"
     className="bg-blue-600 hover:bg-blue-700 px-4 py-2 mt-6 rounded-xl text-white font-semibold transition duration-300">
        Live Demo
      </a>

    

    </div>

  </div>
</div>
<div className="bg-zinc-900 rounded-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] overflow-hidden border border-zinc-800 shadow-slate-300 hover:scale-105 transition duration-300">

  {/* Project Image */}
  <div className="w-full h-56 overflow-hidden">
    <img
      src={student}
      alt="project"
      className="w-full h-full object-contain "
    />
  </div>

  {/* Project Content */}
  <div className="p-5">
    
    <h2 className="text-white text-2xl font-bold mb-2">
    Student Data Analysis System using NumPy
    </h2>

    <p className="text-gray-400 text-sm leading-relaxed mb-4">
     It is used to analyze student marks and  analyze student performance
    </p>

    {/* Buttons */}
    <div className="flex justify-center">

     

      <a href="https://github.com/himesh-07/NUMPY"
                   target="_blank"
  rel="noopener noreferrer"
       className="border border-blue-500 hover:bg-blue-500 px-4 py-2 rounded-xl text-white font-semibold transition duration-300">
        GitHub
      </a>

    </div>

  </div>
</div>

</div>
</section>

  

)
}