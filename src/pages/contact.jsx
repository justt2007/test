import React from "react";

export default function Contact() {
  return (
    <div className="bg-gray-100 min-h-screen px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Contact Me
      </h1>

      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <p className="text-lg text-gray-700 mb-6 text-center">
          Feel free to reach out to me via phone or email.
        </p>

        {/* Phone Link */}
        <div className="mb-6 text-center">
          <a
            href="tel:+252771747683"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition duration-300"
          >
            📞 Call Me: +252 77 1747683
          </a>
        </div>

        {/* Email Link */}
        <div className="text-center">
          <a
            href="zro40699@email.com"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition duration-300"
          >
            ✉️ Email Me
          </a>
        </div>
      </div>
    </div>
  );
}
