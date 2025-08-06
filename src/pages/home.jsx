  import React from "react";
  import { Link } from "react-router-dom";

  export default function Home() {
    return (
      <div className="bg-gray-100 min-h-screen">
        {/* About Me */}
        <section className="flex flex-col md:flex-row items-center justify-center px-6 py-12 bg-white shadow-md">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">About Me</h1>
            <p className="text-lg text-gray-600">
              Hi! I’m <span className="font-semibold">Faaizo</span>, a
              passionate web developer who loves creating modern and functional
              websites. Outside coding, I attend events, build projects, and
              capture great memories.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
            <img
              src="https://i.pinimg.com/736x/d7/46/91/d74691c7962aa0d88ac283b4a1d22b25.jpg"
              alt="My Profile"
              className="rounded-full w-64 h-64 object-cover shadow-lg border-4 border-blue-500"
            />
          </div>
        </section>

        {/* Events Preview */}
        <section className="px-6 py-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Events 
          </h2>
          <div className="flex justify-center mb-6">
            <img
              src="https://i.pinimg.com/736x/73/3b/0e/733b0e4b1e67f4cfb7240927f92b752e.jpg"
              alt="Event 1"
              className="rounded-xl shadow-md w-80 hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="text-center">
            <Link to="/events-list"  // <-- Halkan hubi inuu sidaan yahay (slash hore)
              className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition duration-300"> More →    </Link>

          </div>
        </section>

        {/* Projects Preview */}
        <section className="px-6 py-12 bg-gray-50">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            My Projects
          </h2>
          <div className="flex justify-center mb-6">
            <img
              src="https://i.pinimg.com/1200x/37/25/11/3725115ca23169cd055be5fd769c9562.jpg"
              alt="Project 1"
              className="rounded-xl shadow-md w-80 hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="text-center">
            <Link to="/projects-list" className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition duration-300">More →</Link>


          </div>
        </section>

      </div>

      
    );
  }
