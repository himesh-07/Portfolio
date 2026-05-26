
import { useState, useEffect, useRef } from "react";

const IMAGES = [
 "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",

  // White logos for dark background
  "https://cdn.simpleicons.org/github/white",
   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",

  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.simpleicons.org/vercel/white",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
 "https://cdn.simpleicons.org/nextdotjs/white",
  
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",

  

  
  "https://cdn.simpleicons.org/picsart/white",

 
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",

  
  "https://cdn.simpleicons.org/jetbrains/white",
];

export const MarqueeSection = () => {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollPos = (window.scrollY - (window.scrollY + rect.top) + window.innerHeight) * 0.3;
      setOffset(scrollPos);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const row1 = [...IMAGES.slice(0, 11), ...IMAGES.slice(0, 11), ...IMAGES.slice(0, 11)];
  const row2 = [...IMAGES.slice(11), ...IMAGES.slice(11), ...IMAGES.slice(11)];

  return (
    <section ref={sectionRef} className="bg-black pt-8  pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves Right */}
        <h1 className="font-mono text-2xl sm:text-3xl md:text-4xl lg:text-5xl pl-10 text-white flex flex-wrap items-center gap-2 text-center  ">Tools & Technologies </h1>
        <div className="flex gap-3" style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}>
          {row1.map((src, i) => (
            <img key={i} src={src} loading="lazy" className="w-[180px] h-[180px] object-contain shrink-0 p-6 justify-between " alt="Work sample" />
          ))}
        </div>
        {/* Row 2: Moves Left */}
        <div className="flex gap-3" style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}>
          {row2.map((src, i) => (
            <img key={i} src={src} loading="lazy" className="w-[180px] h-[180px] object-contain shrink-0 p-6" alt="Work sample" />
          ))}
        </div>
      </div>
    </section>
  );
}; 
export default MarqueeSection;