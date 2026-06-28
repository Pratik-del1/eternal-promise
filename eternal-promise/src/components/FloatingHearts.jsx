export default function FloatingHearts() {
    const hearts = Array.from({ length: 20 });
  
    return (
      <div className="floating-hearts">
        {hearts.map((_, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              fontSize: `${16 + Math.random() * 20}px`,
            }}
          >
            ❤️
          </span>
        ))}
      </div>
    );
  }