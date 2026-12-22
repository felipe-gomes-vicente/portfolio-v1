"use client"

import React from "react"
import { useLanguage } from "@/app/context/LanguageContext"

const ExperienceSection = () => {
  const { content } = useLanguage()

  return (
    <section id="experience">
      <div className="my-12 pb-12 md:pt-12 md:pb-24">
        <h2 className="text-center font-bold text-4xl">
          {content.experience.title}
          <hr className="w-6 h-1 mx-auto my-4 bg-violet-500 border-0 rounded" />
        </h2>

        <div className="space-y-6 mt-8">
          {content.experience.items.map((item) => (
            <div
              key={`${item.role}-${item.period}`}
              className="rounded-xl border border-neutral-200 dark:border-stone-700 bg-white dark:bg-gray-800/60 p-6 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    {item.role}
                  </h3>
                  <p className="text-violet-600 dark:text-violet-400 font-medium">
                    {item.company} · {item.location}
                  </p>
                </div>
                <span className="text-sm font-semibold px-3 py-1 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 self-start md:self-auto">
                  {item.period}
                </span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-700 dark:text-neutral-300">
                {item.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="rounded-xl border border-neutral-200 dark:border-stone-700 bg-white dark:bg-gray-800/60 p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">
              {content.experience.educationTitle}
            </h3>
            <div className="space-y-4">
              {content.experience.education.map((edu) => (
                <div key={edu.degree}>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    {edu.institution} · {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-stone-700 bg-white dark:bg-gray-800/60 p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">
              {content.experience.languagesTitle}
            </h3>
            <ul className="space-y-2 text-neutral-700 dark:text-neutral-300">
              {content.experience.languages.map((lang) => (
                <li key={lang} className="font-medium">
                  {lang}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
