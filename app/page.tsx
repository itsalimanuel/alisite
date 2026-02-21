"use client";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import BranchCorners from "./CornerCanvas";

export default function Home() {
  const openSource = [
    {
      link: "https://github.com/withton",
      name: "withTon",
      description:
        "Connection between wallets and applications in the TON ecosystem.",
      icon: "https://avatars.githubusercontent.com/u/180841331?s=200&v=4",
    },
    {
      link: "https://github.com/itsalimanuel/ton-ui-vue",
      name: "ton-ui-vue",
      description: "Ton Connect for Vue JS",
      icon: "https://avatars.githubusercontent.com/u/200476099?s=64&v=4",
    },
    {
      link: "https://github.com/itsalimanuel/next-devtools",
      name: "next-devtools",
      description:
        "A modern, reusable, and customizable developer tools component for React applications.",
      icon: "https://avatars.githubusercontent.com/u/137689783?s=64&v=4",
    },
    {
      link: "https://github.com/itsalimanuel/vitoast",
      name: "Vitoast",
      description:
        "Vitoast is a simple and customizable toast package for Vue.js",
      icon: "https://avatars.githubusercontent.com/u/192738509?s=64&v=4",
    },
  ];

  const projects = [
    {
      link: "https://signals-genai.com/",
      name: "SignalsGenAI",
      description:
        "Signals-GenAI combines intuitive design, powerful analytics, and low fees to help you trade faster.",
      icon: "https://signals-genai.com/logo/logo-green.svg",
    },
    {
      link: "https://listra.io",
      name: "Listra",
      description:
        "Listra is a modern, reusable, and customizable developer tools component for React applications.",
      icon: "https://avatars.githubusercontent.com/u/137689783?s=64&v=4",
    },
  ];

  const work = [
    {
      link: "https://tars.pro",
      name: "Tars",
      description: "AI-native ecosystem building agents, tools, and infrastructure.",
      icon: "https://tars.pro/favicon.ico",
    },
    {
      link: "https://tars.pro/sona",
      name: "Sona",
      description: "First AI assistant for Solana Mobile, harmonizing AI app usage at scale.",
      icon: "https://tars.pro/favicon.ico",
    },
    {
      link: "https://epicchain.io",
      name: "EpicChain",
      description: "EpicChain official website.",
      icon: "https://epicchain.io/favicon.ico",
    },
    {
      link: "https://www.cointerminal.com/",
      name: "CoinTerminal",
      description:
        "Crypto launchpad and IDO platform with open access, no token staking.",
      icon: "https://www.cointerminal.com/favicon.ico",
    },
    {
      link: "https://www.ako.xyz/",
      name: "AKO",
      description: "AKO official website.",
      icon: "https://www.ako.xyz/favicon.ico",
    },
    {
      link: "https://tars.pro/ai-market",
      name: "AI Agent Market",
      description: "Tars AI Agent Market for discovering and creating AI agents.",
      icon: "https://tars.pro/favicon.ico",
    },
    {
      link: "https://hemayaschools.ae/",
      name: "Hemaya Schools",
      description:
        "Educational schools in Dubai focused on safe, innovative learning environments.",
      icon: "https://hemayaschools.ae/favicon.ico",
    },
    {
      link: "https://www.carbonmobile.com/carbon1",
      name: "Carbon 1",
      description: "Carbon 1 smartphone by Carbon Mobile.",
      icon: "https://www.carbonmobile.com/favicon.ico",
    },
  ];

  return (
    <div className="font-sans min-h-screen relative">
      <BranchCorners />

      <div className="max-w-lg z-50 relative sm:px-0 px-4 mx-auto pt-28">
        <div className="flex items-center gap-1 text-xl">
          <Typewriter
            words={[
              "Hello, it's",
              "Привет, это",
              "Hola, soy",
              "مرحباً، أنا", // Arabic
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={90}
            deleteSpeed={50}
            delaySpeed={1500}
          />
          <span className="font-ms-madi text-2xl font-bold">Ali | Али</span>
        </div>

        <div className="mt-4">
          <p className="text-base">
            Open-source enthusiast. Web Developer with frontend experiences.
            Experimenting with magical details in Frontend. 
          </p>
        </div>
        <hr className="my-5 border-gray-600" />
        <div className="mt-4 flex flex-col gap-3">
          <h3>Open-source</h3>
          <div className="grid sm:grid-cols-2 grid-cols-1 mt-3 gap-3">
            {openSource.map((project, index) => (
              <Link
                target="_blank"
                href={project.link}
                key={index}
                className="flex items-start group gap-3"
              >
                <img
                  src={project.icon}
                  alt={project.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div className="flex text-sm flex-col gap-1">
                  <span className="font-bold">{project.name}</span>
                  <p className="text-xs text-gray-300 group-hover:text-white">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <hr className="my-5 border-gray-600" />
        <div className="mt-4 flex flex-col gap-3">
          <h3>Building</h3>
          <div className="grid sm:grid-cols-2 grid-cols-1 mt-3 gap-3">
            {projects.map((project, index) => (
              <Link
                target="_blank"
                href={project.link}
                key={index}
                className="flex items-start group gap-3"
              >
                <img
                  src={project.icon}
                  alt={project.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div className="flex text-sm flex-col gap-1">
                  <span className="font-bold">{project.name}</span>
                  <p className="text-xs text-gray-300 group-hover:text-white">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <hr className="my-5 border-gray-600" />
        <div className="mt-4 flex flex-col gap-3">
          <h3>Work</h3>
          <div className="grid sm:grid-cols-2 grid-cols-1 mt-3 gap-3">
            {work.map((item, index) => (
              <Link
                target="_blank"
                href={item.link}
                key={index}
                className="flex items-start group gap-3"
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  width={32}
                  height={32}
                  className="rounded-full"
                />
                <div className="flex text-sm flex-col gap-1">
                  <span className="font-bold">{item.name}</span>
                  <p className="text-xs text-gray-300 group-hover:text-white">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
