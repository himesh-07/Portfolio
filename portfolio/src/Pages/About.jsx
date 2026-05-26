import React, { useState } from "react";
import ContactModal from "../components/ContactModal";
import { motion } from "framer-motion";
import { IoMdDownload } from "react-icons/io";
import nw from "../assets/nw.png";
import AnimatedButton from "../components/AnimatedButton";

import Techstack from "../Components/Techstack";
const About = () => {
  const [open, setOpen] = useState(false);
   const timelineData = [
    {
      year: "2024",
      title: "Summer Internship at Internpe",
      description:
        " This is my first internship of domain web development to learn basic ",
    },
    {
      year: "2025",
      title: "GSSOC-25 ",
      description:
        "Contributed to open-source projects during GirlScript Summer of Code by collaborating with developers, fixing issues, improving UI components, and enhancing real-world development skills using Git and GitHub.",
    
    },
    {
      year: "2025",
      title: "Google Student Ambassdor",
      description:
        "To aware Google tool to student and promote Google-Gemini tool ",
    },
    {
      year: "2025",
      title: "HACKATHON- Hackbios 6.0",
      description:
        "Developed and resolve civic issue resolve system ",
    },
    {
      year: "2025",
      title: "Techfest Campus Ambassdor IIT-BOMBAY",
      description:
    "become Ambassdor to represent our college at asis largest techfest Event at iit bombay ",
    },
    {
      year: "2026",
      title: "Internship at Ethatra.ai",
      description:
    "As a role of LLM Post Training , to train LLM model and Resolve Ai artifats ",
    },
  ];
  return (
    <section id="about" className="bg-black w-full  h-full  ">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-29 items-center">
        
        {/* Left Image */}
        
           <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-xl"
    >
    <div className="flex justify-center items-center w-full px-6 py-10 md:px-10">
  <div className="relative group">
    {/* Optional: Glow effect behind the image */}
    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-white-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
    
    <img
      src={nw}
      alt="about"
      className="relative rounded-2xl shadow-2xl 
      w-full max-w-[400px] aspect-auto
      border border-white transition-transform duration-500 hover:scale-[1.02]"
    />
  </div>
</div>


</motion.div>
        {/* Right Content */}
        <div className="py-4 justify-items-center top-0 ">
          <h2 className="text-4xl font-bold mb-8 top-35 text-indigo-500 flex  ">
            About Me
          </h2>

          <p className="text-white mb-4 leading-relaxed px-4 md:px-10 text-lg text-center ">
            Hi, I'am <span className="font-semibold  ">Himesh Thakur</span> a passionate  developer and designer.
            I love creating modern, responsive websites and engaging user experiences.
          
          </p>

          <p className="text-white mb-6 leading-relaxed px-4 md:px-10 text-lg text-center "> 
            I specialize in React, frontend development, and UI/UX design.
            My goal is to build clean and user-friendly digital products.
          </p>
          <p className="text-white mb-6 leading-relaxed px-4 md:px-10 text-lg text-center">
            I currently work at role of LLM Post Traning   at <span className="font-semibold text-blue-500  ">Ethara.ai</span> company by which i have work experience ,Good communication. 

          </p>
          <p className="text-white mb-6 leading-relaxed px-4 md:px-10 text-lg align-bottom text-center">Outside of coding, I love ❤️ engaging in activities that keep me creative and inspired:</p>
          

            <div className="flex justify-center w-full ">
               <button
    onClick={() => setOpen(true)}
    className=" bg-indigo-600 text-white px-8 py-2  hover:bg-blue-400   group-hover:text-white transition-colors text-2xl font-mono rounded-lg"
               >
              Contact 
           </button>
           {open && <ContactModal close={()=>setOpen(false)}/>}
                 </div>



        </div>
        
      </div> 
      
              <a href="https://drive.google.com/file/d/1zwgBAGCeafZUbzh2BznS-NT8A27THqvj/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="">
             <div className=" mt-34  pb-4  flex justify-center bg-black ">
              <AnimatedButton className="text-stone-50  mt-6 bg-blue-600 pl-18 flex  hover:bg-blue-400 text-2xl font-mono   rounded-3xl">Download Cv<IoMdDownload className=" text-3xl ml-2" /></AnimatedButton>
             
             </div>
             </a>
        
  <section  id="about"
  className=" bg-black z-10 "
                >
  <div className=" mt-6   ml-3 relative z-20 justify-items-center  my-13 mb-14">
    
     <h2 className="ml-2 font-Mono font-semibold text-3xl text-gray-50 ">
      Professional {""}<span className="text-blue-600  font-mono stroke-yellow-400"> SkillSet</span>
       </h2>


  </div>
  <Techstack />
</section>

    <section id="achievement " className="bg-black py-10 px-5 overflow-hidden sm:px-6 md:px-10 lg:px-16 w-full "> 

      <div className="flex justify-center lg:justify-start   pl-4   border-indigo-500   lg:border-l-4">
         <h1 className="text-white text-2xl sm:text-3xl md:text-3xl lg:text-4xl  font-mono justify-center text-left flex-wrap  ">
           ACHIEVEMENT<span className="text-blue-500 font-extrabold">'S</span>
         </h1>
     </div>

     <div className="mt-6 text-white flex flex-col justify-center ">
     
      
       <section className="bg-black text-white py-16 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        

        <div className="relative border-l-4 border-blue-500 ml-4">
          {timelineData.map((item, index) => (
            <div key={index} className="mb-14 ml-8 relative">
              {/* Circle */}
              <div className="absolute -left-[47px] top-12  w-6 h-6 bg-white rounded-full border-4 border-gray-700 shadow-lg justify-center"></div>

              {/* Card */}
              <div className="bg-gradient-to-b from-blue-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 border border-white hover:shadow-slate-300">
                <p className="text-stone-50 font-semibold text-md mb-2">
                  {item.year}
                </p>

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-white  leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

     </div>


    </section>
  </section>
  );
};

export default About;