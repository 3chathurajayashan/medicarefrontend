import React, { useEffect, useRef, useState, useCallback } from 'react';
import md2 from '../../assets/md2.jpg'
import md3 from '../../assets/md3.jpg'
import md1 from '../../assets/mdd1.jpg'

const slides = [
  {
    id: 1,
    eyebrow: "Advanced Diagnostics",
    title: "Precision Care.",
    description: "Access the most advanced scanning and diagnostic tools in Sri Lanka.",
    image: md2,
    primaryBtn: "Learn more",
    ghostBtn: "Watch the film",
  },
  {
    id: 2,
    eyebrow: "Specialists on Demand",
    title: "Instant Booking.",
    description: "Skip the queue. Book your appointment with top consultants in seconds.",
    image:  md3,
    primaryBtn: "Find a Doctor",
    ghostBtn: "Watch the film",
  },
  {
    id: 3,
    eyebrow: "World-Class Surgery",
    title: "Healing Hands.",
    description: "Our surgical teams bring international expertise to every procedure, every time.",
    image:  md1,
    primaryBtn: "Meet our surgeons",
    ghostBtn: "Watch the film",
  },
];

const DELAY = 5200;
const SPEED = 1100;

export default function Hero3() {
  const [current, setCurrent] = useState(0);
  const [animStates, setAnimStates] = useState(
    slides.map((_, i) => (i === 0 ? 'in' : 'idle'))
  );
  const [bgOffsets, setBgOffsets] = useState(
    slides.map((_, i) => (i === 0 ? 0 : 5))
  );
  const [trackX, setTrackX] = useState(0);

  const transitioning = useRef(false);
  const autoTimer = useRef(null);
  const progRaf = useRef(null);
  const progStart = useRef(null);
  const progressRef = useRef(null);
  const touchStartX = useRef(0);
  const currentRef = useRef(0);

  const goTo = useCallback((idx, dir) => {
    if (transitioning.current || idx === currentRef.current) return;
    transitioning.current = true;

    const direction = dir !== undefined ? dir : (idx > currentRef.current ? 1 : -1);
    const prev = currentRef.current;

    // Exit current
    setAnimStates(s => s.map((v, i) => (i === prev ? 'out' : v)));

    // Move track
    setTrackX(idx * 100);

    // Parallax bg
    setBgOffsets(offsets =>
      offsets.map((_, i) => {
        if (i === idx) return 0;
        if (i === prev) return direction > 0 ? -8 : 8;
        return 5;
      })
    );

    currentRef.current = idx;
    setCurrent(idx);

    setTimeout(() => {
      setAnimStates(s => s.map((v, i) => (i === idx ? 'in' : i === prev ? 'idle' : v)));
      transitioning.current = false;
    }, SPEED * 0.55);

    setTimeout(() => {
      transitioning.current = false;
    }, SPEED + 80);

    // restart auto
    clearInterval(autoTimer.current);
    cancelAnimationFrame(progRaf.current);
    if (progressRef.current) progressRef.current.style.width = '0%';
    setTimeout(() => startProgress(), 30);
    autoTimer.current = setInterval(() => {
      const next = (currentRef.current + 1) % slides.length;
      goTo(next, 1);
    }, DELAY);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startProgress = useCallback(() => {
    progStart.current = performance.now();
    cancelAnimationFrame(progRaf.current);
    const tick = (now) => {
      const pct = Math.min(((now - progStart.current) / DELAY) * 100, 100);
      if (progressRef.current) progressRef.current.style.width = pct + '%';
      if (pct < 100) progRaf.current = requestAnimationFrame(tick);
    };
    progRaf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    startProgress();
    autoTimer.current = setInterval(() => {
      const next = (currentRef.current + 1) % slides.length;
      goTo(next, 1);
    }, DELAY);
    return () => {
      clearInterval(autoTimer.current);
      cancelAnimationFrame(progRaf.current);
    };
  }, [goTo, startProgress]);

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      const next = dx < 0
        ? (currentRef.current + 1) % slides.length
        : (currentRef.current - 1 + slides.length) % slides.length;
      goTo(next, dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      className="relative h-[85vh] w-full overflow-hidden bg-black"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Progress bar */}
      <div
        ref={progressRef}
        className="absolute top-0 left-0 h-[2px] z-30 bg-white/75"
        style={{ width: '0%' }}
      />

      {/* Track */}
      <div
        className="flex h-full w-full"
        style={{
          transform: `translateX(-${trackX}%)`,
          transition: `transform ${SPEED}ms cubic-bezier(0.77, 0, 0.175, 1)`,
          willChange: 'transform',
        }}
      >
        {slides.map((slide, i) => {
          const state = animStates[i];
          return (
            <div key={slide.id} className="relative min-w-full h-full overflow-hidden flex-shrink-0">

              {/* Background image with parallax */}
              <div
                className="absolute inset-0 w-[110%] h-full"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: `translateX(${bgOffsets[i]}%)`,
                  transition: `transform ${SPEED}ms cubic-bezier(0.77, 0, 0.175, 1)`,
                  willChange: 'transform',
                }}
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center text-center text-white px-6 pb-16">

                <AnimItem state={state} delay={0}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.55)',
                    display: 'block',
                    marginBottom: '10px',
                  }}>
                    {slide.eyebrow}
                  </span>
                </AnimItem>

                <AnimItem state={state} delay={0.07}>
                  <h2 style={{
                    fontSize: 'clamp(38px, 6vw, 56px)',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.04,
                    color: '#fff',
                    marginBottom: '14px',
                  }}>
                    {slide.title}
                  </h2>
                </AnimItem>

                <AnimItem state={state} delay={0.13}>
                  <p style={{
                    fontSize: 'clamp(15px, 2vw, 18px)',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: 'rgba(255,255,255,0.75)',
                    maxWidth: '560px',
                    marginBottom: '28px',
                  }}>
                    {slide.description}
                  </p>
                </AnimItem>

                <AnimItem state={state} delay={0.19}>
                  <div className="flex items-center gap-7">
                    <button style={{
                      background: '#fff',
                      color: '#000',
                      border: 'none',
                      borderRadius: '980px',
                      padding: '11px 24px',
                      fontSize: '15px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      letterSpacing: '-0.01em',
                      transition: 'background 0.2s, transform 0.15s',
                    }}
                    onMouseEnter={e => e.target.style.background = '#f0f0f0'}
                    onMouseLeave={e => e.target.style.background = '#fff'}
                    onMouseDown={e => e.target.style.transform = 'scale(0.96)'}
                    onMouseUp={e => e.target.style.transform = 'scale(1)'}
                    >
                      {slide.primaryBtn}
                    </button>

                    <button
                      style={{
                        background: 'transparent',
                        color: '#fff',
                        border: 'none',
                        fontSize: '15px',
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '7px',
                        opacity: 0.85,
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '0.85'}
                    >
                      {slide.ghostBtn}
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                        <circle cx="11" cy="11" r="10" stroke="rgba(255,255,255,0.5)" strokeWidth="1"/>
                        <polygon points="9,7 15,11 9,15" fill="white"/>
                      </svg>
                    </button>
                  </div>
                </AnimItem>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prev arrow */}
      <NavBtn side="left" onClick={() => {
        const prev = (currentRef.current - 1 + slides.length) % slides.length;
        goTo(prev, -1);
      }}>&#8249;</NavBtn>

      {/* Next arrow */}
      <NavBtn side="right" onClick={() => {
        const next = (currentRef.current + 1) % slides.length;
        goTo(next, 1);
      }}>&#8250;</NavBtn>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              background: '#fff',
              opacity: i === current ? 1 : 0.28,
              transform: i === current ? 'scale(1.35)' : 'scale(1)',
              transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)',
            }}
          />
        ))}
      </div>
    </section>
  );
}

// Staggered animation wrapper
function AnimItem({ children, state, delay }) {
  const style = {
    transition: state === 'in'
      ? `opacity 0.7s ease ${delay}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}s`
      : `opacity 0.4s ease ${delay * 0.6}s, transform 0.5s ease ${delay * 0.6}s`,
    opacity: state === 'in' ? 1 : 0,
    transform: state === 'in' ? 'translateY(0)' : state === 'out' ? 'translateY(-14px)' : 'translateY(22px)',
    willChange: 'opacity, transform',
  };
  return <div style={style}>{children}</div>;
}

// Nav arrow button
function NavBtn({ side, onClick, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        top: '50%',
        [side === 'left' ? 'left' : 'right']: '20px',
        transform: 'translateY(-50%)',
        zIndex: 20,
        background: hovered ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.14)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '0.5px solid rgba(255,255,255,0.22)',
        color: '#fff',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        cursor: 'pointer',
        fontSize: '22px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 1,
        transition: 'background 0.25s',
      }}
    >
      {children}
    </button>
  );
}