"use client"

import React from "react"
import { useLanguage } from "@/app/context/LanguageContext"

const AboutSection = () => {
  const { content } = useLanguage()

  return (
    <section id="about">
      <div className="my-12 pb-12 md:pt-16 md:pb-24">
        <h2 className="text-center font-bold text-4xl">
          {content.about.title}
          <hr className="w-6 h-1 mx-auto my-4 bg-violet-500 border-0 rounded" />
        </h2>

        <div className="flex flex-col space-y-10 items-stretch justify-center align-top md:space-x-10 md:space-y-0 md:p-4 md:flex-row md:text-left">
          <div className="md:w-1/2 space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-200">
            <h3 className="text-center text-2xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 md:text-left">
              {content.about.knowMeTitle}
            </h3>
            {content.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="text-center md:w-1/2 md:text-left">
            <h3 className="text-2xl font-bold mb-4">{content.about.skillsTitle}</h3>
            <div className="space-y-5">
              {content.about.skillGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400 mb-2">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap flex-row justify-center md:justify-start gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-gray-200 dark:bg-gray-800 px-3 py-1.5 text-sm text-gray-700 dark:text-gray-200 rounded font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
