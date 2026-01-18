'use client';

import { motion } from "motion/react";
import Image from "next/image";

const features = [
  { id: 1, title: "Chat Interface", description: "Intuitive and clean chat experience.", image: "/carousel_images/1.png" },
  { id: 2, title: "Model Management", description: "Easy way to manage your local LLMs.", image: "/carousel_images/2.png" },
  { id: 3, title: "Local Processing", description: "Run everything locally on your machine.", image: "/carousel_images/3.png" },
  { id: 4, title: "Fast Inference", description: "Optimized for performance and speed.", image: "/carousel_images/4.png" },
  { id: 5, title: "Secure & Private", description: "Your data never leaves your device.", image: "/carousel_images/5.png" },
  { id: 6, title: "Cross Platform", description: "Available on macOS and Windows.", image: "/carousel_images/6.png" },
];

export default function FeaturesCarousel() {

  return (
    <section className="w-full py-24 flex flex-col items-center justify-center gap-10 overflow-hidden relative z-10">
      <div className="text-center space-y-4 px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-800 dark:text-neutral-100">
          Explore Features
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          Discover what makes Aurelius the perfect companion for your local LLM workflow.
        </p>
      </div>


        <div 
          className="flex w-screen h-125 space-x-6 pb-8 px-5 overflow-x-scroll snap-x"
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.id} 
              className="min-w-[80vw] md:min-w-150 h-100 shrink-0 rounded-3xl overflow-hidden relative shadow-lg group snap-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {feature.title}
                </h3>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
            <motion.div 
              
              className="min-w-[80vw] md:min-w-150 h-100 shrink-0 flex justify-center items-center overflow-hidden relative shadow-lg group snap-center"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              
                <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  More features coming soon
                </h3>
            
            </motion.div>
        </div>
    </section>
  );
}
