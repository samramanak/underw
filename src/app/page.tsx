"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function UnderwaterLife() {
  // Bubble animation state
  const [bubbles, setBubbles] = useState<
    { id: number; left: string; size: number; duration: number }[]
  >([]);

  useEffect(() => {
    const newBubbles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 30 + 10,
      duration: Math.random() * 5 + 5,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden text-white bg-gradient-to-b from-blue-600 via-sky-700 to-cyan-900">
      {/* Floating bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {bubbles.map((b) => (
          <span
            key={b.id}
            className="absolute bottom-0 bg-white/40 rounded-full animate-bubble"
            style={{
              left: b.left,
              width: b.size,
              height: b.size,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <header className="bg-sky-900/50 backdrop-blur-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-cyan-300 italic">
            🌊 Underwater Life
          </h1>
          <ul className="flex gap-6 text-lg italic">
            <li><a href="#home" className="hover:text-cyan-300">Home</a></li>
            <li><a href="#about" className="hover:text-cyan-300">About</a></li>
            <li><a href="#contact" className="hover:text-cyan-300">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Home */}
      <section id="home" className="relative flex flex-col items-center justify-center h-[85vh] text-center px-6">
        <Image
          src="/ocean.jpg"
          alt="Ocean"
          layout="fill"
          objectFit="cover"
          className="z-[-1] opacity-40"
        />
        <h2 className="text-6xl font-extrabold text-cyan-200 drop-shadow-lg">
          Discover the Depths
        </h2>
        <p className="mt-4 text-xl text-blue-100 italic max-w-2xl">
          Explore the colorful coral reefs, mysterious creatures, and endless wonders beneath the waves.
        </p>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold text-cyan-300 mb-8">About the Ocean</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <Image src="/coral.jpg" alt="Coral Reef" width={400} height={300} className="rounded-2xl shadow-lg" />
          <p className="text-lg text-blue-100 max-w-lg italic">
            The ocean covers more than 70% of our planet and is home to millions of fascinating species.  
            From tiny plankton to giant whales, every creature plays a role in this beautiful ecosystem.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold text-cyan-300 mb-8">Get in Touch</h2>
        <p className="text-lg text-blue-100 mb-10 italic max-w-xl mx-auto">
          Have a question about marine life? Let’s dive into the conversation together!
        </p>
        <div className="max-w-lg mx-auto bg-sky-800/30 p-8 rounded-2xl shadow-xl space-y-4 backdrop-blur-sm">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md bg-sky-900/50 text-white" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md bg-sky-900/50 text-white" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md bg-sky-900/50 text-white"></textarea>
          <button className="bg-cyan-400 text-sky-900 font-semibold w-full py-3 rounded-full hover:bg-cyan-300 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sky-950 py-5 text-center text-cyan-300">
        <p>© 2025 Underwater Life. Dive Deep into the Beauty of the Ocean 🌊</p>
      </footer>

      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes bubble {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh) scale(1.2);
            opacity: 0;
          }
        }
        .animate-bubble {
          animation: bubble linear infinite;
        }
      `}</style>
    </main>
  );
}
