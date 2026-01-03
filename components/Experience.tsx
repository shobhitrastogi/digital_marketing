import React from "react";

import Image from "next/image";

const Experience = () => {
  return (
    <div className="bg-white dark:bg-black transition-colors duration-300">
      <section className="container mx-auto px-5 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
         {/* Image Section */}
<div className="w-full flex justify-center">
    <Image
      src="/dm.webp" // path to your image
      alt="Experience"
      width={800} // actual image width
      height={420} // actual image height
      className="w-[85%] max-h-[420px] object-cover rounded-xl shadow-lg"
      priority // use this if above-the-fold
      sizes="(max-width: 768px) 100vw, 800px"
    />
</div>


          {/* Content Section */}
          <div className="flex flex-col justify-center text-center md:text-left">
            <h1 className="sm:text-4xl text-3xl font-semibold mb-6 text-black dark:text-white transition-colors duration-300">
             About Our Company
            </h1>
          <h2 className="text-2xl font-medium mb-4 text-gray-800 dark:text-gray-200 transition-colors duration-300">
            Unlock the potential of your business with Nubevest!
          </h2>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300 transition-colors duration-300">
           
  Gemini Education is dedicated to empowering international students in Australia through reliable guidance, transparent support, and trusted educational services. Our digital marketing application is designed to extend this mission by helping students easily discover courses, explore institutions, and access expert counselling with clarity and confidence. We combine modern technology with genuine care to simplify the student journey—from choosing the right path to achieving long-term academic and career success.


            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Experience;
