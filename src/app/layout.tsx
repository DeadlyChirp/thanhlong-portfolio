// Locale-scoped layout lives at /app/[locale]/layout.tsx.
// next-intl middleware will redirect "/" to the user's preferred locale.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
