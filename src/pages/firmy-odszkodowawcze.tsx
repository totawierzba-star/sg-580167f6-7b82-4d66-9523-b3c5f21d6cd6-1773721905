import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createFAQSchema, createBreadcrumbSchema, createOrganizationSchema } from "@/components/JsonLd";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, Building2, Star, Shield, CheckCircle2, ChevronDown, Scale, Clock } from "lucide-react";
import Link from "next/link";

export default function FirmyOdszkodowawcze() {
  const articleSchema = createArticleSchema({
    headline: "Firmy odzyskujące odszkodowania za loty – jak naprawdę wygląda ten rynek w 2026 roku",
    description: "Analiza rynku firm odzyskujących odszkodowania lotnicze w Europie. Dowiedz się, jak działają platformy rekompensacyjne i czym się różnią.",
    datePublished: "2026-01-09",
    dateModified: "2026-01-09",
    url: "https://rekompensatalot.info/firmy-odszkodowawcze"
  });

  const mainPlayers = [
    {
      icon: Building2,
      title: "Duże międzynarodowe platformy",
      description: "AirHelp, Skycop, AirCashBack – działają globalnie, obsługują miliony spraw rocznie"
    },
    {
      icon: Shield,
      title: "Lokalne firmy specjalistyczne",
      description: "Skupiają się na konkretnych rynkach, oferują bardziej indywidualne podejście"
    },
    {
      icon: Scale,
      title: "Kancelarie prawne",
      description: "Tradycyjne kancelarie obsługujące sprawy lotnicze jako część szerszej praktyki"
    }
  ];

  const checkPoints = [
    "Czy firma działa w UE i zna lokalne przepisy",
    "Czy pobiera opłaty tylko po sukcesie (success fee)",
    "Czy jasno komunikuje zasady współpracy",
    "Czy ma realne zaplecze prawne i doświadczenie",
    "Jaka jest wysokość prowizji i dodatkowe koszty",
    "Jak długo trwa średni proces odzyskiwania pieniędzy"
  ];

  const differences = [
    { factor: "Prowizja", range: "20-35% od odzyskanej kwoty" },
    { factor: "Czas obsługi", range: "Od kilku tygodni do kilku miesięcy" },
    { factor: "Komunikacja", range: "Od automatycznej do indywidualnej" },
    { factor: "Skuteczność", range: "Zależy od doświadczenia i zasobów" }
  ];

  return (
    <>
      <SEO
        title="Firmy Odzyskujące Odszkodowania za Loty – Analiza Rynku 2026"
        description="Jak działają firmy odzyskujące rekompensaty lotnicze? Przegląd rynku platform odszkodowawczych w Europie. Dowiedz się, na co zwrócić uwagę przy wyborze firmy."
      />
      <JsonLd data={createOrganizationSchema()} />
      <JsonLd data={articleSchema} />
      
      <main className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="container py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plane className="w-8 h-8 text-aviation-blue" />
                <h1 className="text-2xl md:text-3xl font-bold">RekompensataLot.info</h1>
              </div>
              <nav className="hidden md:flex gap-6 items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Anulowanie
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowany-lot" className="cursor-pointer">
                        Anulowany Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowanie-lotu" className="cursor-pointer">
                        Anulowanie Lotu
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-anulowany" className="cursor-pointer">
                        Lot Anulowany
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Przesunięcie
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przesuniety" className="cursor-pointer">
                        Lot Przesunięty
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zmiana-godziny-odlotu" className="cursor-pointer">
                        Zmiana Godziny Odlotu
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przelozony" className="cursor-pointer">
                        Lot Przełożony
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Odszkodowania
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/odszkodowanie-za-lot" className="cursor-pointer">
                        Odszkodowanie za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/rekompensata-za-lot" className="cursor-pointer">
                        Rekompensata za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zwrot-za-lot" className="cursor-pointer">
                        Zwrot za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/paraliz-lotniska-amsterdam" className="cursor-pointer">
                        Paraliż Amsterdam
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Firmy
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/firmy-odszkodowawcze" className="cursor-pointer">
                        Firmy Odszkodowawcze
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/porownanie-firm-odszkodowawczych" className="cursor-pointer">
                        Porównanie Firm
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dlaczego-linie-odrzucaja-wnioski" className="cursor-pointer">
                        Dlaczego Linie Odrzucają Wnioski
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
              <MobileMenu />
            </div>
          </div>
        </header>

        {/* Article Hero */}
        <section className="aviation-gradient text-white py-16 md:py-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-sm text-white/80 mb-4">Analiza rynku • 9 stycznia 2026</div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                Firmy odzyskujące odszkodowania za loty – jak naprawdę wygląda ten rynek w 2026 roku
              </h2>
              <p className="text-xl text-white/90">
                Analiza europejskiego rynku firm specjalizujących się w odzyskiwaniu rekompensat lotniczych dla pasażerów.
              </p>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Introduction */}
              <div className="content-prose space-y-4">
                <p>
                  Jeszcze kilka lat temu pasażerowie, których lot został odwołany lub znacząco opóźniony, byli zdani wyłącznie na siebie. Procedury reklamacyjne były skomplikowane, a linie lotnicze często skutecznie zniechęcały do dalszego dochodzenia roszczeń.
                </p>
                <p>
                  Dziś sytuacja wygląda inaczej. W Europie działa coraz więcej wyspecjalizowanych firm, które przejmują cały proces odzyskiwania pieniędzy w imieniu pasażera.
                </p>
                <p className="font-semibold">
                  To, co kiedyś było domeną kancelarii prawnych, stało się dostępne dla zwykłych podróżnych.
                </p>
              </div>

              {/* How They Work */}
              <section className="bg-muted/30 p-8 rounded-lg space-y-4">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Clock className="w-6 h-6 text-aviation-blue" />
                  Jak działają firmy odszkodowawcze
                </h3>
                <p className="content-prose">Model działania takich platform jest podobny:</p>
                <ol className="space-y-3 list-decimal list-inside content-prose">
                  <li>Pasażer podaje numer lotu i podstawowe dane.</li>
                  <li>System sprawdza, czy lot kwalifikuje się do rekompensaty.</li>
                  <li>Firma kontaktuje się z linią lotniczą.</li>
                  <li>Jeśli trzeba – kieruje sprawę dalej.</li>
                  <li>Po wypłacie pobiera prowizję (success fee).</li>
                </ol>
                <div className="mt-6 space-y-2">
                  <p className="font-semibold">Dla pasażera oznacza to:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>brak kosztów początkowych,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>brak ryzyka,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>oszczędność czasu.</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Market Players */}
              <section className="space-y-6">
                <h3 className="text-2xl font-bold">Najważniejsi gracze w Europie</h3>
                <div className="content-prose space-y-4">
                  <p>
                    Na rynku funkcjonują zarówno duże, międzynarodowe firmy, jak i mniejsze podmioty działające lokalnie.
                  </p>
                  <p>Do najbardziej rozpoznawalnych należą:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-aviation-blue">•</span>
                      <span>AirHelp,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-aviation-blue">•</span>
                      <span>Skycop,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-aviation-blue">•</span>
                      <span>AirCashBack,</span>
                    </li>
                  </ul>
                  <p>
                    ale w ostatnich latach pojawiły się także młodsze platformy, które skupiają się na bardziej nowoczesnej obsłudze i lokalnych rynkach.
                  </p>
                  <p>
                    Jednym z takich graczy jest <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">ClaimWinger</a> – firma działająca w Polsce i koncentrująca się na uproszczeniu całego procesu dla pasażera.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  {mainPlayers.map((player, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <player.icon className="w-10 h-10 text-aviation-blue mb-2" />
                        <CardTitle className="text-lg">{player.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{player.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Differences */}
              <section className="space-y-6">
                <h3 className="text-2xl font-bold">Czym różnią się poszczególne firmy</h3>
                <p className="content-prose">
                  Choć model biznesowy jest podobny, różnice są znaczące:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  {differences.map((item, index) => (
                    <Card key={index}>
                      <CardContent className="pt-6">
                        <div className="font-semibold text-aviation-blue mb-2">{item.factor}</div>
                        <div className="text-sm text-muted-foreground">{item.range}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <p className="content-prose mt-6">
                  Duże platformy często działają bardzo masowo, natomiast mniejsze firmy mogą zaoferować bardziej indywidualne podejście – co dla wielu pasażerów ma kluczowe znaczenie.
                </p>
              </section>

              {/* What to Check */}
              <section className="bg-muted/30 p-8 rounded-lg space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Shield className="w-6 h-6 text-aviation-blue" />
                  Co powinien sprawdzić pasażer przed wyborem firmy
                </h3>
                <p className="content-prose">
                  Zanim powierzysz komuś swoją sprawę, warto zwrócić uwagę na:
                </p>
                <ul className="space-y-3">
                  {checkPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                      <span className="content-prose">{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="content-prose font-semibold mt-6">
                  Rynek dojrzewa, a pasażerowie mają coraz więcej narzędzi, by dochodzić swoich praw.
                </p>
              </section>

              {/* Summary */}
              <section className="space-y-4">
                <h3 className="text-2xl font-bold">Podsumowanie</h3>
                <div className="content-prose space-y-4">
                  <p>
                    Firmy odzyskujące odszkodowania stały się stałym elementem rynku lotniczego w Europie. Dla wielu pasażerów są dziś jedynym realnym sposobem, by odzyskać pieniądze za zakłócone podróże.
                  </p>
                  <p>
                    Niezależnie od tego, czy ktoś wybierze dużą, międzynarodową platformę, czy mniejszą firmę taką jak ClaimWinger, najważniejsze jest jedno: <strong>pasażerowie przestali być bezbronni wobec linii lotniczych</strong>.
                  </p>
                </div>
              </section>

              {/* Related Articles */}
              <section className="pt-8 border-t border-border">
                <h2 className="text-2xl font-bold mb-6">Powiązane artykuły</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <Link href="/porownanie-firm-odszkodowawczych" className="group">
                    <Card className="h-full transition-all hover:shadow-lg hover:border-primary">
                      <CardHeader>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          Porównanie firm odszkodowawczych
                        </CardTitle>
                        <CardDescription>
                          Test mystery shopper: ClaimWinger vs AirHelp, Skycop, DelayFix
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>

                  <Link href="/dlaczego-linie-odrzucaja-wnioski" className="group">
                    <Card className="h-full transition-all hover:shadow-lg hover:border-primary">
                      <CardHeader>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          Dlaczego linie odrzucają wnioski
                        </CardTitle>
                        <CardDescription>
                          Poznaj powody automatycznych odmów i jak je skutecznie wygrać
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>

                  <Link href="/paraliz-lotniska-amsterdam" className="group">
                    <Card className="h-full transition-all hover:shadow-lg hover:border-primary">
                      <CardHeader>
                        <CardTitle className="group-hover:text-primary transition-colors">
                          Paraliż Lotniska Amsterdam
                        </CardTitle>
                        <CardDescription>
                          Chaos na Schiphol - prawa pasażerów i rekompensaty
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="border-t border-border py-12 bg-card">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Plane className="w-6 h-6 text-aviation-blue" />
                  <span className="font-bold text-lg">RekompensataLot.info</span>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Portal informacyjny poświęcony prawom pasażerów lotniczych w Polsce.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Sytuacje</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/anulowany-lot" className="text-muted-foreground hover:text-primary transition-colors">
                      Anulowany lot
                    </Link>
                  </li>
                  <li>
                    <Link href="/lot-przesuniety" className="text-muted-foreground hover:text-primary transition-colors">
                      Lot przesunięty
                    </Link>
                  </li>
                  <li>
                    <Link href="/zmiana-godziny-odlotu" className="text-muted-foreground hover:text-primary transition-colors">
                      Zmiana godziny odlotu
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Poradniki</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><Link href="/odszkodowanie-za-lot" className="hover:text-foreground transition-colors">Odszkodowanie za lot</Link></li>
                  <li><Link href="/rekompensata-za-lot" className="hover:text-foreground transition-colors">Rekompensata za lot</Link></li>
                  <li><Link href="/zwrot-za-lot" className="hover:text-foreground transition-colors">Zwrot za lot</Link></li>
                  <li><Link href="/firmy-odszkodowawcze" className="hover:text-foreground transition-colors">Firmy odszkodowawcze</Link></li>
                  <li><Link href="/porownanie-firm-odszkodowawczych" className="hover:text-foreground transition-colors">Porównanie firm</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              <p>© 2026 RekompensataLot.info. Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}