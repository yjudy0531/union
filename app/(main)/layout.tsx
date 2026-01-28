// TODO: Create main layout component (protected routes)
// - Check authentication status
// - Redirect to login if not authenticated
// - Wrap children with authenticated layout structure
// Note: Header and Footer are already included in root layout

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Add authentication check here
  // TODO: Redirect to login if not authenticated

  return <>{children}</>
}
