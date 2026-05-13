import { Link } from "react-router-dom";
import { VIDEO_SRC } from "./VideoBackground";

const HeroSection = () => {
  const token = localStorage.getItem("token");

  return (
    <section className="relative min-h-screen overflow-hidden bg-primary">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 px-6 lg:px-12 pt-40 md:pt-48 mx-auto max-w-7xl">
        <h1 className="font-rubik font-bold uppercase leading-hero tracking-hero text-5xl md:text-7xl lg:text-[95px]">
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-blue-400">
            DIGITAL QUEUE
          </span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-blue-500">
            SMART WAITING
          </span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-400 to-blue-600">
            START NOW
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-white/70 text-base md:text-lg">
          Generate tokens, track your position in real-time, and avoid long
          waiting lines with our smart queue system.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/login">
            <button className="relative w-[184px] h-[65px] group transition-transform duration-300 hover:scale-105 active:scale-95">
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 184 65"
                fill="none"
              >
                <rect width="184" height="65" rx="12" fill="white" />
              </svg>
              <span className="relative z-10 flex items-center justify-center w-full h-full font-rubik font-bold uppercase text-[18px] text-slate-900">
                GET TOKEN
              </span>
            </button>
          </Link>

          <Link to={token ? "/track" : "/login"}>
            <button className="h-[65px] px-8 border-2 border-white/30 rounded-xl font-rubik font-bold uppercase text-[16px] text-white bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:scale-105 active:scale-95">
              TRACK QUEUE
            </button>
          </Link>

          <Link to="/login">
            <button className="h-[65px] px-4 font-rubik font-medium uppercase text-[14px] text-white/60 underline underline-offset-4 transition-all duration-300 hover:text-white">
              ADMIN LOGIN
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;