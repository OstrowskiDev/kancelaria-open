"use client"

import { useDataContext } from "@/lib/context"
import { Header } from "@/ui/components/Header"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function ArticlePage({ params }) {
  const router = useRouter()
  const { contentful } = useDataContext()
  const article = contentful?.articles?.find((a) => a.slug === params.slug)

  useEffect(() => {
    if (!article) {
      router.push("/strona-niedostepna")
    }
  }, [])

  if (!article) {
    return <div>Article not found</div>
  }

  return (
    <main>
      <section className="article-section" aria-labelledby="article-title">
        <Header title="Publikacje" ariaId="article-title" />
        <div className="article-content-container max-w-[900px] px-3 w-full mt-6 mb-10 mx-auto">
          <h2 className="text-3xl font-bold">{article.title}</h2>
          <h3 className="text-gray-700 text-sm uppercase">{article.author}</h3>
          <div
            className="mt-6 text-justify"
            dangerouslySetInnerHTML={{ __html: article.content }}
          ></div>
        </div>
      </section>
    </main>
  )
}
