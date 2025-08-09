'use client';

import { useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';

export default function Home() {
  useEffect(() => {
    // Basic animations
    anime({
      targets: '.basic-square',
      translateX: 250,
      duration: 2000,
      loop: true,
      direction: 'alternate',
      easing: 'easeInOutQuad'
    });

    // SVG Path Animation (Line Drawing)
    anime({
      targets: '.drawing-path',
      strokeDashoffset: [anime.setDashoffset, 0],
      easing: 'easeInOutSine',
      duration: 1500,
      delay: 500,
      loop: true,
      direction: 'alternate'
    });

    // SVG Morphing
    anime({
      targets: '.morph-path',
      d: [
        { value: 'M12,12 L12,52 L52,52 L52,12 L12,12' },
        { value: 'M12,32 L32,12 L52,32 L32,52 L12,32' }
      ],
      easing: 'easeInOutQuad',
      duration: 2000,
      loop: true,
      direction: 'alternate'
    });

    // Motion Path
    const motionPath = anime.path('.motion-path');
    anime({
      targets: '.car',
      translateX: motionPath('x'),
      translateY: motionPath('y'),
      rotate: motionPath('angle'),
      easing: 'linear',
      duration: 4000,
      loop: true
    });

    // Stagger Animation
    anime({
      targets: '.stagger-item',
      translateY: -30,
      opacity: [0, 1],
      delay: anime.stagger(100),
      duration: 800,
      easing: 'easeOutExpo',
      loop: true,
      direction: 'alternate'
    });

    // Text Animation
    anime({
      targets: '.text-char',
      opacity: [0, 1],
      translateY: [50, 0],
      delay: anime.stagger(50),
      duration: 600,
      easing: 'easeOutExpo',
      loop: true,
      direction: 'alternate'
    });

    // Property Animation
    anime({
      targets: '.property-demo',
      backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
      scale: [1, 1.2, 1],
      borderRadius: ['0%', '50%', '0%'],
      duration: 3000,
      easing: 'easeInOutQuad',
      loop: true
    });

    // Timeline Animation
    const timeline = anime.timeline({
      easing: 'easeOutExpo',
      duration: 750,
      loop: true
    });

    timeline
      .add({
        targets: '.timeline-item-1',
        translateX: 250,
      })
      .add({
        targets: '.timeline-item-2',
        translateX: 250,
      }, '-=500')
      .add({
        targets: '.timeline-item-3',
        translateX: 250,
      }, '-=500');

    // Circuit Animation (your examples)
    const circuit = anime.path('.circuit');
    anime({
      targets: '.circuit-car',
      translateX: circuit('x'),
      translateY: circuit('y'),
      rotate: circuit('angle'),
      easing: 'linear',
      duration: 6000,
      loop: true
    });

    anime({
      targets: '.circuit',
      strokeDashoffset: [anime.setDashoffset, 0],
      easing: 'easeInOutSine',
      duration: 2000,
      delay: 1000
    });

    // Scroll-triggered path drawing - Initialize paths first
    const initScrollPaths = () => {
      const paths = document.querySelectorAll('.scroll-path');
      paths.forEach((path) => {
        const pathElement = path as SVGPathElement;
        const pathLength = pathElement.getTotalLength();
        pathElement.style.strokeDasharray = `${pathLength}`;
        pathElement.style.strokeDashoffset = `${pathLength}`;
      });
    };

    // Wait for DOM to be ready
    setTimeout(initScrollPaths, 100);

    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const paths = document.querySelectorAll('.scroll-path');
      
      paths.forEach((path) => {
        const pathElement = path as SVGPathElement;
        const pathLength = pathElement.getTotalLength();
        const drawLength = pathLength * Math.min(scrollPercent * 2, 1); // Draw faster
        const offset = pathLength - drawLength;
        pathElement.style.strokeDashoffset = offset.toString();
      });
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger initial scroll to show some paths
    handleScroll();

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-black mb-4">
          Anime.js Playground
        </h1>
        <div className="flex justify-center space-x-4">
          <a 
            href="/timeline" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
          >
            🚀 View Radial Timeline
          </a>
          <a
            href="/" 
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
          >
            🎨 Animation Demos
          </a>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Basic Animation */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Basic Animation</h2>
          <div className="basic-square w-12 h-12 bg-blue-500 rounded"></div>
        </div>

        {/* SVG Line Drawing */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">SVG Line Drawing</h2>
          <svg width="200" height="100" viewBox="0 0 200 100">
            <path 
              className="drawing-path"
              d="M10,50 Q50,10 100,50 T190,50" 
              stroke="#FF6B6B" 
              strokeWidth="3" 
              fill="none"
            />
          </svg>
        </div>

        {/* SVG Morphing */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">SVG Morphing</h2>
          <svg width="80" height="80" viewBox="0 0 64 64">
            <path 
              className="morph-path"
              d="M12,12 L12,52 L52,52 L52,12 L12,12"
              fill="#4ECDC4"
            />
          </svg>
        </div>

        {/* Motion Path */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Motion Path</h2>
          <svg width="200" height="120" viewBox="0 0 200 120">
            <path 
              className="motion-path"
              d="M20,60 Q100,20 180,60 Q100,100 20,60"
              stroke="#ddd" 
              strokeWidth="2" 
              fill="none"
            />
            <circle className="car" r="6" fill="#FF6B6B" />
          </svg>
        </div>

        {/* Stagger Animation */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Stagger Animation</h2>
          <div className="flex space-x-2">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i}
                className="stagger-item w-4 h-8 bg-gradient-to-t from-purple-400 to-purple-600"
              />
            ))}
          </div>
        </div>

        {/* Text Animation */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Text Animation</h2>
          <div className="text-2xl font-bold text-gray-800">
            {'ANIME.JS'.split('').map((char, i) => (
              <span key={i} className="text-char inline-block text-black">
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Property Animation */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Property Animation</h2>
          <div className="property-demo w-16 h-16 bg-red-400"></div>
        </div>

        {/* Timeline Animation */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-black">Timeline Animation</h2>
          <div className="space-y-2">
            <div className="timeline-item-1 w-8 h-8 bg-green-400 rounded"></div>
            <div className="timeline-item-2 w-8 h-8 bg-yellow-400 rounded"></div>
            <div className="timeline-item-3 w-8 h-8 bg-red-400 rounded"></div>
          </div>
        </div>

        {/* Scroll-Triggered Globe Drawing */}
        <div className="bg-black p-8 rounded-lg shadow-lg col-span-full relative overflow-hidden">
          <h2 className="text-xl font-semibold mb-4 text-white text-center">Scroll-Triggered Globe Animation</h2>
          <div className="text-center mb-6">
            <p className="text-gray-300 text-sm">Scroll down to see the globe draw progressively!</p>
          </div>
          
          <div className="flex justify-center">
            <svg width="600" height="600" viewBox="0 0 600 600" className="mx-auto">
              {/* Outer glowing ring */}
              <circle 
                className="scroll-path glow-ring"
                cx="300" 
                cy="300" 
                r="280"
                stroke="url(#rainbowGradient)" 
                strokeWidth="8" 
                fill="none"
                opacity="0.8"
              />
              
              {/* Middle ring with segments */}
              <circle 
                className="scroll-path"
                cx="300" 
                cy="300" 
                r="240"
                stroke="#00ff88" 
                strokeWidth="3" 
                fill="none"
                strokeDasharray="10 5"
                opacity="0.9"
              />
              
              {/* Inner ring */}
              <circle 
                className="scroll-path"
                cx="300" 
                cy="300" 
                r="200"
                stroke="#333" 
                strokeWidth="2" 
                fill="none"
                opacity="0.7"
              />
              
              {/* Globe wireframe - Longitude lines */}
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(0 300 300)"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(30 300 300)"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(60 300 300)"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(90 300 300)"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(120 300 300)"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="150"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
                transform="rotate(150 300 300)"
              />
              
              {/* Latitude lines */}
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="120" 
                ry="30"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="140" 
                ry="60"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="150" 
                ry="90"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
              />
              <ellipse 
                className="scroll-path globe-line"
                cx="300" 
                cy="300" 
                rx="140" 
                ry="120"
                stroke="#00ff88" 
                strokeWidth="2" 
                fill="none"
              />
              
              {/* Equator line */}
              <line 
                className="scroll-path globe-line"
                x1="150" 
                y1="300" 
                x2="450" 
                y2="300"
                stroke="#ffff00" 
                strokeWidth="3" 
              />
              
              {/* Data flow paths */}
              <path 
                className="scroll-path data-flow"
                d="M200,250 Q300,200 400,250 Q350,300 300,300 Q250,300 200,250"
                stroke="#ff4444" 
                strokeWidth="2" 
                fill="none"
              />
              <path 
                className="scroll-path data-flow"
                d="M250,200 Q300,150 350,200 Q400,250 350,300 Q300,350 250,300 Q200,250 250,200"
                stroke="#44ff44" 
                strokeWidth="2" 
                fill="none"
              />
              <path 
                className="scroll-path data-flow"
                d="M180,300 Q220,280 260,300 Q300,320 340,300 Q380,280 420,300"
                stroke="#4444ff" 
                strokeWidth="2" 
                fill="none"
              />
              
              {/* Orbital rings */}
              <circle 
                className="scroll-path orbital"
                cx="300" 
                cy="300" 
                r="180"
                stroke="#ff6b35" 
                strokeWidth="2" 
                fill="none"
                strokeDasharray="15 10"
                opacity="0.6"
              />
              <circle 
                className="scroll-path orbital"
                cx="300" 
                cy="300" 
                r="220"
                stroke="#35ff6b" 
                strokeWidth="2" 
                fill="none"
                strokeDasharray="20 15"
                opacity="0.5"
              />
              
              {/* Central core */}
              <circle 
                className="scroll-path core"
                cx="300" 
                cy="300" 
                r="20"
                stroke="#ffffff" 
                strokeWidth="3" 
                fill="#333"
              />
              
              {/* Gradients */}
              <defs>
                <radialGradient id="rainbowGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff0000"/>
                  <stop offset="16.66%" stopColor="#ff8800"/>
                  <stop offset="33.33%" stopColor="#ffff00"/>
                  <stop offset="50%" stopColor="#00ff00"/>
                  <stop offset="66.66%" stopColor="#0088ff"/>
                  <stop offset="83.33%" stopColor="#8800ff"/>
                  <stop offset="100%" stopColor="#ff0088"/>
                </radialGradient>
              </defs>
            </svg>
          </div>
          
          <div className="text-center mt-6">
            <code className="text-xs bg-gray-800 text-green-400 px-4 py-2 rounded font-mono">
              {"animate(createDrawable('.globe-wireframe'), { draw: ['0 0', '0 1', '1 1'], delay: stagger(40), ease: 'inOut(3)', autoplay: onScroll({ sync: true }) });"}
            </code>
          </div>
        </div>

        {/* Complex SVG Animation (Your Examples) */}
        <div className="bg-white p-6 rounded-lg shadow-lg col-span-full">
          <h2 className="text-xl font-semibold mb-4 text-black">Complex SVG Circuit Animation (Your Examples)</h2>
          <svg width="600" height="300" viewBox="0 0 600 300" className="mx-auto">
            {/* Circuit path */}
            <path 
              className="circuit"
              d="M50,150 L150,150 Q200,150 200,100 L200,50 Q200,25 225,25 L375,25 Q400,25 400,50 L400,250 Q400,275 375,275 L75,275 Q50,275 50,250 L50,200 Q50,150 50,150"
              stroke="#3B82F6" 
              strokeWidth="4" 
              fill="none"
              strokeDasharray="2000"
              strokeDashoffset="2000"
            />
            
            {/* Car/dot following the path */}
            <circle className="circuit-car" r="10" fill="#EF4444">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="0;360"
                dur="0.5s"
                repeatCount="indefinite"
              />
            </circle>
            
            {/* Circuit nodes */}
            <circle cx="50" cy="150" r="8" fill="#10B981" />
            <circle cx="200" cy="50" r="8" fill="#10B981" />
            <circle cx="400" cy="50" r="8" fill="#10B981" />
            <circle cx="400" cy="250" r="8" fill="#10B981" />
            <circle cx="50" cy="250" r="8" fill="#10B981" />
            
            {/* Labels */}
            <text x="300" y="20" textAnchor="middle" className="text-sm font-mono fill-gray-600">
              {"animate('.car', { ...createMotionPath('.circuit') });"}
            </text>
            <text x="300" y="320" textAnchor="middle" className="text-sm font-mono fill-gray-600">
              {"animate(createDrawable('.circuit'), { draw: '0 1' });"}
            </text>
          </svg>
        </div>

        {/* SVG Morph Demo (Your Examples) */}
        <div className="bg-white p-6 rounded-lg shadow-lg col-span-full">
          <h2 className="text-xl font-semibold mb-4 text-black">SVG Morphing Demo (Your Examples)</h2>
          <div className="flex justify-center space-x-8">
            <div className="text-center">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <path 
                  className="circuit-a"
                  d="M25,25 L75,25 L75,75 L25,75 Z"
                  stroke="#FF6B6B" 
                  strokeWidth="3" 
                  fill="rgba(255,107,107,0.2)"
                />
              </svg>
              <p className="text-sm mt-2 font-mono text-black">.circuit-a</p>
            </div>
            
            <div className="flex items-center text-2xl text-gray-400">→</div>
            
            <div className="text-center">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <path 
                  className="circuit-b"
                  d="M50,15 L85,50 L50,85 L15,50 Z"
                  stroke="#4ECDC4" 
                  strokeWidth="3" 
                  fill="rgba(78,205,196,0.2)"
                />
              </svg>
              <p className="text-sm mt-2 font-mono text-black">.circuit-b</p>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <code className="text-sm bg-gray-100 px-3 py-1 rounded">
              {"animate('.circuit-a', { d: morphTo('.circuit-b') });"}
            </code>
          </div>
        </div>

      </div>
    </div>
  );
}