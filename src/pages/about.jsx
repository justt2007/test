import React from "react";

const About = () => {
  return (
    <div className="bg-gray-100 py-10 px-4">
      
      
      <section className="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-2xl p-8 mb-8">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold text-sky-400 mb-4">About Me</h1>
          <p className="text-lg leading-relaxed">
            Salaan! Magacaygu waa Faaizo, waxaan ahay web developer xiiseeya React,
            animations, iyo design casri ah. Waxaan jecelahay inaan abuuro
            websites qurux badan oo fudud in la isticmaalo.
          </p>
        </div>
        <img className="h-[300px] w-[500px]" src="https://i.pinimg.com/736x/fb/bc/55/fbbc550b1d6e7853cc3341fada33722e.jpg"alt="Me Coding"/>
      </section>

      
      <section className="flex flex-col md:flex-row-reverse items-center bg-white shadow-lg rounded-2xl p-8 mb-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-sky-400 mb-4">My Skills</h2>
          <p className="text-lg leading-relaxed">
            Waxaan aqoon u leeyahay HTML, CSS, JavaScript, iyo React. Waxaan ku shaqeeyaa
            animations (AOS, GSAP), responsive design, iyo UX/UI effects casri ah.
          </p>
        </div>
        <img className="md:w-1/2 rounded-lg mt-6 md:mt-0" src="https://i.pinimg.com/1200x/37/b5/2c/37b52c09e21a52f696c385c0f5830a7b.jpg" alt="Skills"/>
      </section>

    
      <section className="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-2xl p-8 mb-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-sky-400 mb-4">Projects</h2>
          <p className="text-lg leading-relaxed">
            Waxaan dhisay websites kala duwan sida Car Rental, Mood Tracker, iyo Hospital
            Management websites. Waxaan isku dayaa in project walba uu yeesho design gaar
            ah iyo user experience fiican.
          </p>
        </div>
        <img className="md:w-1/2 rounded-lg mt-6 md:mt-0" src="https://i.pinimg.com/736x/e5/07/a6/e507a6976227212ae105e91b75b7125d.jpg" alt="Projects"/>
      </section>

      
      <section className="flex flex-col md:flex-row-reverse items-center bg-white shadow-lg rounded-2xl p-8 mb-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-sky-400 mb-4">My Goals</h2>
          <p className="text-lg leading-relaxed">
            Ujeedkeygu waa inaan noqdo full-stack developer oo awood u leh inuu dhiso
            websites iyo applications tayo sare leh, isla markaana aan ka shaqeeyo
            innovations cusub.
          </p>
        </div>
        <img className="md:w-1/2 rounded-lg mt-6 md:mt-0" src="https://i.pinimg.com/736x/e5/07/a6/e507a6976227212ae105e91b75b7125d.jpg" alt="Goals"/>
      </section>

     
      <section className="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-2xl p-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-sky-400 mb-4">Hobbies</h2>
          <ul className="list-disc list-inside text-lg leading-relaxed">
            <li>Barashada technology cusub</li>
            <li>Design & animations</li>
            <li>Photography</li>
            <li>Traveling</li>
          </ul>
        </div>
        <img className="md:w-1/2 rounded-lg mt-6 md:mt-0" src="https://i.pinimg.com/736x/e5/07/a6/e507a6976227212ae105e91b75b7125d.jpg" alt="Hobbies"/>
      </section>

    </div>
  );
};

export default About;
