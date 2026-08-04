import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string
  lastUpdated: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-muted">
      <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
        <Link
          href="/login"
          className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Retour
        </Link>

        <div className="rounded-xl border bg-background p-6 sm:p-10">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Dernière mise à jour : {lastUpdated}</p>

          <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-foreground [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:text-muted-foreground [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-foreground">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}