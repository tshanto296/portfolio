import Sidebar from "../components/Sidebar";
import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function Home() {
  return (
    <>
      <Sidebar />
      <main className="ml-56 font-sans bg-[#f6d6e0] text-gray-800">
{/* Home */}
<section
  id="home"
  className="h-screen flex flex-col justify-center items-center px-10"
>
  <h2 className="text-7xl font-serif font-bold mb-12 text-black">
    Hi, I’m Tanya
  </h2>

  {/* Back to your original oval-ish image style */}
  <Image
    src="/me.jpg"
    alt="Tanya photo"
    width={384}
    height={384}
    className="rounded-full shadow-lg"
  />
</section>
     {/* About */}
<section
  id="about"
  className="min-h-screen flex flex-col justify-center px-20"
>
  <h2 className="text-5xl font-serif font-bold mb-8 text-black">
    About
  </h2>
  <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-gray-800">
    <p>
      I’m currently pursuing <span className="font-semibold">Computer Engineering at Purdue University</span>, 
      where I focus on the intersection of <span className="italic">software, hardware, and robotics</span>.  
      My academic path has already exposed me to embedded systems, C programming, data analytics, and 
      hands-on robotics development.
    </p>
    <p>
      I’ve worked with <span className="font-medium">Arduino robotics, tactile sensors, and simulation tools </span> 
      like Isaac Sim and ROS2 to better understand how intelligent systems interact with the real world.  
      Beyond hardware, I enjoy using <span className="font-medium">Python, R, and SQL</span> for data-driven projects, 
      applying analytics and visualization to uncover patterns and build solutions.
    </p>
    <p>
      Outside of academics, I contribute as part of the <span className="font-medium">Women in Engineering Program</span>, 
      teaching and mentoring students while strengthening my leadership and collaboration skills.  
      I also bring a creative side as a <span className="italic">Bharatanatyam dancer</span>, which has taught me 
      precision, discipline, and the ability to blend tradition with innovation.
    </p>
    <p>
      My goal is to build a career in <span className="font-semibold">robotics and healthcare technology</span>, 
      where I can combine my technical foundation with a passion for solving real-world problems that 
      make an impact on people’s lives.
    </p>
  </div>
</section>


        {/* Projects */}
        <section
          id="projects"
          className="min-h-screen flex flex-col justify-center px-20"
        >
          <h2 className="text-5xl font-serif font-bold mb-12 text-black">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
            <div className="rounded-full bg-white p-10 shadow hover:shadow-xl transition">
              <h3 className="text-2xl font-serif font-semibold mb-3 text-black">
                Healthcare Robotics
              </h3>
              <p className="text-gray-700">
                Tactile sensing prototypes for surgical robots.
              </p>
            </div>
            <div className="rounded-full bg-white p-10 shadow hover:shadow-xl transition">
              <h3 className="text-2xl font-serif font-semibold mb-3 text-black">
                Data Analytics
              </h3>
              <p className="text-gray-700">
                User interaction analysis using Python and R.
              </p>
            </div>
          </div>
        </section>

     {/* Contact */}
<section
  id="contact"
  className="h-screen flex flex-col justify-center items-center px-20"
>
  <h2 className="text-5xl font-serif font-bold mb-12 text-black">
    Contact
  </h2>
  <div className="flex space-x-10">
    {/* Gmail button */}
    <a
    href="mailto:tanyashanto@gmail.com"
    className="w-20 h-20 flex items-center justify-center rounded-full bg-[#f3cbd6] text-black font-medium shadow hover:bg-black hover:text-[#f3cbd6] transition"
  >
    <SiGmail size={28} />
  </a>


    {/* LinkedIn button */}
    <a
      href="https://www.linkedin.com/in/tanyashanto"
      target="_blank"
      rel="noopener noreferrer"
      className="w-20 h-20 flex items-center justify-center rounded-full bg-[#f3cbd6] text-black shadow hover:bg-black hover:text-[#f3cbd6] transition"
    >
      <FaLinkedinIn size={28} />
    </a>
  </div>
</section>
      </main>
    </>
  );
}
