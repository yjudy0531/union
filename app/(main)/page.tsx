// This page redirects to the main dashboard
// The actual dashboard is at app/page.tsx
import { redirect } from "next/navigation"

export default function MainPage() {
  redirect("/")
}
