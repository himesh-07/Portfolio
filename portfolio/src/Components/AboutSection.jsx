import { useEffect, useRef } from "react";
import hh from "../assets/HH.jpeg";

const stars = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 2.5 + 1,
  opacity: Math.random() * 0.6 + 0.2,
  delay: `${Math.random() * 4}s`,
}));

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

        #about {
          font-family: 'Share Tech Mono', monospace;
        }

        .about-title {
          font-family: 'Share Tech Mono', monospace;
          letter-spacing: 0.15em;
        }

        .about-body {
          font-family: 'Share Tech Mono', monospace;
          line-height: 1.85;
        }

        .star-dot {
          animation: twinkle var(--delay, 2s) ease-in-out infinite alternate;
        }

        @keyframes twinkle {
          0%   { opacity: 0.15; transform: scale(0.8); }
          100% { opacity: 0.85; transform: scale(1.2); }
        }

        .avatar-ring {
          animation: pulse-ring 3s ease-in-out infinite;
        }

        @keyframes pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0px rgba(139, 92, 246, 0.4), 0 0 30px rgba(139, 92, 246, 0.2); }
          50%       { box-shadow: 0 0 0 8px rgba(139, 92, 246, 0.15), 0 0 50px rgba(139, 92, 246, 0.35); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .reveal.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal:nth-child(1) { transition-delay: 0.05s; }
        .reveal:nth-child(2) { transition-delay: 0.15s; }
        .reveal:nth-child(3) { transition-delay: 0.25s; }
        .reveal:nth-child(4) { transition-delay: 0.35s; }
        .reveal:nth-child(5) { transition-delay: 0.45s; }
        .reveal:nth-child(6) { transition-delay: 0.55s; }

        .highlight-tech {
          color: #a855f7;
          font-style: italic;
          font-weight: 600;
          transition: color 0.2s;
        }

        .highlight-tech:hover {
          color: #d8b4fe;
          text-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
        }

        .highlight-node {
          color: #c084fc;
          font-weight: 600;
          transition: color 0.2s;
        }

        .highlight-node:hover {
          color: #e9d5ff;
          text-shadow: 0 0 10px rgba(192, 132, 252, 0.5);
        }

        .title-accent {
          color: #a855f7;
          font-style: italic;
        }

        .title-plain {
          color: #e2e8f0;
        }

        .scan-line {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(139, 92, 246, 0.015) 2px,
            rgba(139, 92, 246, 0.015) 4px
          );
          pointer-events: none;
          border-radius: inherit;
        }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        className="relative min-h-[420px] w-full overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d0d1a 0%, #111128 60%, #0a0a18 100%)" }}
      >
        {/* Starfield */}
        <div className="absolute inset-0 pointer-events-none">
          {stars.map((star) => (
            <span
              key={star.id}
              className="star-dot absolute rounded-full bg-white"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
                "--delay": star.delay,
              }}
            />
          ))}
        </div>

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Scanlines */}
        <div className="scan-line absolute inset-0" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-8 py-16 flex flex-col md:flex-row items-start gap-12">
          {/* Left: Text */}
          <div className="flex-1 space-y-5">
            {/* Title */}
            <h2 className="about-title reveal text-3xl md:text-4xl font-bold mb-8 tracking-widest uppercase">
              <span className="title-plain">LET ME </span>
              <span className="title-accent">INTRODUCE</span>
              <span className="title-plain"> MYSELF</span>
            </h2>

            {/* Para 1 */}
            <p className="about-body reveal text-sm md:text-base text-slate-300">
              I'm a Software Engineer who loves transforming ideas into reliable,
              scalable products. Over time, I've explored several technologies and found
              my passion in building high-performance systems and intuitive user
              experiences.
            </p>

            {/* Para 2 */}
            <p className="about-body reveal text-sm md:text-base text-slate-300">
              I'm proficient in{" "}
              <span className="highlight-tech">JavaScript, C++, Rust, Node.js, and Java</span>
              {" "}— and I enjoy working across both backend and frontend stacks.
            </p>

            {/* Para 3 */}
            <p className="about-body reveal text-sm md:text-base text-slate-300">
              My key areas of interest include developing{" "}
              <span className="highlight-tech">Web Applications, Blockchain Solutions,</span>
              {" "}and exploring new ways to bridge on-chain and off-chain systems.
            </p>

            {/* Para 4 */}
            <p className="about-body reveal text-sm md:text-base text-slate-300">
              Whenever possible, I love building projects with{" "}
              <span className="highlight-node">Node.js</span> and modern frameworks like{" "}
              <span className="highlight-tech">React.js and Next.js.</span>
            </p>
          </div>

          {/* Right: Avatar */}
          <div className="reveal flex-shrink-0 flex items-center justify-center md:justify-end w-full md:w-auto mt-4 md:mt-12">
            <div
              className="avatar-ring rounded-full p-1.5"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #4c1d95)",
              }}
            >
              <div
                className="rounded-full overflow-hidden"
                style={{ width: 180, height: 180, background: "#6d28d9" }}
              >
                {/* Placeholder avatar — replace src with your actual image */}
                <img
                  src={HH}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.innerHTML = `
                      <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#6d28d9;color:#e9d5ff;font-size:60px;">
                        👨‍💻
                      </div>`;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}