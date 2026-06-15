import React from 'react'
import GirlCartoon from './GirlCartoon'

const projects = [
  {
    name: "Hetu's Cafe",
    stack: "React.js · Tailwind CSS · JavaScript",
    live: "https://hetu-s-cafe-ne8e.vercel.app/",
    repo: "https://github.com/Hetu289/Hetu-s-Cafe",
    desc: "A modern and responsive cafe website built using AI-assisted development tools for faster design and implementation. Designed a visually appealing UI with component-based React structure.",
    ai: "Google AI Studio, ChatGPT, Stitch for UI design",
    emoji: "☕",
    tags: ["React", "Tailwind CSS", "AI-Assisted"],
  },
  {
    name: "Blinkit Clone",
    stack: "React.js · Tailwind CSS · JavaScript",
    live: "https://tailwind-blinkit-app-la75.vercel.app/",
    repo: "https://github.com/Hetu289/Tailwind-BlinkitApp",
    desc: "A frontend clone of the Blinkit web app — converted from static HTML/CSS into a dynamic React-based interface with reusable component architecture and responsive UI.",
    ai: "ChatGPT for JSX conversion & UI improvements",
    emoji: "🛒",
    tags: ["React", "Component Architecture", "Responsive"],
  },
  {
    name: "Personal Portfolio",
    stack: "HTML · CSS · JavaScript · Bootstrap · Tailwind CSS · AOS",
    live: "https://hetu289.github.io/My-Protfolio/",
    repo: "https://github.com/Hetu289/My-Protfolio",
    desc: "A fully responsive personal portfolio showcasing projects and skills with smooth AOS scroll animations, modern UI/UX, and cross-browser compatibility.",
    ai: "ChatGPT for UI improvements & content structuring",
    emoji: "🌟",
    tags: ["Bootstrap", "AOS Animation", "Responsive"],
  },
]

const certifications = [
  { title: "Career in AI/ML", org: "Geeks for Geeks", year: "2026", icon: "🤖" },
  { title: "Exploring UI and UX Design", org: "Infosys Springboard", year: "2025", icon: "🎨" },
]

const extras = [
  { icon: "💻", text: "Participated in AI Workshop by Google Developer Groups at Marwadi University (2025)" },
  { icon: "⚛️", text: "Converted static HTML/CSS designs into scalable React applications using component-based architecture" },
  { icon: "🤖", text: "Developed AI-assisted projects using ChatGPT, Google AI Studio, and Claude" },
  { icon: "🚀", text: "Deployed multiple projects on Vercel with CI/CD integration via GitHub" },
]

export default function ContentApp() {
  return (
    <>
      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-gray-800">Projects</h1>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="h-[3px] w-16 bg-gradient-to-r from-transparent to-pink-400 rounded" />
            <h2 className="text-xl md:text-2xl font-semibold text-gray-600">What I've Built</h2>
            <div className="h-[3px] w-16 bg-gradient-to-l from-transparent to-pink-400 rounded" />
          </div>
        </div>

        <div className="space-y-8">
          {projects.map((p, i) => (
            <div key={p.name} className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6 md:p-8 hover:shadow-pink-200 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                
                {/* Emoji icon */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-100 to-fuchsia-100 flex items-center justify-center text-4xl shrink-0 shadow">
                  {p.emoji}
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div>
                      <span className="inline-block px-3 py-1 bg-pink-100 text-pink-600 text-xs font-semibold rounded-full mb-2">
                        project_0{i + 1}
                      </span>
                      <h3 className="text-2xl font-black text-gray-800">{p.name}</h3>
                      <p className="text-sm text-gray-500 font-mono mt-1">{p.stack}</p>
                    </div>
                    <div className="flex gap-3">
                      <a href={p.live} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm rounded-full font-semibold hover:scale-105 transition-all shadow">
                        Live ↗
                      </a>
                      <a href={p.repo} target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 border-2 border-gray-800 text-gray-800 text-sm rounded-full font-semibold hover:bg-gray-800 hover:text-white transition-all">
                        GitHub
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-4">{p.desc}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-pink-50 text-pink-600 text-xs rounded-full border border-pink-200 font-medium">{tag}</span>
                    ))}
                  </div>

                  {/* AI integration */}
                  <div className="flex items-start gap-2 bg-gradient-to-r from-pink-50 to-fuchsia-50 rounded-2xl p-4 border border-pink-100">
                    <span className="text-lg shrink-0">🤖</span>
                    <p className="text-sm text-gray-600"><strong className="text-pink-600">@ai_integration</strong> — {p.ai}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact + Info Section */}
      <section id="contact" className="bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-gray-800">Contact</h1>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="h-[3px] w-16 bg-gradient-to-r from-transparent to-pink-400 rounded" />
              <h2 className="text-xl md:text-2xl font-semibold text-gray-600">Let's Connect</h2>
              <div className="h-[3px] w-16 bg-gradient-to-l from-transparent to-pink-400 rounded" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 items-start">

            {/* Left — Contact Info + Cartoon */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-xl shrink-0">👩‍💻</div>
                  <span className="font-bold text-xl text-gray-800">Hetvi Makasana</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-xl shrink-0">📱</div>
                  <a href="tel:+917265899255" className="font-semibold text-gray-700 hover:text-pink-500 transition-colors">+91 7265899255</a>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-xl shrink-0">📍</div>
                  <span className="font-semibold text-gray-700">Rajkot, Gujarat</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-xl shrink-0">✉️</div>
                  <a href="mailto:hetvimakasana289@gmail.com" className="font-semibold text-sm text-gray-700 hover:text-pink-500 transition-colors break-all">hetvimakasana289@gmail.com</a>
                </div>

                {/* Social */}
                <div className="flex gap-3 pt-2">
                  <a href="https://github.com/Hetu289" target="_blank" rel="noopener noreferrer"
                    className="flex-1 py-2 bg-gray-900 text-white rounded-2xl text-center text-sm font-semibold hover:scale-105 transition-all flex items-center justify-center gap-2">
                    <i className="fa-brands fa-github" /> GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/makasana-hetvi-71308028a" target="_blank" rel="noopener noreferrer"
                    className="flex-1 py-2 bg-blue-600 text-white rounded-2xl text-center text-sm font-semibold hover:scale-105 transition-all flex items-center justify-center gap-2">
                    <i className="fa-brands fa-linkedin" /> LinkedIn
                  </a>
                </div>
              </div>

              {/* Cartoon */}
              <div className="flex justify-center">
                <GirlCartoon className="w-48 md:w-56 drop-shadow-xl" />
              </div>
            </div>

            {/* Right — Education + Certs + Achievements */}
            <div className="lg:col-span-2 space-y-8">

              {/* Education Card */}
              <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <div className="inline-block border-2 border-pink-400 px-5 py-2 rounded-full font-semibold text-pink-600 text-sm">
                      2023 – 2027
                    </div>
                    <div className="mt-4">
                      <h3 className="text-2xl font-black text-gray-800">VVP Engineering College</h3>
                      <div className="flex items-center gap-2 mt-2 text-gray-500">
                        <i className="fa-solid fa-location-dot text-pink-400" />
                        <span className="font-medium">Rajkot, Gujarat</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:border-l md:pl-8 border-pink-200">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">B.E. Computer Engineering</h3>
                    <div className="inline-block bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow">
                      CGPA: 8.48
                    </div>
                    <p className="text-gray-600 leading-relaxed mt-3 text-sm">
                      Strong foundation in web development, data structures, OOP with Java, Python, and database management with MySQL.
                    </p>
                  </div>
                </div>
              </div>

              {/* Training Experience */}
              <div>
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full text-base font-bold hover:scale-105 transition-all hover:bg-pink-600">
                  + TRAINING EXPERIENCE +
                </button>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center text-4xl shrink-0">🎓</div>
                <div className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white p-6 rounded-[30px] relative">
                  <div className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 w-6 h-6 bg-pink-500 rotate-45 hidden md:block" />
                  <p className="leading-relaxed">
                    Completed training at <strong>TOPS Technologies</strong> — Rajkot, Gujarat. Gained hands-on experience in Frontend Web Development with HTML, CSS, JavaScript, React.js, and Tailwind CSS.
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div className="grid sm:grid-cols-2 gap-5">
                {certifications.map(cert => (
                  <div key={cert.title} className="bg-white rounded-3xl shadow-md border border-pink-100 p-5 flex gap-4 items-center hover:-translate-y-1 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-100 to-fuchsia-100 flex items-center justify-center text-2xl shrink-0">{cert.icon}</div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{cert.title}</p>
                      <p className="text-xs text-gray-500">{cert.org}</p>
                      <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full font-medium">{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div className="space-y-4">
                {extras.map((item, i) => (
                  <div key={i} className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-white shadow flex items-center justify-center text-3xl shrink-0">{item.icon}</div>
                    <div className="flex-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white p-4 rounded-[24px] relative">
                      <div className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 w-5 h-5 bg-pink-500 rotate-45 hidden md:block" />
                      <p className="text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-lg font-bold bg-gradient-to-r from-pink-400 to-fuchsia-400 bg-clip-text text-transparent mb-2">
            Hetvi Makasana
          </p>
          <p className="text-gray-400 text-sm mb-4">AI-Enabled Frontend Developer | React · Tailwind CSS · JavaScript</p>
          <div className="flex justify-center gap-6 mb-4">
            <a href="https://github.com/Hetu289" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition-colors text-xl"><i className="fa-brands fa-github" /></a>
            <a href="https://www.linkedin.com/in/makasana-hetvi-71308028a" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition-colors text-xl"><i className="fa-brands fa-linkedin" /></a>
            <a href="mailto:hetvimakasana289@gmail.com" className="text-gray-400 hover:text-pink-400 transition-colors text-xl"><i className="fa-regular fa-envelope" /></a>
          </div>
          <p className="text-gray-600 text-xs">©2026 Hetvi Makasana. Built with React + Tailwind CSS v4 </p>
        </div>
      </footer>
    </>
  )
}
