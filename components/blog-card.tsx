import Image from "next/image"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"

interface BlogCardProps {
  id: number
  title: string
  date: string
  image: string
  category: string
}

export function BlogCard({ id, title, date, image, category }: BlogCardProps) {
  return (
    <Link href={`/blog/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50 bg-card">
        <div className="relative aspect-[3/2] overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/90 text-primary-foreground rounded-full backdrop-blur-sm">
              {category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={date}>{date}</time>
          </div>

          <h3 className="text-lg md:text-xl font-medium leading-relaxed text-card-foreground group-hover:text-primary transition-colors text-balance line-clamp-2">
            {title}
          </h3>
        </div>
      </Card>
    </Link>
  )
}
