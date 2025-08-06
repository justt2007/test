import React from "react";

export default function ProjectsList() {
  return (
    <div className="bg-gray-100 min-h-screen px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        All Projects
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <img src="https://i.pinimg.com/1200x/fd/96/dd/fd96dd530f884b6c114e7bdc77b16c4b.jpg" alt="Project 1" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/e2/02/b7/e202b7dad81fe80b2be43542f5b6251a.jpg" alt="Project 2" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/44/a4/2b/44a42b2e3ebbc967ed86c0c7bb66ab00.jpg" alt="Project 3" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/1200x/d1/bd/2b/d1bd2b1a02077adc169453be024c7668.jpg" alt="Project 4" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/1200x/f3/0f/17/f30f17c64ccab84de23e708aaf60f2fd.jpg" alt="Project 5" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/1200x/48/9c/28/489c28c616e6ad615c3c9edcf6d75e7a.jpg" alt="Project 6" className="rounded-xl shadow-md" />
      </div>
    </div>
  );
}
