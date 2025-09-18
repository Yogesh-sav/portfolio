import React from 'react'

const Hero = () => {

  return (
    <section className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto py-16 px-6 border-b">
      {/* Left Content */}
      <div className="md:w-2/3">
        <p className="uppercase text-gray-500 text-sm tracking-wide mb-4">
          I am currently an undergraduate student passionate about{" "}
          <span className="font-semibold text-gray-700 underline decoration-dotted">
            Computer Science
          </span>
          , with hands-on experience in projects like{" "}
          <span className="font-semibold text-gray-700 underline decoration-dotted">
            Hospital Management System
          </span>
          ,{" "}
          <span className="font-semibold text-gray-700 underline decoration-dotted">
            Smart Home Security
          </span>{" "}
          and{" "}
          <span className="font-semibold text-gray-700 underline decoration-dotted">
            Food Waste Management
          </span>
          , built together with my team members.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          I enjoy building systems that solve real-world problems and make
          technology more accessible and useful. My interests include{" "}
          web development, software engineering, and exploring innovative ways
          to use technology for social good.
        </p>

        <p className="text-gray-700 leading-relaxed">
          Beyond academics, my goal is to grow as a developer, collaborate on
          impactful projects, and empower communities through technology and
          education.
        </p>
      </div>

      
    </section>
  );
}




export default Hero
