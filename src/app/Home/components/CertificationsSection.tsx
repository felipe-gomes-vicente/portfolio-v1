"use client"

import React from "react"
import { HiBadgeCheck } from "react-icons/hi"
import { useLanguage } from "@/app/context/LanguageContext"

const CertificationsSection = () => {
  const { content } = useLanguage()

  return (
    <section id="certifications">
      <div className="my-12 pb-12 md:pt-12 md:pb-24">
        <h2 className="text-center font-bold text-4xl">
          {content.certifications.title}
          <hr className="w-6 h-1 mx-auto my-4 bg-violet-500 border-0 rounded" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
          {content.certifications.items.map((cert) => (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 dark:border-stone-700 bg-white dark:bg-gray-800/60 p-5 shadow-sm hover:border-violet-400 dark:hover:border-violet-500 transition-colors"
            >
              <div className="flex items-start gap-3">
                <HiBadgeCheck
                  size={26}
                  className="text-violet-600 dark:text-violet-400 shrink-0 mt-0.5"
                />
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-stone-700 text-xs text-neutral-600 dark:text-neutral-300 space-y-1">
                <p>
                  <span className="font-semibold">
                    {content.certifications.issuedLabel}:
                  </span>{" "}
                  {cert.date}
                </p>
                {cert.credential ? (
                  <p className="break-all">
                    <span className="font-semibold">
                      {content.certifications.credentialLabel}:
                    </span>{" "}
                    <code className="bg-neutral-100 dark:bg-gray-900 px-1.5 py-0.5 rounded">
                      {cert.credential}
                    </code>
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection
