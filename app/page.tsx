import { BlogHeader } from "@/components/blog-header"
import { BlogCard } from "@/components/blog-card"
import { BlogFooter } from "@/components/blog-footer"

const blogPosts = [
  {
    id: 1,
    title: "AIと一緒にコードを書く「Vibe Coding」とは？",
    date: "2024.03.15",
    image: "/coding-laptop-coffee.png",
    category: "プログラミング",
  },
  {
    id: 2,
    title: "主婦が副業で月5万円稼ぐまでのロードマップ",
    date: "2024.03.12",
    image: "/planning-notebook-calculator.png",
    category: "副業",
  },
  {
    id: 3,
    title: "家事の合間に！スキマ時間で学ぶ効率的学習法",
    date: "2024.03.10",
    image: "/study-time-kitchen-table.png",
    category: "学習法",
  },
  {
    id: 4,
    title: "未経験から始めた私の最初の案件獲得体験記",
    date: "2024.03.08",
    image: "/first-job-celebration.png",
    category: "副業",
  },
  {
    id: 5,
    title: "AIツール活用術：ブログ執筆を自動化しよう",
    date: "2024.03.05",
    image: "/robot-typing-computer.png",
    category: "AI活用",
  },
  {
    id: 6,
    title: "家族との時間を守りながら働くためのルール",
    date: "2024.03.01",
    image: "/family-time-balance.png",
    category: "ライフスタイル",
  },
]

import Image from "next/image"

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-serif tracking-wide mb-4 text-balance">
              主婦 <span className="text-primary">×</span> AI <span className="text-primary">×</span> 副業
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              AIの力を借りて、未経験から始める「Vibe Coding」で新しい働き方を。
            </p>
            <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-vibe-coding.png"
                alt="主婦 × AI × 副業"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} {...post} />
            ))}
          </div>
        </section>
      </main>

      <BlogFooter />
    </div>
  )
}
