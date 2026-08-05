'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import {
  Atom,
  Cpu,
  FunctionSquare,
  ExternalLink,
  Search,
  LogOut,
  Mail,
  FileX,
  X,
  RotateCcw,
  GraduationCap,
  ChevronDown,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import Link from 'next/link'
import { CircleCheckIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface Document {
  id: string
  title: string
  level: 'PTSI' | 'PT'
  matiere: string
  type: string
  tags: string[]
  file_path: string
  owner: string | null
  created_at: string
}

const matiereConfig: Record<string, { icon: React.ReactNode; bg: string; text: string }> = {
  Mathématiques: {
    icon: <FunctionSquare className="size-4" />,
    bg: 'bg-blue-500/10',
    text: 'text-blue-600 dark:text-blue-400',
  },
  Physique: {
    icon: <Atom className="size-4" />,
    bg: 'bg-violet-500/10',
    text: 'text-violet-600 dark:text-violet-400',
  },
  SI: {
    icon: <Cpu className="size-4" />,
    bg: 'bg-amber-500/10',
    text: 'text-amber-600 dark:text-amber-400',
  },
}

const defaultMatiereCfg = {
  icon: <FunctionSquare className="size-4" />,
  bg: 'bg-muted',
  text: 'text-muted-foreground',
}

const levelDot: Record<string, string> = {
  PTSI: 'bg-emerald-500',
  PT: 'bg-rose-500',
}

const typeDot: Record<string, string> = {
  Cours: 'bg-sky-500',
  TD: 'bg-orange-500',
  DS: 'bg-red-500',
  DM: 'bg-purple-500',
}

const levels = ['PTSI', 'PT']
const matieres = ['Mathématiques', 'Physique', 'SI']
const types = ['Cours', 'TD', 'DS', 'DM']

const sortOptions = [
  { value: 'date-desc', label: 'Plus récents' },
  { value: 'date-asc', label: 'Plus anciens' },
  { value: 'title-asc', label: 'Titre (A-Z)' },
] as const

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Convertit un lien de partage Google Drive (.../file/d/ID/view, ?id=ID, ...)
// en URL d'aperçu Drive : s'affiche inline dans le navigateur (pas de
// téléchargement, pas de redirection vers l'app Google Drive).
function getDriveViewUrl(url: string) {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) ?? url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  const id = match?.[1]
  return id ? `https://drive.google.com/file/d/${id}/preview` : url
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<string | null>(null)
  const [matiere, setMatiere] = useState<string | null>(null)
  const [type, setType] = useState<string | null>(null)
  const [tags, setTags] = useState<string[]>([])
  const [showAllTags, setShowAllTags] = useState(false)
  const [sort, setSort] = useState<(typeof sortOptions)[number]['value']>('date-desc')
  const router = useRouter()

  useEffect(() => {
    const fetchDocs = async () => {
      const { data, error } = await supabase.from('documents').select('*')
      if (error) console.error(error)
      else setDocs(data || [])
      setLoading(false)
    }
    fetchDocs()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const toggleTag = (tag: string) => {
    setTags(prev => (prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]))
  }

  // Un document correspond aux filtres donnés. Chaque filtre est optionnel :
  // on l'omet pour calculer le compte d'une facette "en ignorant sa propre dimension".
  const matchesFilters = (
    d: Document,
    f: { level?: string | null; matiere?: string | null; type?: string | null; tags?: string[]; search?: string }
  ) => {
    if (f.level && d.level !== f.level) return false
    if (f.matiere && d.matiere !== f.matiere) return false
    if (f.type && d.type !== f.type) return false
    if (f.tags && f.tags.length > 0 && !f.tags.every(t => d.tags?.includes(t))) return false
    const q = f.search?.trim().toLowerCase()
    if (q && !d.title.toLowerCase().includes(q) && !d.tags?.join(' ').toLowerCase().includes(q)) return false
    return true
  }

  // Compteurs par facette : pour "Niveau", on applique tous les filtres
  // SAUF le niveau lui-même, afin que le nombre affiché reflète ce que
  // donnerait chaque option compte tenu des autres filtres déjà actifs.
  const counts = useMemo(() => {
    const byLevel: Record<string, number> = {}
    levels.forEach(l => {
      byLevel[l] = docs.filter(d => matchesFilters(d, { matiere, type, tags, search }) && d.level === l).length
    })
    const byMatiere: Record<string, number> = {}
    matieres.forEach(m => {
      byMatiere[m] = docs.filter(d => matchesFilters(d, { level, type, tags, search }) && d.matiere === m).length
    })
    const byType: Record<string, number> = {}
    types.forEach(t => {
      byType[t] = docs.filter(d => matchesFilters(d, { level, matiere, tags, search }) && d.type === t).length
    })
    return { byLevel, byMatiere, byType }
  }, [docs, level, matiere, type, tags, search])

  // Tags disponibles : comptés en tenant compte des autres filtres actifs
  // (niveau, matière, type, recherche, et les AUTRES tags déjà sélectionnés).
  // Un tag à 0 résultat est masqué, sauf s'il est déjà sélectionné (pour
  // pouvoir le désélectionner).
  const allTags = useMemo(() => {
    const tagNames = new Set<string>()
    docs.forEach(d => d.tags?.forEach(t => tagNames.add(t)))
    const result: [string, number][] = []
    tagNames.forEach(tag => {
      const otherSelectedTags = tags.filter(t => t !== tag)
      const count = docs.filter(
        d => matchesFilters(d, { level, matiere, type, tags: otherSelectedTags, search }) && d.tags?.includes(tag)
      ).length
      if (count > 0 || tags.includes(tag)) result.push([tag, count])
    })
    return result.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [docs, level, matiere, type, tags, search])

  const filtered = useMemo(() => {
    const result = docs.filter(d => matchesFilters(d, { level, matiere, type, tags, search }))
    return [...result].sort((a, b) => {
      if (sort === 'title-asc') return a.title.localeCompare(b.title)
      const diff = new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      return sort === 'date-desc' ? diff : -diff
    })
  }, [docs, search, level, matiere, type, tags, sort])

  const hasActiveFilters = !!level || !!matiere || !!type || tags.length > 0 || !!search
  const visibleTagList = showAllTags ? allTags : allTags.slice(0, 8)

  const resetFilters = () => {
    setLevel(null)
    setMatiere(null)
    setType(null)
    setTags([])
    setSearch('')
  }

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarHeader className="px-3 py-3">
          <div className="flex items-center gap-2 px-1">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GraduationCap className="size-4" />
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-sm font-semibold">Cours de Prépa</span>
              <span className="text-xs text-muted-foreground">{docs.length} documents</span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Niveau</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {levels.map(l => (
                  <SidebarMenuItem key={l}>
                    <SidebarMenuButton
                      isActive={level === l}
                      onClick={() => setLevel(prev => (prev === l ? null : l))}
                    >
                      <span className={`size-1.5 shrink-0 rounded-full ${levelDot[l]}`} />
                      {l}
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{counts.byLevel[l] ?? 0}</SidebarMenuBadge>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Matière</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {matieres.map(m => {
                  const cfg = matiereConfig[m] ?? defaultMatiereCfg
                  return (
                    <SidebarMenuItem key={m}>
                      <SidebarMenuButton
                        isActive={matiere === m}
                        onClick={() => setMatiere(prev => (prev === m ? null : m))}
                      >
                        <span className={cfg.text}>{cfg.icon}</span>
                        {m}
                      </SidebarMenuButton>
                      <SidebarMenuBadge>{counts.byMatiere[m] ?? 0}</SidebarMenuBadge>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Type</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {types.map(t => (
                  <SidebarMenuItem key={t}>
                    <SidebarMenuButton
                      isActive={type === t}
                      onClick={() => setType(prev => (prev === t ? null : t))}
                    >
                      <span className={`size-1.5 shrink-0 rounded-full ${typeDot[t]}`} />
                      {t}
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{counts.byType[t] ?? 0}</SidebarMenuBadge>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {allTags.length > 0 && (
            <SidebarGroup>
              <SidebarGroupLabel>Tags</SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="flex flex-wrap gap-1 px-2">
                  {visibleTagList.map(([tag, count]) => {
                    const active = tags.includes(tag)
                    return (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`rounded-md border px-1.5 py-0.5 text-xs transition-colors ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        }`}
                      >
                        {tag}
                        <span className="opacity-60"> {count}</span>
                      </button>
                    )
                  })}
                  {allTags.length > 8 && (
                    <button
                      onClick={() => setShowAllTags(v => !v)}
                      className="flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs text-muted-foreground hover:text-foreground"
                    >
                      {showAllTags ? 'Réduire' : `+${allTags.length - 8}`}
                      <ChevronDown className={`size-3 transition-transform ${showAllTags ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>

        <SidebarSeparator className="mx-0" />
        <SidebarFooter className="gap-1 p-2">
          {hasActiveFilters && (
            <SidebarMenuButton onClick={resetFilters} className="text-muted-foreground">
              <RotateCcw className="size-4" />
              Réinitialiser les filtres
            </SidebarMenuButton>
          )}
          <SidebarMenuButton onClick={handleLogout} className="text-muted-foreground">
            <LogOut className="size-4" />
            Déconnexion
          </SidebarMenuButton>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background/85 px-3 py-2.5 backdrop-blur-sm sm:px-5">
          <SidebarTrigger className="shrink-0" />
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="h-8 border-none bg-muted pl-8 pr-7 shadow-none focus-visible:ring-1"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Effacer la recherche"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <Select value={sort} onValueChange={v => setSort(v as typeof sort)}>
            <SelectTrigger className="h-8 w-auto gap-1.5 border-none bg-muted shadow-none sm:w-44" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {sortOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">

        <Alert className=" border-green-200 bg-green-50 text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-50">
          <CircleCheckIcon />
          <AlertTitle>À ce stade, tous les cours de SI, les DS et DM de Mathématiques ont été importés pour le niveau PTSI.</AlertTitle>
          <AlertDescription>Il manque en SI : les TD, DS, DM, en Mathématiques : Cours, TD, en Physique : tout.</AlertDescription>
        </Alert>
          
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-muted-foreground">
              {loading ? 'Chargement…' : `${filtered.length} document${filtered.length > 1 ? 's' : ''}`}
            </p>
            {hasActiveFilters && !loading && (
              <div className="flex flex-wrap items-center gap-1.5">
                {[level, matiere, type, ...tags].filter(Boolean).map(f => (
                  <span
                    key={f}
                    className="flex items-center gap-1 rounded-md bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground"
                  >
                    {f}
                  </span>
                ))}
                <button
                  onClick={resetFilters}
                  className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                >
                  Tout effacer
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="gap-3 rounded-lg p-3.5 shadow-none">
                  <div className="flex items-start gap-3">
                    <Skeleton className="size-8 shrink-0 rounded-md" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <Empty className="rounded-xl border bg-background py-16">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FileX />
                </EmptyMedia>
                <EmptyTitle>Aucun document</EmptyTitle>
                <EmptyDescription>
                  {hasActiveFilters
                    ? 'Aucun document ne correspond à ces filtres. Essayez de les réinitialiser.'
                    : "Si vous pensez qu'il s'agit d'un problème, contactez l'administrateur."}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                {hasActiveFilters ? (
                  <Button variant="outline" onClick={resetFilters}>
                    <RotateCcw className="size-4 mr-2" />
                    Réinitialiser les filtres
                  </Button>
                ) : (
                  <Button variant="outline" asChild>
                    <Link href="mailto:mathis.follin@free.fr">
                      <Mail className="size-4 mr-2" />
                      Contact
                    </Link>
                  </Button>
                )}
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map(doc => {
                const cfg = matiereConfig[doc.matiere] ?? defaultMatiereCfg
                const visibleTags = doc.tags?.slice(0, 6) ?? []
                const extraTags = (doc.tags?.length ?? 0) - visibleTags.length

                return (
                  <a key={doc.id} href={getDriveViewUrl(doc.file_path)} target="_blank" rel="noopener noreferrer" className="group block">
                    <Card className="h-full gap-2.5 rounded-lg border-border/60 p-3.5 shadow-none transition-colors hover:border-foreground/25 hover:bg-accent/40">
                      <div className="flex items-start gap-3">
                        <div className={`flex size-8 shrink-0 items-center justify-center rounded-md ${cfg.bg} ${cfg.text}`}>
                          {cfg.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm font-medium leading-snug">{doc.title}</p>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                            {doc.matiere}
                            <span className="text-border">·</span>
                            <span className={`size-1.5 rounded-full ${levelDot[doc.level] ?? 'bg-muted-foreground'}`} />
                            {doc.level}
                            <span className="text-border">·</span>
                            <span className={`size-1.5 rounded-full ${typeDot[doc.type] ?? 'bg-muted-foreground'}`} />
                            {doc.type}
                            <span className="text-border">·</span>
                            {formatDate(doc.created_at)}
                          </div>
                        </div>
                        <ExternalLink className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>

                      {visibleTags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1 pl-11">
                          {visibleTags.map(tag => (
                            <span key={tag} className="rounded-md border border-border/70 px-1.5 py-0.5 text-[11px] text-muted-foreground">
                              {tag}
                            </span>
                          ))}
                          {extraTags > 0 && (
                            <span className="text-[11px] text-muted-foreground">+{extraTags}</span>
                          )}
                        </div>
                      )}
                    </Card>
                  </a>
                )
              })}
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}