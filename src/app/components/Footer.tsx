"use client"

import React from "react"
import {
  AiOutlineGithub,
  AiOutlineTwitter,
  AiOutlineLinkedin,
  AiOutlineMail,
} from "react-icons/ai"
import { useLanguage } from "../context/LanguageContext"
import { SOCIAL_LINKS } from "../data/portfolio"

const Footer = () => {
  const { content } = useLanguage()

  return (
    <footer className="mx-auto max-w-3xl px-4 sm:px-6 md:max-w-5xl">
      <hr className="w-full h-0.5 mx-auto mt-8 bg-neutral-200 dark:bg-stone-700 border-0" />
      <div className="mx-auto p-4 flex flex-col text-center text-neutral-900 md:flex-row md:justify-between gap-3">
        <div className="flex flex-row items-center justify-center space-x-1 text-neutral-500 dark:text-neutral-300 text-sm">
          © 2026 Felipe Gomes Vicente · {content.footer.rights}
        </div>
        <div className="flex flex-row items-center justify-center space-x-3 mb-1">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label={content.footer.emailLabel}
          >
            <AiOutlineMail
              className="hover:-translate-y-1 transition-transform cursor-pointer text-neutral-500 dark:text-neutral-100"
              size={28}
            />
          </a>
          <a
            href={SOCIAL_LINKS.github}
            rel="noreferrer"
            target="_blank"
            aria-label="GitHub"
          >
            <AiOutlineGithub
              className="hover:-translate-y-1 transition-transform cursor-pointer text-neutral-500 dark:text-neutral-100"
              size={28}
            />
          </a>
          <a
            href={SOCIAL_LINKS.twitter}
            rel="noreferrer"
            target="_blank"
            aria-label="Twitter"
          >
            <AiOutlineTwitter
              className="hover:-translate-y-1 transition-transform cursor-pointer text-neutral-500 dark:text-neutral-100"
              size={28}
            />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            rel="noreferrer"
            target="_blank"
            aria-label="LinkedIn"
          >
            <AiOutlineLinkedin
              className="hover:-translate-y-1 transition-transform cursor-pointer text-neutral-500 dark:text-neutral-100"
              size={28}
            />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
