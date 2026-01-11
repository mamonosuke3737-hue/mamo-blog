import Link from "next/link"
import { Instagram, Twitter, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BlogFooter() {
  return (
    <footer className="bg-accent/30 border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif mb-4 text-accent-foreground">主婦がAIと一緒に副業はじめました</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AIの力を借りて、未経験から始める「Vibe Coding」で新しい働き方を。主婦の挑戦ログ。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 text-accent-foreground">カテゴリー</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  プログラミング
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  副業
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  学習法
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  AI活用
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 text-accent-foreground">フォローする</h4>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
              >
                <Instagram className="h-4 w-4" />
                <span className="sr-only">Instagram</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
              >
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
              >
                <Mail className="h-4 w-4" />
                <span className="sr-only">お問い合わせ</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">© 2025 主婦がAIと一緒に副業はじめました. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
