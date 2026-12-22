"use client"

import React, { useState, useSyncExternalStore } from "react"
import { Link } from "react-scroll/modules"
import { useTheme } from "next-themes"
import { RiMoonFill, RiSunLine } from "react-icons/ri"
import { IoMdMenu, IoMdClose } from "react-icons/io"
import { HiGlobeAlt } from "react-icons/hi"
import { useLanguage } from "../context/LanguageContext"

const emptySubscribe = () => () => {}

export default function Navbar() {
  const { systemTheme, theme, setTheme } = useTheme()
  const { language, toggleLanguage, content } = useLanguage()
  const currentTheme = theme === "system" ? systemTheme : theme
  const [navbar, setNavbar] = useState(false)
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  if (!mounted) return null

  const navItems = [
    { label: content.nav.home, page: "home" },
    { label: content.nav.about, page: "about" },
    { label: content.nav.experience, page: "experience" },
    { label: content.nav.certifications, page: "certifications" },
    { label: content.nav.projects, page: "projects" },
  ]

  return (
    <header className="w-full mx-auto px-4 sm:px-12 lg:px-20 fixed top-0 z-50 shadow bg-white/95 backdrop-blur dark:bg-gray-900/95 dark:border-b dark:border-stone-700">
      <div className="justify-between md:items-center md:flex">
        <div>
          <div className="flex items-center justify-between py-3 md:py-5 md:block">
            <Link
              to="home"
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              className="cursor-pointer"
            >
              <div className="container flex items-center space-x-2">
                <h2 className="text-xl lg:text-2xl font-bold">
                  Felipe Gomes Vicente
                </h2>
              </div>
            </Link>
            <div className="md:hidden">
              <button
                className="p-2 text-gray-700 dark:text-neutral-100 rounded-md outline-none focus:border-gray-400 focus:border"
                onClick={() => setNavbar(!navbar)}
                aria-label="Toggle menu"
              >
                {navbar ? <IoMdClose size={30} /> : <IoMdMenu size={30} />}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div
            className={`flex-1 justify-self-center pb-3 mt-4 md:block md:pb-0 md:mt-0 ${
              navbar ? "block" : "hidden"
            }`}
          >
            <div className="items-center justify-center space-y-6 md:flex md:space-x-5 lg:space-x-6 md:space-y-0">
              {navItems.map((item) => (
                <Link
                  key={item.page}
                  to={item.page}
                  className="block lg:inline-block text-neutral-900 hover:text-violet-500 dark:text-neutral-100 dark:hover:text-violet-400 transition-colors cursor-pointer font-medium"
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={500}
                  onClick={() => setNavbar(false)}
                >
                  {item.label}
                </Link>
              ))}

              <div className="flex items-center space-x-2 pt-2 md:pt-0">
                <button
                  onClick={toggleLanguage}
                  aria-label={content.nav.toggleLanguageLabel}
                  title={content.nav.toggleLanguageLabel}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-neutral-900 dark:text-neutral-100 px-3 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  <HiGlobeAlt size={18} />
                  <span>{language === "pt" ? "PT → EN" : "EN → PT"}</span>
                </button>

                {currentTheme === "dark" ? (
                  <button
                    onClick={() => setTheme("light")}
                    aria-label={content.nav.toggleThemeLabel}
                    className="bg-slate-100 hover:bg-slate-200 p-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <RiSunLine size={22} color="black" />
                  </button>
                ) : (
                  <button
                    onClick={() => setTheme("dark")}
                    aria-label={content.nav.toggleThemeLabel}
                    className="bg-slate-100 hover:bg-slate-200 p-2 rounded-xl transition-colors cursor-pointer"
                  >
                    <RiMoonFill size={22} color="black" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
