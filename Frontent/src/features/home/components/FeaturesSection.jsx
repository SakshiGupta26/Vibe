import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  WandSparkles,
  Image as ImageIcon,
  Zap,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Sparkles,
    title: "Create Anything",
    description:
      "Bring your imagination to life with powerful AI generation. Simply describe your idea and watch it transform into a stunning creation.",
    image: "/images/features/feature1.webp",
  },
  {
    number: "02",
    icon: WandSparkles,
    title: "Turn Ideas Into Reality",
    description:
      "Our AI understands your prompts and transforms simple words into detailed, creative and visually impressive results.",
    image: "/images/features/feature2.webp",
  },
  {
    number: "03",
    icon: ImageIcon,
    title: "Explore Your Style",
    description:
      "Experiment with different visual styles, compositions and creative directions to discover something completely unique.",
    image: "/images/features/feature3.png",
  },
  {
    number: "04",
    icon: Zap,
    title: "Create In Seconds",
    description:
      "No complicated tools or workflows. Generate beautiful results quickly and spend more time exploring your creativity.",
    image: "/images/features/feature4.png",
  },
];

const FeatureCard = ({ feature, index }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.92 + index * 0.015, 1]
  );

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? 2 : -2, 0]
  );

  const imageLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        y,
        rotate,
        top: `${index * 28}px`,
      }}
      className="sticky mb-8 origin-center"
    >

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-5xl
          rounded-4xl
          bg-linear-to-r
          from-purple-500
          via-fuchsia-400
          to-blue-500
          p-0.5
          shadow-[0_0_25px_rgba(168,85,247,0.25)]
        "
      >

        <div
          className="
            relative
            min-h-105
            w-full
            overflow-hidden
            rounded-[30px]
            bg-[#f5f5f5]
            p-5
            md:min-h-125
            md:p-8
          "
        >

          <div className="absolute right-6 top-6 z-10 text-sm font-medium text-black/30 md:right-10 md:top-10">
            {feature.number}
          </div>


          <div
            className={`grid h-full min-h-45 grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 ${
              imageLeft ? "" : "md:[&>*:first-child]:order-2"
            }`}
          >
            <div className="relative h-70 overflow-hidden rounded-3xl bg-black/5 md:h-100">
              <img
                src={feature.image}
                alt={feature.title}
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-105
                "
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-linear-to-t
                  from-black/20
                  via-transparent
                  to-transparent
                "
              />
            </div>

            <div className="flex flex-col justify-center px-2 py-5 md:px-4">

              <div
                className="
                  mb-8
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-black
                  text-white
                "
              >
                <feature.icon size={26} strokeWidth={1.7} />
              </div>

              <h3
                className="
                  max-w-xl
                  text-4xl
                  font-semibold
                  tracking-tight
                  text-black
                  md:text-5xl
                  lg:text-6xl
                "
              >
                {feature.title}
              </h3>

              <p
                className="
                  mt-6
                  max-w-xl
                  text-base
                  leading-7
                  text-black/60
                  md:text-lg
                  md:leading-8
                "
              >
                {feature.description}
              </p>

              <div className="mt-10 flex items-center gap-6">
                <span
                  className="
                    text-sm
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-black/40
                  "
                >
                  Feature
                </span>

                <div className="h-px w-20 bg-black/20 md:w-32" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="relative bg-black px-5 py-28 md:px-10 md:py-40">

      <div className="mx-auto mb-24 max-w-4xl text-center md:mb-32">
        <p
          className="
            mb-5
            text-sm
            font-medium
            uppercase
            tracking-[0.3em]
            text-white/40
          "
        >
          Features
        </p>

        <h2
          className="
            text-4xl
            font-semibold
            tracking-tight
            text-white
            md:text-7xl
          "
        >
          Everything you need
          <br />

          <span className="text-white/40">
            to create something amazing.
          </span>
        </h2>

        <p
          className="
            mx-auto
            mt-7
            max-w-xl
            text-base
            leading-7
            text-white/50
            md:text-lg
          "
        >
          Powerful AI tools designed to turn your ideas into beautiful
          creations without getting in your way.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.number}
            feature={feature}
            index={index}
          />
        ))}
      </div>

      <div className="h-[20vh]" />
    </section>
  );
};

export default FeaturesSection;