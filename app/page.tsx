import Titles from "@/components/layout/Titles";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center text-center px-6 py-24">
      <h1 className="font-bold leading-tight text-4xl md:text-6xl mb-4">
        <b>Andres Marquez</b> <br />
        <span className="inline-block">
          <Titles />
        </span>{" "}
        <br />
        <span className="inline-block">at Guadalajara </span>
      </h1>

      <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl mb-12">
        6+ years of experience on the software development life cycle.
      </p>

      <div className="flex flex-col md:flex-row gap-4">
        <a
          href="/about"
          className="text-white dark:text-gray-400 underline px-6 py-3 rounded-md hover:bg-green-700 transition"
        >
          About Me
        </a>
        <a
          href="/projects"
          className=" text-white dark:text-gray-400 underline px-6 py-3 rounded-md hover:bg-green-700 transition"
        >
          My work
        </a>
        <a
          href="/contact"
          className=" text-white dark:text-gray-400 underline px-6 py-3 rounded-md hover:bg-green-700 transition"
        >
          Contact Me
        </a>
      </div>

      <section className="w-full max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="text-4xl mb-4 flex justify-center">
            <a className="align" href="https://github.com/xDead-Manx">
              <FaGithub size={30} alignmentBaseline="middle" />
            </a>
          </div>
          <h3 className="text-2xl font-bold mb-2">
            <a href="https://github.com/xDead-Manx">Github Profile</a>
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Check out my small projects and contributions.
          </p>
          <a href="https://github.com/xDead-Manx" className="text-sm underline">
            See more →
          </a>
        </div>

        <div>
          <div className="text-2xl mb-4 flex justify-center">
            <a href="https://linkedin.com/in/andres-marquez-5964211b0">
              <FaLinkedin size={30} alignmentBaseline="middle" />
            </a>
          </div>
          <h3 className="text-2xl font-bold mb-">
            <a href="https://www.linkedin.com/in/andres-marquez-5964211b0/">
            Let's connect
            </a>
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Let's connect on LinkedIn and grow our professional network, you never know what opportunities may arise!
          </p>
          <a href="https://www.linkedin.com/in/andres-marquez-5964211b0/" className="text-sm underline">
            See more →
          </a>
        </div>

        <div>
          <div className="text-2xl mb-4 flex justify-center"><FaCode size={30} alignmentBaseline="middle" /></div>
          <h3 className="font-semibold text-lg mb-1">
           I'm up for a challenge!
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            <img src="https://www.codewars.com/users/xDeadManx/badges/large" alt="" />
          </p>
        </div>
        <div>
          <div className="text-2xl mb-4"></div>
          <h3 className="font-semibold text-lg mb-1">
           
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
           
          </p>
          <a href="#" className="text-sm underline">
           
          </a>
        </div>

        <div>
          <div className="text-2xl mb-4"></div>
          <h3 className="font-semibold text-lg mb-1">
            
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
          </p>
          <a href="#" className="text-sm underline">
          </a>
        </div>

        <div>
          <div className="text-2xl mb-4"></div>
          <h3 className="font-semibold text-lg mb-1"></h3>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
           
          </p>
          <a href="#" className="text-sm underline">
           
          </a>
        </div>
      </section>
    </main>
  );
}
