import { BlogHeader } from "@/components/blog-header"
import { BlogCard } from "@/components/blog-card"
import { BlogFooter } from "@/components/blog-footer"

const blogPosts = [
  {
    id: 1,
    title: "秋の味覚を楽しむ、栗ご飯の作り方",
    date: "2024.03.15",
    image: "/chestnut-rice-japanese-autumn-food.jpg",
    category: "料理",
  },
  {
    id: 2,
    title: "子どもと作る週末のおやつ時間",
    date: "2024.03.12",
    image: "/mother-child-baking-cookies-kitchen.jpg",
    category: "子育て",
  },
  {
    id: 3,
    title: "心地よいリビングを作る3つのポイント",
    date: "2024.03.10",
    image: "/cozy-living-room-interior-warm-tones.jpg",
    category: "インテリア",
  },
  {
    id: 4,
    title: "時短でも美味しい！平日の晩ごはん",
    date: "2024.03.08",
    image: "/japanese-dinner-table-healthy-meal.jpg",
    category: "料理",
  },
  {
    id: 5,
    title: "春の新生活、整理整頓のコツ",
    date: "2024.03.05",
    image: "/organized-minimalist-home-storage.jpg",
    category: "暮らし",
  },
  {
    id: 6,
    title: "家族で楽しむ休日の過ごし方",
    date: "2024.03.01",
    image: "/family-picnic-park-spring.jpg",
    category: "子育て",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-serif tracking-wide mb-4 text-balance">
              日々を<span className="text-primary">丁寧に</span>楽しむ
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              暮らしの中の小さな幸せを見つける、主婦のライフスタイルブログ
            </p>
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
