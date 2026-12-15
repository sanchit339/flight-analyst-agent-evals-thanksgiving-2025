import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try { localStorage.setItem("theme", dark ? "dark" : "light") } catch { /* ignore */ }
  }, [dark])
  return (
    <Button variant="outline" size="icon" aria-label="Toggle dark mode" onClick={() => setDark((d) => !d)}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}
