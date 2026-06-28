import { useMemo } from "react";

export default function FloatingParticles() {

  const particles = useMemo(() => {

    return Array.from({ length: 70 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 8 + 3,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 15,
      opacity: Math.random() * 0.6 + 0.2
    }));

  }, []);

  return (

    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">

      {particles.map((p)=>(
        <span
          key={p.id}
          className="particle"
          style={{
            left:`${p.left}%`,
            width:`${p.size}px`,
            height:`${p.size}px`,
            animationDuration:`${p.duration}s`,
            animationDelay:`${p.delay}s`,
            opacity:p.opacity
          }}
        />
      ))}

    </div>

  );

}