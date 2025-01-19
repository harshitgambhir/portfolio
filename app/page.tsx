"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const transition = { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] };
const variants = {
  hidden: { filter: "blur(10px)", opacity: 0.75 },
  visible: { filter: "blur(0)", opacity: 1 },
};

export default function Home() {
  return (
    <motion.main
      initial="hidden"
      whileInView="visible"
      className="py-[5vh] w-11/12 text-sm md:w-10/12 xl:w-[45%] mx-auto flex flex-col gap-6"
    >
      <motion.div
        transition={transition}
        variants={variants}
        className="flex flex-col gap-2"
      >
        <div className="flex flex-col md:flex-row items-center my-1 justify-start gap-6">
          <div className="flex gap-6 flex-wrap items-center justify-center md:justify-start w-full">
            <h1 className="text-xl font-semibold">Hi, I'm Harshit Gambhir</h1>
            <div className="flex items-center flex-1 gap-6 md:justify-end justify-center mb-4 md:mb-0">
              <Link
                target="_blank"
                href="https://www.linkedin.com/in/harshit-gambhir-b16a04280/"
                className="flex items-center gap-2 hover:scale-110 transition-all"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 448 512"
                  height="20"
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                </svg>
              </Link>
              <Link
                target="_blank"
                href="https://github.com/harshitgambhir"
                className="flex items-center gap-2 hover:scale-110 transition-all"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 496 512"
                  height="20"
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"></path>
                </svg>
              </Link>
              <Link
                target="_blank"
                href="https://x.com/HarshitGambhir2"
                className="flex items-center gap-2 hover:scale-110 transition-all"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  height="20"
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"></path>
                </svg>
              </Link>
              <div className="md:hidden">
                <Link
                  href="mailto:harshitgambhir88@gmail.com"
                  className="flex items-center gap-2 hover:scale-110 transition-all"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                </Link>
              </div>
              <Link
                href="mailto:harshitgambhir88@gmail.com"
                className="text-neutral-500 hidden md:inline-flex hover:text-white"
              >
                harshitgambhir88@gmail.com
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <ul className="flex list-disc ml-4 flex-col gap-2">
            <li className="text-neutral-500">
              I'm a frontend developer from India.
            </li>
            <li className="text-neutral-500">
              Worked with few companies,{" "}
              <Link
                target="_blank"
                className="underline text-white hover:text-yellow-200 transition-all"
                href="https://www.linkedin.com/in/harshit-gambhir-b16a04280/details/experience/"
              >
                learn more
              </Link>
            </li>
            <li className="text-neutral-500">
              Write blogs about software development on{" "}
              <Link
                target="_blank"
                className="underline text-white hover:text-yellow-200 transition-all"
                href="https://www.medium.com/@harshitgambhir88"
              >
                Medium
              </Link>
            </li>
            <li className="text-neutral-500">
              Let's talk how we can work together!
            </li>
          </ul>
        </div>
      </motion.div>
      <motion.div transition={transition} variants={variants}>
        <ol className="flex list-decimal flex-col gap-3">
          <div className="flex flex-col items-start md:flex-row md:items-center justify-between">
            <h3 className="text-lg font-semibold">Projects</h3>
          </div>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">1.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://proactiveforher.com/"
              >
                Proactive for her
              </Link>
              <p className="text-neutral-500 text-left">
                women's health platform.
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">1.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://proactiveforher.com/"
              >
                Proactive for her
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Women's health platform.
            </p>
          </li>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">3.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://prodioslabs.com/"
              >
                ProdiosLabs
              </Link>
              <p className="text-neutral-500 text-left">
                website for software develpoment agency.
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">3.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://prodioslabs.com/"
              >
                ProdiosLabs
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Website for software develpoment agency.
            </p>
          </li>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">4.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://squareboat.com/work/navigator-case-study"
              >
                Navigator
              </Link>
              <p className="text-neutral-500 text-left">
                modern HRMS built to save time.
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">4.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://squareboat.com/work/navigator-case-study"
              >
                Navigator
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Modern HRMS built to save time.
            </p>
          </li>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">5.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://play.google.com/store/apps/details?id=com.locofastcustomerapp"
              >
                Locofast
              </Link>
              <p className="text-neutral-500 text-left">
                largest fabric procurement startup in India.
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">5.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://play.google.com/store/apps/details?id=com.locofastcustomerapp"
              >
                Locofast
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Largest fabric procurement startup in India.
            </p>
          </li>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">6.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://techjobshub.org/"
              >
                Job Board
              </Link>
              <p className="text-neutral-500 text-left">
                job directory website - TechJobsHub
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">6.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://techjobshub.org/"
              >
                Job Board
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Job directory website - TechJobsHub
            </p>
          </li>
          <li className="flex flex-col w-full md:flex-row items-center gap-2">
            <div className="hidden md:flex items-center flex-1 gap-2">
              <p className="">7.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://freshmvp.com/"
              >
                FreshMVP
              </Link>
              <p className="text-neutral-500 text-left">
                website for mvp development agency.
              </p>
            </div>
            <div className="flex md:hidden items-center w-full gap-2">
              <p className="">7.</p>
              <Link
                target="_blank"
                className="underline hover:text-yellow-200 transition-all"
                href="https://freshmvp.com/"
              >
                FreshMVP
              </Link>
            </div>
            <p className="block md:hidden w-full text-neutral-500 text-left">
              Website for mvp development agency.
            </p>
          </li>
        </ol>
      </motion.div>
      <motion.div transition={transition} variants={variants}>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">Blogs</h3>
          <div className="flex items-center justify-between gap-2">
            <Link
              target="_blank"
              className="underline hover:text-yellow-200 transition-all"
              href="https://medium.com/@harshitgambhir88/28-javascript-one-liners-thatll-make-you-a-javascript-wizard-6489c06c3681"
            >
              28 JavaScript One-Liners That’ll Make You a JavaScript Wizard
            </Link>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              target="_blank"
              className="underline hover:text-yellow-200 transition-all"
              href="https://medium.com/@harshitgambhir88/can-you-answer-this-senior-level-javascript-hoisting-interview-question-852f1c772383"
            >
              Can You Answer This Senior Level JavaScript Hoisting Interview
              Question?
            </Link>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              target="_blank"
              className="underline hover:text-yellow-200 transition-all"
              href="https://medium.com/@harshitgambhir88/the-man-who-accidentally-broke-the-internet-by-deleting-11-lines-of-code-e0fa8d995171"
            >
              The Man Who Accidentally Broke the Internet by Deleting 11 Lines
              of Code
            </Link>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              target="_blank"
              className="underline hover:text-yellow-200 transition-all"
              href="https://medium.com/@harshitgambhir88/7-rules-to-write-better-git-commit-messages-aec373fdfa94"
            >
              7 Rules to Write Better Git Commit Messages
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.main>
  );
}
