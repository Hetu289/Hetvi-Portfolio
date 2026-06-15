import React from 'react'
import GirlCartoon from './GirlCartoon'

const skills = [
  { name: 'React.js', icon: 'https://cdn-icons-png.flaticon.com/512/1126/1126012.png', level: 85, color: 'bg-cyan-400' },
  { name: 'Tailwind CSS', icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968672.png', level: 88, color: 'bg-sky-400' },
  { name: 'JavaScript', icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968292.png', level: 82, color: 'bg-yellow-400' },
  { name: 'HTML & CSS', icon: 'https://cdn-icons-png.flaticon.com/512/1051/1051277.png', level: 92, color: 'bg-orange-400' },
  { name: 'Python', icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968350.png', level: 70, color: 'bg-blue-400' },
  { name: 'MySQL', icon: 'https://cdn-icons-png.flaticon.com/512/4248/4248443.png', level: 68, color: 'bg-indigo-400' },
  { name: 'Git & GitHub', icon: 'https://cdn-icons-png.flaticon.com/512/2111/2111432.png', level: 80, color: 'bg-gray-600' },
  { name: 'Bootstrap', icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968672.png', level: 78, color: 'bg-purple-400' },
]

export default function BannerApp() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Section Heading */}
      <div className="mb-12 text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-gray-800">
          Introduction
        </h1>
        <div className="flex items-center justify-center lg:justify-start gap-4 mt-2">
          <h2 className="text-xl md:text-3xl font-semibold text-gray-700">About Me</h2>
          <div className="h-[3px] w-20 md:w-32 bg-gradient-to-r from-pink-400 to-fuchsia-400 rounded" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Image Section */}
        <div className="flex justify-center" id="skills">
          <div className="bg-gradient-to-br from-pink-400 to-fuchsia-400 rounded-[40px] overflow-hidden shadow-xl w-full max-w-xs sm:max-w-sm flex items-end justify-center p-4 max-h-72 sm:max-h-96">
            <GirlCartoon className="w-44 sm:w-full sm:max-h-80 object-contain" />
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-2">

          {/* Intro Card */}
          <div className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white p-6 md:p-8 rounded-[30px] shadow-xl mb-8">
            <p className="text-base md:text-lg leading-relaxed">
              Hello! I'm <strong>Hetvi Makasana</strong>, an Aspiring Frontend Developer currently pursuing
              Bachelor of Engineering in Computer Engineering from VVP Engineering College, Rajkot (2027).
              I build responsive, user-friendly web interfaces and actively leverage AI tools like
              ChatGPT, GitHub Copilot, and Claude to enhance my development efficiency and code quality.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-white rounded-3xl shadow-md p-5 text-center hover:-translate-y-2 transition-all duration-300 border border-pink-100"
              >
                <img src={skill.icon} alt={skill.name} className="w-14 h-14 md:w-16 md:h-16 mx-auto object-contain" />
                <h3 className="font-bold mt-3 text-gray-800 text-sm">{skill.name}</h3>
                <div className="w-full h-2 bg-slate-100 rounded-full mt-3">
                  <div
                    className={`h-full ${skill.color} rounded-full transition-all duration-700`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <p className="mt-1 font-semibold text-sm text-gray-700">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
