"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { BsGithub, BsArrowUpRightSquare, BsCodeSlash } from "react-icons/bs"
import SlideUp from "./SlideUp"
import { useLanguage } from "@/app/context/LanguageContext"

const ProjectsSection = () => {
  const { content } = useLanguage()

  return (
    <section id="projects">
      <div className="my-12 pb-12 md:pt-12">
        <h2 className="my-10 text-center font-bold text-4xl">
          {content.projects.title}
          <hr className="w-6 h-1 mx-auto my-4 bg-violet-500 border-0 rounded" />
        </h2>

        <div className="flex flex-col space-y-20">
          {content.projects.items.map((project) => {
            const targetUrl = project.link ?? project.github

            return (
              <div key={project.name}>
                <SlideUp offset="-100px 0px -100px 0px">
                  <div className="flex flex-col animate-slideUpCubiBezier md:flex-row md:space-x-10 items-center">
                    <div className="w-full md:w-1/2">
                      <Link href={targetUrl} target="_blank" rel="noreferrer">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.name}
                            width={1000}
                            height={620}
                            className="rounded-xl shadow-xl hover:opacity-85 transition-opacity object-cover w-full"
                          />
                        ) : (
                          <div
                            className={`rounded-xl shadow-xl bg-gradient-to-br ${
                              project.accent ?? "from-violet-600 to-indigo-700"
                            } p-8 min-h-[220px] flex flex-col justify-between text-white hover:opacity-90 transition-opacity`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                                {project.badge ?? content.projects.featuredLabel}
                              </span>
                              <BsCodeSlash size={24} className="opacity-80" />
                            </div>
                            <div className="mt-8">
                              <p className="text-3xl font-bold tracking-tight">
                                {project.name}
                              </p>
                              <p className="text-sm text-white/85 mt-2">
                                {project.tags.slice(0, 4).join(" • ")}
                              </p>
                            </div>
                          </div>
                        )}
                      </Link>
                    </div>

                    <div className="mt-6 md:mt-0 w-full md:w-1/2">
                      {project.badge ? (
                        <span className="inline-block text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 mb-3">
                          {project.badge}
                        </span>
                      ) : null}
                      <h3 className="text-3xl font-bold mb-3">{project.name}</h3>
                      <p className="text-lg leading-7 mb-4 text-neutral-600 dark:text-neutral-300">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-gray-200 dark:bg-gray-800 px-2.5 py-1 text-xs font-semibold text-gray-700 dark:text-gray-200 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-row items-center space-x-5">
                        <Link
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${content.projects.viewCode} - ${project.name}`}
                          className="flex items-center gap-2 text-sm font-semibold hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                        >
                          <BsGithub size={24} />
                          <span>GitHub</span>
                        </Link>
                        {project.link ? (
                          <Link
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${content.projects.viewLive} - ${project.name}`}
                            className="flex items-center gap-2 text-sm font-semibold hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                          >
                            <BsArrowUpRightSquare size={22} />
                            <span>{content.projects.viewLive}</span>
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </SlideUp>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
