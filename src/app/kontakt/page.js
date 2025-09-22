"use client"

import { Header } from "@/ui/components/Header"
import KontaktData from "@/ui/components/KontaktData"
import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import GoogleDynamicMaps from "@/ui/components/GoogleDynamicMaps"
import ContactForm from "@/ui/components/ContactForm"
import { useDataContext } from "@/lib/context"

export default function Kontakt() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    content: "",
    name: "",
  })

  const router = useRouter()
  const { contentful } = useDataContext()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (contentful?.team === undefined) {
      router.push("/strona-niedostepna")
    }
  }, [])

  useEffect(() => {
    setIsVisible(true)
  }, [])

  if (contentful?.team === undefined) {
    return null
  }

  return (
    <main>
      <Header title="Kontakt" ariaId="contact-title" />
      <div
        className={`contact-wrapper fade-in-1000 ${isVisible && "make-visible"} bg-white`}
        style={{ minHeight: "calc(100vh - 380px)" }}
      >
        {/* contact data */}
        <section
          className={`contact-section max-w-[760px] px-3 mx-auto mt-8 mb-8`}
        >
          <KontaktData contentful={contentful} />
        </section>

        {/* google maps */}
        <section
          className={`google-maps-section w-full max-w-[760px] min-w-[296px] px-3 mb-24 mx-auto`}
        >
          <h2 className="google-maps-label mb-2 uppercase font-semibold text-xl below-sm:text-center">
            lokalizacja kancelarii
          </h2>
          <p className="sr-only">
            Kancelarie Adwokackie: Adwokat Judyta Ciesielska i Adwokat Katarzyna
            Markiewicz, ul. Franciszkańska 1/1, 62-200 Gniezno.
          </p>
          <GoogleDynamicMaps />
        </section>

        {/* contact form */}
        <section className="contact-form-wrapper flex flex-row w-full pt-8 pb-12 bg-primary-700">
          <ContactForm formData={formData} setFormData={setFormData} />
        </section>
      </div>
    </main>
  )
}
