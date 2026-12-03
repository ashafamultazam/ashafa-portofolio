// Registri ikon SVG (lucide). Data di portfolio.js cukup menulis kuncinya, mis. icon: 'briefcase'.
// Menggantikan emoji supaya tampilan konsisten di semua perangkat dan bisa diwarnai mengikuti tema.
import {
  Award, BadgeCheck, BarChart3, BookOpen, Briefcase, Building2, Cloud, Database,
  GraduationCap, Settings2, ShoppingCart, Trophy, Users,
} from 'lucide-react'

export const ICONS = {
  award: Award,
  badge: BadgeCheck,
  book: BookOpen,
  briefcase: Briefcase,
  building: Building2,
  chart: BarChart3,
  cart: ShoppingCart,
  cloud: Cloud,
  database: Database,
  graduation: GraduationCap,
  settings: Settings2,
  trophy: Trophy,
  users: Users,
}

export const getIcon = (key, fallback = Award) => ICONS[key] || fallback
