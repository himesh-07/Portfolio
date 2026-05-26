import React from "react";


import {
  SiNextdotjs,
  
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiMongodb,
 
  SiGit,
  SiFirebase,
 
 

  SiPostgresql,
  SiPython,

  SiTailwindcss,



 
 

} from "react-icons/si";

import { FaRust } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";

const techs = [
  { label: "C++", icon: <TbBrandCpp className="w-6 h-6 text-blue-400" /> },
  { label: "Javascript", icon: <SiJavascript className="w-6 h-6 text-yellow-400" /> },

 
  { label: "Node.Js", icon: <SiNodedotjs className="w-6 h-6 text-green-500" /> },
  { label: "React.Js", icon: <SiReact className="w-6 h-6 text-cyan-300" /> },
  
  { label: "Mongo DB", icon: <SiMongodb className="w-6 h-6 text-green-400" /> },

  { label: "Next.js", icon: <SiNextdotjs className="w-6 h-6 text-white" /> },
  { label: "Git", icon: <SiGit className="w-6 h-6 text-orange-500" /> },
  { label: "Firebase", icon: <SiFirebase className="w-6 h-6 text-yellow-500" /> },

  { label: "Postgresql", icon: <SiPostgresql className="w-6 h-6 text-sky-400" /> },
  { label: "Python", icon: <SiPython className="w-6 h-6 text-yellow-300" /> },
 
  { label: "Tailwind CSS", icon: <SiTailwindcss className="w-6 h-6 text-cyan-400" /> },

  
];

function TechBadge({ icon, label }) {
  return (
    <div className="group flex items-center gap-2 px-4 py-2 rounded-full shadow-blue-800 border-2 border-blue-600 bg-black hover:border-blue-700 hover:bg-purple-blue-500 hover:scale-105 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
      <div className="flex items-center justify-center w-6 h-6 flex-shrink-0">
        {icon}
      </div>

      <span className="text-white group-hover:text-white text-sm font-medium whitespace-nowrap transition-colors duration-200">
        {label}
      </span>
    </div>
  );
}

function Techstack() {
  return (
    <section className="w-full pb-12">
    
      

      <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto px-4">
        {techs.map((tech) => (
          <TechBadge
            key={tech.label}
            icon={tech.icon}
            label={tech.label}
          />
        ))}
      </div>
    </section>
  );
}

export default Techstack;