"use client"

import React from "react"
import Image from "next/image"
import { Link } from "react-scroll/modules"
import { HiArrowDown } from "react-icons/hi"
import profilePic from "../../../../public/profile-pic.png"
import { useLanguage } from "@/app/context/LanguageContext"
import { SOCIAL_LINKS } from "@/app/data/portfolio"

const HeroSection = () => {
  const { content } = useLanguage()

  return (
    <section id="home">
      <div className="flex flex-col text-center items-center justify-center animate-fadeIn my-10 py-20 sm:py-28 md:py-36 md:flex-row md:space-x-8 md:text-left">
        <div className="md:mt-2 md:w-3/5">
          <h1 className="text-4xl font-bold mt-6 md:mt-0 md:text-6xl">
            {content.hero.greeting}
          </h1>
          <p className="text-lg mt-4 mb-4 md:pr-8 md:text-xl leading-relaxed">
            {content.hero.introBeforeRole}
            <span className="font-semibold text-violet-500 dark:text-violet-400">
              {content.hero.role}
            </span>
            {content.hero.introAfterRole}
          </p>
          <p className="text-sm md:text-base font-medium text-neutral-600 dark:text-neutral-300 mb-7">
            {content.hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <Link
              className="text-neutral-100 font-semibold px-6 py-3 bg-violet-600 rounded-lg shadow hover:bg-violet-700 transition-colors cursor-pointer"
              to="projects"
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
            >
              {content.hero.ctaProjects}
            </Link>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="font-semibold px-6 py-3 rounded-lg border border-violet-600 text-violet-600 dark:text-violet-300 dark:border-violet-400 hover:bg-violet-50 dark:hover:bg-gray-800 transition-colors"
            >
              {content.hero.ctaContact}
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-2 md:w-2/5 flex justify-center">
          <Image
            src={profilePic}
            alt={content.hero.profileAlt}
            width={300}
            height={300}
            priority
            className="rounded-full shadow-2xl object-cover"
          />
        </div>
      </div>

      <div className="flex flex-row items-center text-center justify-center">
        <Link
          to="about"
          activeClass="active"
          spy={true}
          smooth={true}
          offset={-100}
          duration={500}
          className="cursor-pointer"
          aria-label="Scroll to About section"
        >
          <HiArrowDown size={35} className="animate-bounce" />
        </Link>
      </div>
    </section>
  )
}

export default HeroSection
