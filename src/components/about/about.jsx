import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://thumbs.dreamstime.com/b/coder-programmer-education-information-technology-concept-puzzled-person-learning-code-flat-modern-illustration-isolated-white-312084250.jpg"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          Hi! I am Mehul Gupta😊
                      </h2>
                      <p className="mt-6 text-gray-600">
                          Late-night coder 💻 | Gym enthusiast 💪</p>

                           <p className="mt-6 text-gray-600">
                         I’m a BTech CSE student from IP University who loves building clean and interactive web apps using React, JavaScript, and Tailwind CSS. From small projects like password generators to real-world tools like currency converters, I’m constantly improving my skills.
                    

                          <p className="mt-6 text-gray-600"></p>
                          Currently on a mission to become a full-stack developer, land a summer internship, and step into freelancing next year 🚀
                      </p>
                    
                  </div>
              </div>
          </div>
      </div>
  );
}