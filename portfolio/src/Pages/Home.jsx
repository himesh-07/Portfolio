import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ContactModal from "../Components/ContactModal";
import hh from "../assets/HH.jpeg";
import SplashCursor from "../Components/SplashCursor";
import TextType from "../Components/TextType";
import MarqueeSection from "../Components/MarqueeSection";
import AnimatedButton from "../Components/AnimatedButton";
import { FaGithub,  FaXTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import free from "../assets/free.png";


export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="scroll-smooth">

     

      {/* Hero Section */}
     
<section
  id="home"
  className="relative h-screen top-0 flex items-center bg-black text-white px-6 overflow-hidden z-0"
>
  {/* Background Effect */}
<div className="fixed top-0 left-0 w-full h-full  z-0 ">
    <SplashCursor
  starSpeed={0.9}
    density={1.7}
    hueShift={320}
    speed={0.7}
    glowIntensity={0.1}
    saturation={0.2}
    mouseRepulsion={false}
    repulsionStrength={0}
    twinkleIntensity={0.85}
    rotationSpeed={0.15}
    transparent
    />
 </div>

  {/* Content Wrapper */}
 
 <div
  className="
    relative z-10 w-full
    flex flex-col md:flex-row
    items-center md:items-center
    justify-between
    gap-10
    px-4 sm:px-6 md:px-10
    py-10
    overflow-hidden
  "
>
  
  {/* Left Content */}
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    className="
      w-full
      md:w-1/2
      flex flex-col
      items-start
      text-left
    "
  >

   {/* Greeting + Name */}
<div
  className="
    font-mono
    w-full
    space-y-3
  "
>
  <h1
    className="
      text-3xl
      sm:text-4xl
      md:text-4xl
      lg:text-4xl
      font-bold
      whitespace-nowrap
    "
  >
    Hi There! 👋🏻
  </h1>

  <h2
    className="
      text-3xl
      sm:text-4xl
      md:text-4xl
      lg:text-4xl
      font-bold
      leading-tight
      whitespace-nowrap
    "
  >
    I'M{" "}
    <span className=" text-indigo-600 font-mono">
      HIMESH THAKUR
    </span>
  </h2>
</div>

{/* Typing Animation */}
<div className="mt-5 w-full overflow-hidden">
  <TextType
    className="
      font-mono text-white
      text-xl
      sm:text-2xl
      md:text-4xl
      lg:text-4xl
      font-semibold
      whitespace-nowrap
    "
    text={[
      "Frontend Developer",
      "Google Student Ambassador",
      "AIML Learner",
    ]}
    typingSpeed={65}
    pauseDuration={1500}
    showCursor
    cursorCharacter="|"
    deletingSpeed={60}
    cursorBlinkDuration={0.8}
  />
</div>

{/* Subtitle */}
<p
  className="
    mt-5 mb-6
    font-mono text-white
    text-base
    sm:text-lg
    md:text-xl
    lg:text-2xl
    leading-relaxed
    w-full
    max-w-full
    break-words
  "
>
  Software Engineer | Intern at Ethara.Ai
</p>



    {/* Button */}
    <div className="w-full  sm:justify-start md:justify-start">
  <AnimatedButton
    onClick={() => setOpen(true)}
    className="
      w-[160px]
      md:w-[180px]
      bg-blue-500
      text-white
      font-semibold
      px-4 py-3
      rounded-full
      text-lg md:text-xl
      hover:shadow-[0_0_45px_rgba(59,130,246,0.9)]
      transition-all duration-300
    "
  >
    Contact Me
  </AnimatedButton>
</div>

    {open && <ContactModal close={() => setOpen(false)} />}
  </motion.div>

  {/* Right Image */}
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    className="
      w-full
      md:w-1/2
      flex
      justify-center
      md:justify-end
    "
  >
    <img
      src={free}
      alt="Profile"
      className="
        rounded-2xl
        w-[260px]
        sm:w-[320px]
        md:w-[420px]
        lg:w-[500px]

        transition-all
        duration-500
        hover:rotate-y-12
        hover:-rotate-x-6
        hover:scale-105
        hover:shadow-2xl
      "
    />
  </motion.div>
</div>
</section>



<section id="about"  className="bg-black overflow-hidden w-full py-14 px-4 sm:px-6 md:px-10 lg:px-16" >
  
  {/* Heading */}
  <div className="flex justify-center lg:justify-start relative">
    <h2 className="font-mono text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white flex flex-wrap items-center gap-2 text-center lg:text-left">
      <span>LET ME</span>
      <span className="text-indigo-600 font-extrabold">INTRODUCE </span>
      <span>MYSELF</span>
    </h2>
  </div>

  {/* Main Content */}
  <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mt-12 relative">
    
    {/* Left Side Text */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className=" w-full lg:w-1/2 font-mono space-y-6  text-white  text-center lg:text-left "
    >
      <p className="leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl">
        I'm a 5th-semester Computer Science student with a strong
        passion for{" "}
        <span className="text-indigo-600 font-semibold">
          web development
        </span>.
        Over the course of my development journey, I have built
        skills in Python libraries such as NumPy and Pandas.
      </p>

      <p className="leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl">
        Currently expanding my skills in frontend and backend
        technologies to become a full stack developer, while building
        a solid foundation in AIML and Deep Learning.
      </p>

      <p className="leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl">
        Currently, I am doing an internship at{" "}
        <span className="text-indigo-600 font-semibold">
          Ethara.ai
        </span>.
        This is a great foundation to make my career path better and stronger.
      </p>

      <p className="leading-relaxed text-sm sm:text-base md:text-lg lg:text-xl">
        I’m proficient in JavaScript, C++, Rust, Node.js, and Java,
        and I enjoy working across both backend and frontend stacks.
        My key areas of interest include developing Web Applications.
        Whenever possible, I love ❤️ building projects with Node.js.
      </p>
    </motion.div>

    {/* Right Side Image */}
    <div className="w-full lg:w-1/2 flex justify-center relative">
      <img
        src={hh}
        alt="about"
        className=" w-[250px] sm:w-[320px] md:w-[400px] lg:w-[450px] object-contain border border-white transition-transform duration-500 hover:scale-[1.02] "
      />
    </div>


  </div>
</section>
<MarqueeSection />








      
  


      {/* Contact Section */}
<section
  id="contact"
  className=" realtive z-10 py-10 px-6  bg-black overflow-hidden  justify-items-center"
>
  
  <h2 className="text-3xl  mb-4 text-gray-100 font-mono relative z-20 font-medium ">
    Find Me On !
  </h2>
    <div className="flex gap-6  relative z-10 overflow-hidden mb-12">
          
          <a
            href="https://github.com/himesh-07"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-xl hover:scale-110 transition duration-300 cursor-pointer"
          >
            <FaGithub />
          </a>

          <a
            href="https://x.com/thakurhimesh546"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-xl hover:scale-110 transition duration-300 cursor-pointer"
          >
            <FaXTwitter />
          </a>

          <a
            href="https://www.linkedin.com/in/himesh-thakur-338a8335b/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black text-xl hover:scale-110 transition duration-300 cursor-pointer"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://www.instagram.com/_himeshh07?igsh=a2FubjRleWRsdnZ6"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black  text-xl hover:scale-110 transition duration-300 cursor-pointer"
          >
            <FaInstagram />
          </a>

        </div>



  <p className="mb-6 text-white mt-13">
    Let’s work together 🚀
  </p>

  
  
</section>
</div>
  
  )
}
