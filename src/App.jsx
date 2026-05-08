import profile from "./assets/profile.jpg";

export default function Portfolio() {
  return (
    <div className="bg-[#f5f1eb] min-h-screen text-black font-sans overflow-x-hidden">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 md:px-20 py-8 border-b border-black/10">
        <h1 className="text-2xl font-black tracking-widest">
          SWAPNA.
        </h1>

        <div className="hidden md:flex gap-10 text-sm uppercase tracking-[3px]">
          <a href="#about" className="hover:text-orange-500 transition">
            About
          </a>

          <a href="#skills" className="hover:text-orange-500 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-orange-500 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-orange-500 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-16 items-center px-8 md:px-20 py-24 bg-[#f7f3ee]">

        <div>
          <p className="uppercase tracking-[6px] text-sm mb-5 text-gray-500">
            MCA STUDENT & DEVELOPER
          </p>

          <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tight">
            Swapna
            <br />
            B
          </h1>

          <p className="mt-8 text-lg text-gray-600 leading-8 max-w-lg">
            Passionate MCA student focused on Full Stack Development,
            Artificial Intelligence, and creating modern web experiences.
          </p>

          <div className="mt-10 flex gap-5 flex-wrap">

            <a
              href="https://github.com/Swapnab1235"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-4 uppercase tracking-[3px] text-sm hover:bg-orange-500 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/swapna-b-b485a62b9"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black px-8 py-4 uppercase tracking-[3px] text-sm hover:bg-black hover:text-white transition"
            >
              LinkedIn
            </a>

          </div>
        </div>

        {/* Photo */}
        <div className="relative flex justify-center items-center">

          <div className="absolute w-52 h-52 bg-[#f4c430] rounded-full top-8"></div>

          <img
            src={profile}
            alt="profile"
            className="relative z-10 w-[200px] h-[260px] object-cover rounded-none grayscale shadow-2xl border border-black/10"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-20 border-t border-black/10">

        <div className="grid md:grid-cols-2 gap-16">

          <div>
            <p className="uppercase tracking-[5px] text-sm text-gray-500 mb-4">
              About Me
            </p>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Building creative and smart digital solutions.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-gray-700">
              Motivated and detail-oriented MCA student with strong skills in
              React, Python, Java, MERN Stack, and Artificial Intelligence.
              Passionate about building scalable applications and solving
              real-world problems through innovative technology.
            </p>

            <div className="mt-10 space-y-4 text-gray-600">
              <p>📧 geethaanjali952@gmail.com</p>
              <p>📱 6363175230</p>
              <p>📍 Bengaluru, Karnataka</p>
              <p>🎓 Atria Institute of Technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 md:px-20 py-20 border-t border-black/10">

        <div className="flex justify-between items-center mb-14 flex-wrap gap-4">

          <h2 className="text-5xl font-black">
            Skills
          </h2>

          <p className="uppercase tracking-[4px] text-sm text-gray-500">
            Technologies I Work With
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            "React",
            "Python",
            "Java",
            "MERN Stack",
            "JavaScript",
            "MongoDB",
            "SQL",
            "Artificial Intelligence",
          ].map((skill) => (

            <div
              key={skill}
              className="bg-white p-8 border border-black/10 hover:-translate-y-2 transition duration-300 shadow-sm"
            >
              <p className="text-xl font-bold">
                {skill}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-20 border-t border-black/10">

        <div className="flex justify-between items-center mb-14 flex-wrap gap-4">

          <h2 className="text-5xl font-black">
            Projects
          </h2>

          <p className="uppercase tracking-[4px] text-sm text-gray-500">
            Featured Work
          </p>
        </div>

        <div className="space-y-6">

          {[
            {
              title: "Language Translation Tool",
              desc: "AI-powered multilingual translation system using NLP concepts and real-time translation.",
            },

            {
              title: "Matrimonial Application",
              desc: "Full-stack MERN matchmaking platform with profile management and secure authentication.",
            },

            {
              title: "SkillSwap Platform",
              desc: "Peer-to-peer skill exchange platform with user interaction and real-time matching.",
            },

            {
              title: "AI Chatbot for Food Delivery",
              desc: "Smart chatbot system for ordering, tracking, and personalized food delivery experience.",
            },

          ].map((project) => (

            <div
              key={project.title}
              className="bg-white border border-black/10 px-10 py-12 hover:bg-black hover:text-white transition duration-500 flex justify-between items-center flex-wrap gap-6"
            >

              <h3 className="text-4xl font-black mb-5">
                {project.title}
              </h3>

              <p className="text-lg leading-8 opacity-80 max-w-2xl">
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-20 border-t border-black/10">

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[5px] text-sm text-gray-500 mb-5">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            Let’s Work Together
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-8">
            Interested in internships, collaborations, or innovative projects?
            Feel free to connect with me.
          </p>

          <div className="mt-12 flex justify-center gap-6 flex-wrap">

            <a
              href="mailto:geethaanjali952@gmail.com"
              className="bg-black text-white px-8 py-4 uppercase tracking-[3px] text-sm hover:bg-orange-500 transition"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/swapna-b-b485a62b9"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black px-8 py-4 uppercase tracking-[3px] text-sm hover:bg-black hover:text-white transition"
            >
              LinkedIn
            </a>

          </div>
        </div>
      </section>

    </div>
  );
}