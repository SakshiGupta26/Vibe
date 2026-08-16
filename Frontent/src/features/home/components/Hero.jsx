import React from "react";
import { Globe, Play } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative mx-4 overflow-hidden rounded-[30px] md:mx-10">
      {/* Background */}
      <img
        src="/images/hero.png"
        alt="Hero"
        className="h-150 w-full object-cover"
      />

      <div className="absolute inset-0 flex w-full flex-col items-center pt-16 text-center text-white">
        <div className="flex flex-col items-center gap-3 px-4">
          <h1 className="text-4xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Create AI{" "}
            <span className="text-[#eca519]">Music Video</span>
          </h1>

          <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            from Songs, Photos, and Prompts
          </h1>

          <p className="max-w-3xl text-sm font-semibold text-white/90 md:text-base">
            VibeMe AI helps you generate AI songs, animate photos, and make
            viral music videos in minutes.
          </p>
        </div>

        <div className="mt-10 w-full max-w-5xl px-4">
          <div
            className="
              h-40
              w-full
              overflow-hidden
              rounded-[30px]
              bg-white
              ring-8
              ring-white/20
              shadow-[0_8px_30px_rgba(255,255,255,0.12)]
            "
          >
            <textarea
              placeholder="Describe your music, any style, mood, or vibe"
              className="
                h-full
                w-full
                resize-none
                rounded-[30px]
                border-0
                bg-white
                px-5
                py-5
                text-sm
                text-black
                outline-none
                placeholder:text-gray-400
              "
            />
          </div>
        </div>

        <div
          className="
            mt-10
            grid
            w-full
            max-w-6xl
            grid-cols-2
            gap-8
            px-8
            pb-10
            md:grid-cols-4
            md:gap-4
          "
        >

          <div className="flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold md:text-5xl">
              4.8<span className="text-2xl">/5</span>
            </h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <Globe size={18} />
              <Play size={18} />
              <h2>App Ratings</h2>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold md:text-5xl">10M+</h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <Globe size={18} />
              <Play size={18} />
              <h2>Social Views</h2>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold md:text-5xl">300K+</h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <Globe size={18} />
              <Play size={18} />
              <h2>Follows</h2>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold md:text-5xl">100K+</h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <Globe size={18} />
              <Play size={18} />
              <h2>Creators</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;