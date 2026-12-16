import About from "./About";
import Portfolios from "../component/Portfolios";
import { FaArrowDown, FaGithub } from "react-icons/fa";
import { Helmet } from "react-helmet";
import Contact from "./Contact";
import OperatorConsole from "../component/OperatorConsole";
const Homepage = () => {
  return <OperatorConsole />;
  return (
    <div className="mx-auto">
      <Helmet>
        <meta charSet="utf-8" />
        <title>
          Paul Abakada | Frontend Engineer | React, Next.js, TypeScript
        </title>
        <link rel="canonical" href="https://abakadapaul.site/" />
      </Helmet>
      {/* Ultra Modern Hero Section */}
      <section data-pointer-spotlight className="quest-hero pointer-spotlight min-h-screen bg-black dark:bg-[#1b4444] text-white dark:text-white relative overflow-hidden flex items-center px-4 sm:px-6 transition-colors duration-500">
        <div className="quest-hud" aria-hidden="true"><span>LVL 04</span><span>XP 4200 / 5000</span><span>STATUS: ONLINE</span></div>
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 hero-background-grid" style={{
            backgroundImage: `
              linear-gradient(rgba(163, 243, 35, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(163, 243, 35, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
          }}></div>
        </div>
        {/* Floating Elements - Hidden on mobile */}
        <div className="absolute inset-0 hidden overflow-hidden sm:block">
          <div className="absolute top-20 left-20 w-2 h-2 bg-[#A3F323] rounded-full motion-safe:animate-pulse"></div>
          <div className="absolute top-40 right-32 w-1 h-1 bg-[#A3F323] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-[#A3F323] rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/3 right-20 w-1 h-1 bg-[#A3F323] rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
        </div>
        <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 mx-auto max-w-7xl sm:px-6">
          <div className="quest-console max-w-4xl text-center">
            <div className="quest-guide" aria-hidden="true"><div className="quest-guide-antenna" /><div className="quest-guide-head"><i /><i /></div><div className="quest-guide-body" /><span>GUIDE_UNIT // P-01</span></div>
            <div className="quest-press-start">◈ PRESS START TO DEPLOY ◈</div>
            <div className="mb-6 sm:mb-8 hero-enter">
              <div className="text-[#A3F323] text-xs sm:text-sm font-mono mb-3 sm:mb-4 tracking-wider">
                &gt; SYSTEM_BOOT.complete() // PLAYER_01
              </div>
              <h1 className="mb-4 text-4xl font-black leading-none sm:text-6xl md:text-7xl lg:text-8xl sm:mb-6">
                PAUL<span className="quest-cursor">_</span>
                <span className="block text-[#A3F323] text-3xl sm:text-5xl md:text-6xl lg:text-7xl">ABAKADA</span>
              </h1>
              <div className="mx-auto max-w-2xl mb-6 text-center text-lg text-gray-400 sm:text-xl md:text-2xl sm:mb-8">
                <span className="text-[#A3F323]">//</span> PLAYER_CLASS: Frontend Engineer
                <span className="block hero-type-line">Build scalable products. Solve high-stakes interface quests.</span>
                <span className="block">React · Next.js · TypeScript · Mobile · Real-time systems</span>
              </div>
            </div>
            <div className="flex flex-row justify-center gap-3 mb-8 sm:gap-6 sm:mb-12 hero-enter hero-enter-delayed">
              <a
                href="#portfolio"
                data-pointer-magnetic
                className="magnetic-action group bg-[#A3F323] text-black px-4 sm:px-8 py-3 sm:py-4 rounded-none font-bold text-sm sm:text-lg hover:bg-white transition-all duration-300 flex items-center justify-center gap-3"
              >
                <span>START QUESTS</span>
                <FaArrowDown className="transition-transform duration-300 group-hover:translate-y-1" />
              </a>
              <a
                href="#contact"
                data-pointer-magnetic
                className="magnetic-action border-2 border-[#A3F323] text-[#A3F323] px-4 sm:px-8 py-3 sm:py-4 rounded-none font-bold text-sm sm:text-lg hover:bg-[#A3F323] hover:text-black transition-all duration-300 text-center"
              >
                FINAL QUEST
              </a>
            </div>
            <div className="quest-controls" aria-hidden="true"><span>⌘ SELECT MISSION</span><span>↵ OPEN BRIEF</span><span>ESC EXIT</span></div>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8 hero-enter hero-enter-delayed">
              <div className="font-mono text-xs text-gray-500 sm:text-sm">

                CONNECT_WITH_ME:

              </div>

              <a

                href="https://github.com/paulynson"
                aria-label="View GitHub profile (opens in a new tab)"

                target="_blank"

                rel="noopener noreferrer"

                className="text-gray-400 hover:text-[#A3F323] transition-colors duration-300"

              >

                <FaGithub size={24} aria-hidden="true" />

              </a>

            </div>

          </div>

        </div>



        {/* Scroll Indicator - Hidden on mobile */}

        <div className="absolute hidden transform -translate-x-1/2 bottom-8 left-1/2 sm:block">

          <div className="w-px h-16 bg-gradient-to-b from-[#A3F323] to-transparent"></div>

          <div className="text-[#A3F323] text-xs font-mono mt-2 rotate-90 origin-center whitespace-nowrap">

            SCROLL_DOWN

          </div>

        </div>

      </section>



      {/* Main Content */}

      <main>
        <Portfolios />

        <About />

        <Contact />

      </main>

    </div>

  );

};



export default Homepage;

