import React from "react";

export default function EventsList() {
  return (
    <div className="bg-gray-100 min-h-screen px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        All Events 
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <img src="https://i.pinimg.com/736x/ac/66/c5/ac66c5685eadf6bc26a852ea5182f6d5.jpg" alt="Event 1" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/1200x/31/bb/80/31bb807e64bbee48b31b0fed53dcd449.jpg  " alt="Event 2" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/07/bf/e3/07bfe377d2d5f32b485ac55dfcae8b9a.jpg" alt="Event 3" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/37/64/6b/37646b5cf6932181419c523bde29d569.jpg" alt="Event 4" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/38/b3/b4/38b3b4c0f5028f91dbaaf0c054fae153.jpg" alt="Event 5" className="rounded-xl shadow-md" />
        <img src="https://i.pinimg.com/736x/73/3b/0e/733b0e4b1e67f4cfb7240927f92b752e.jpg" alt="Event 6" className="rounded-xl shadow-md" />
      </div>
    </div>
  );
}
