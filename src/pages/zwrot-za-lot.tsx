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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown, FileCheck } from "lucide-react";
import Link from "next/link";

export default function ZwrotZaLot() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Zwrot za Lot – Jak Uzyskać Pieniądze od Linii Lotniczej",
    description: "Przewodnik po procedurze otrzymania zwrotu za niewykorzystany lot oraz odszkodowania za zakłócenia. Poznaj swoje prawa.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/zwrot-za-lot"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Czym różni się zwrot od rekompensaty?",
      answer: "Zwrot to oddanie pieniędzy za niewykorzystany bilet. Rekompensata to dodatkowe odszkodowanie (250-600 EUR) za niedogodności. W niektórych przypadkach możesz otrzymać jedno, drugie lub oba."
    },
    {
      question: "Ile czasu mam na zgłoszenie zwrotu?",
      answer: "W Polsce masz 3 lata od daty lotu na zgłoszenie roszczenia o zwrot kosztów biletu i rekompensatę finansową."
    }
  ]);

  return (
    <>
      <SEO 
        title="Zwrot za Lot – Pieniądze od Linii Lotniczej | RekompensataLot.info"
        description="Dowiedz się, jak skutecznie uzyskać zwrot za lot od przewoźnika. Procedura, terminy i kwoty odszkodowania – kompletny przewodnik."
        url="https://rekompensatalot.info/zwrot-za-lot"
      />
      <JsonLd data={organizationSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      
      <main className="min-h-screen bg-background">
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

        <section className="aviation-gradient text-white py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Zwrot za Lot – <br />
                Odzyskaj Pieniądze od Linii
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Kompleksowy przewodnik po odzyskiwaniu pieniędzy od przewoźników lotniczych. 
                Poznaj wszystkie dostępne opcje i najskuteczniejsze strategie.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Rodzaje Zwrotów od Linii Lotniczych</h2>
                <div className="content-prose space-y-4 mb-6">
                  <p>
                    Kiedy mówimy o "zwrocie za lot", może to oznaczać różne typy rekompensaty. 
                    Ważne jest rozróżnienie między zwrotem kosztów biletu a odszkodowaniem finansowym 
                    za niedogodności.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-2 border-aviation-blue/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Euro className="w-6 h-6 text-aviation-blue" />
                        Zwrot Kosztów Biletu
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Pełny zwrot ceny zapłaconej za bilet, gdy:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span><Link href="/anulowany-lot" className="text-aviation-blue hover:underline">Lot został anulowany</Link> i nie chcesz alternatywnego przelotu</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Znaczna <Link href="/zmiana-godziny-odlotu" className="text-aviation-blue hover:underline">zmiana godziny odlotu</Link> uniemożliwia podróż</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Linia nie dotrzymała umowy przewozu</span>
                        </li>
                      </ul>
                      <p className="text-xs text-muted-foreground mt-3">
                        Zwrot musi nastąpić w ciągu 7 dni w formie pieniężnej (chyba że pasażer zgodzi się na voucher)
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-gold-accent">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Euro className="w-6 h-6 text-gold-accent" />
                        Rekompensata Finansowa
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Dodatkowe <Link href="/odszkodowanie-za-lot" className="text-aviation-blue hover:underline">odszkodowanie</Link> 250-600 EUR za niedogodności:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                          <span>Anulowanie bez odpowiedniego powiadomienia</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                          <span>Znaczne opóźnienie dotarcia do celu (3+ godziny)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                          <span><Link href="/lot-przesuniety" className="text-aviation-blue hover:underline">Przesunięcie lotu</Link> powodujące duże opóźnienie</span>
                        </li>
                      </ul>
                      <p className="text-xs text-muted-foreground mt-3">
                        Kwota niezależna od ceny biletu - przysługuje nawet przy lotach promocyjnych
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-aviation-light to-blue-50 dark:from-aviation-light/20 dark:to-blue-950/20">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <AlertCircle className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold text-center">Ważne: Możesz Otrzymać Oba Zwroty!</h3>
                    <p className="content-prose text-center">
                      Zwrot kosztów biletu i rekompensata finansowa to DWA ODDZIELNE prawa. 
                      Otrzymanie jednego nie wyklucza drugiego. Jeśli lot został anulowany, 
                      możesz otrzymać zarówno pełny zwrot za bilet, JAK I odszkodowanie 250-600 EUR.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Jak Skutecznie Otrzymać Pieniądze?</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Strategia 1: Bezpośredni Kontakt z Linią</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 text-sm">
                        <p>
                          Możesz samodzielnie skontaktować się z przewoźnikiem i złożyć reklamację. 
                          Ta metoda jest bezpłatna, ale wymaga czasu i cierpliwości.
                        </p>
                        
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Zalety:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Brak prowizji - otrzymujesz 100% kwoty</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Pełna kontrola nad procesem</span>
                            </li>
                          </ul>
                        </div>

                        <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                          <h4 className="font-semibold mb-2 text-red-800 dark:text-red-400">Wady:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>Linie często odmawiają w pierwszej kolejności</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>Proces może trwać miesiące</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>Wymaga znajomości przepisów i wytrwałości</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>W przypadku sporu - konieczność działań prawnych na własną rękę</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-gold-accent">
                    <CardHeader>
                      <CardTitle>Strategia 2: Z Pomocą Specjalistów (Zalecane)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 text-sm">
                        <p>
                          Skorzystanie z <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">wyspecjalizowanych firm</a> zajmujących 
                          się dochodzeniem roszczeń od przewoźników. Płacisz prowizję tylko w przypadku sukcesu.
                        </p>
                        
                        <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                          <h4 className="font-semibold mb-2 text-green-800 dark:text-green-400">Zalety:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Wysoki wskaźnik sukcesu (80-90% spraw kończy się pozytywnie)</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Oszczędność czasu - eksperci załatwiają wszystko za Ciebie</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Płatność tylko przy sukcesie - brak ryzyka finansowego</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>W razie sporu - reprezentacja prawna włączona</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>Szybsza realizacja (średnio 8-12 tygodni vs 6+ miesięcy samodzielnie)</span>
                            </li>
                          </ul>
                        </div>

                        <div className="bg-aviation-light p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Wady:</h4>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                              <span>Prowizja 25-35% od otrzymanej kwoty (ale nadal otrzymujesz 400-450 EUR netto przy rekompensacie 600 EUR)</span>
                            </li>
                          </ul>
                        </div>

                        <div className="bg-gold-accent/10 p-4 rounded-lg border border-gold-accent">
                          <p className="font-semibold text-center">
                            <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline">
                              Sprawdź swoją sprawę bezpłatnie
                            </a> – dowiesz się w 2 minuty, czy przysługuje Ci zwrot i ile dokładnie możesz otrzymać.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Proces Krok po Kroku</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">1</div>
                        <CardTitle>Zbierz Dokumentację</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">Podstawowe dokumenty potrzebne do zgłoszenia:</p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <FileCheck className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Potwierdzenie rezerwacji z numerem lotu i datą</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileCheck className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Karta pokładowa (jeśli lot się odbył)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileCheck className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Powiadomienia od linii o problemach (email, SMS)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileCheck className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Zdjęcia tablic informacyjnych z lotniska (opcjonalne, ale pomocne)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">2</div>
                        <CardTitle>Zweryfikuj Swoje Uprawnienia</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Przed rozpoczęciem procedury warto sprawdzić, czy Twoja sytuacja faktycznie 
                        kwalifikuje się do zwrotu. Możesz to zrobić <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">bezpłatnie online</a> – 
                        system automatycznie oceni Twoje szanse i powie, ile pieniędzy możesz otrzymać.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">3</div>
                        <CardTitle>Złóż Wniosek</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Zdecyduj, czy chcesz działać samodzielnie, czy skorzystać z pomocy ekspertów:
                      </p>
                      <div className="grid md:grid-cols-2 gap-3 text-sm">
                        <div className="bg-aviation-light p-3 rounded-lg">
                          <p className="font-semibold mb-1">Samodzielnie:</p>
                          <p className="text-muted-foreground">
                            Napisz do przewoźnika, podając szczegóły lotu i żądając rekompensaty 
                            zgodnie z Rozporządzeniem UE 261/2004
                          </p>
                        </div>
                        <div className="bg-gold-accent/10 p-3 rounded-lg border border-gold-accent">
                          <p className="font-semibold mb-1">Z ekspertami:</p>
                          <p className="text-muted-foreground">
                            <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Wypełnij prosty formularz online</a> – 
                            eksperci przejmą całą sprawę i będą regularnie informować o postępach
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">4</div>
                        <CardTitle>Otrzymaj Pieniądze</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Po pomyślnym rozpatrzeniu sprawy, pieniądze zostaną przelane na Twoje konto. 
                        Czas oczekiwania: 8-16 tygodni z pomocą ekspertów, 3-12 miesięcy samodzielnie 
                        (zależnie od współpracy przewoźnika).
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Najczęstsze Pytania</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę otrzymać zwrot za lot sprzed roku?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK! W Polsce masz 3 lata od daty lotu na zgłoszenie roszczenia. Nawet jeśli 
                        problem z lotem miał miejsce dawno temu, nadal możesz <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">uzyskać rekompensatę</Link>. 
                        Wiele osób nie wie o swoich prawach od razu, więc ten długi termin jest bardzo korzystny.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia oferuje mi voucher zamiast pieniędzy?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        NIE MUSISZ przyjmować vouchera! Przewoźnicy często próbują przekonać pasażerów 
                        do voucherów, bo są dla nich korzystniejsze (wielu ludzi ich nie wykorzysta). 
                        Masz prawo żądać zwrotu w formie pieniężnej na konto bankowe. <strong>Zawsze 
                        wybieraj pieniądze</strong> – voucher traci ważność, podlega ograniczeniom 
                        i nie ma gwarancji, że kiedykolwiek z niego skorzystasz.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy koszt korzystania z ekspertów jest opłacalny?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Zdecydowanie TAK w większości przypadków. Prowizja 25-35% oznacza, że przy 
                        rekompensacie 600 EUR otrzymasz 400-450 EUR netto. Samodzielnie możesz czekać 
                        pół roku i ostatecznie się poddać po kolejnej odmowie linii. Eksperci mają 
                        wskaźnik sukcesu 80-90% i średni czas realizacji 8-12 tygodni. 
                        <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold ml-1">Sprawdź bezpłatnie swoją sprawę</a> – 
                        decyzję podejmiesz znając wszystkie szczegóły.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia odmówi wypłaty mimo że mam rację?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Jeśli działasz samodzielnie, będziesz musiał rozważyć drogę sądową (koszty, 
                        czas, niepewność wyniku). Jeśli korzystasz z <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">ekspertów</a>, 
                        oni przejmują sprawę do sądu - reprezentacja prawna jest wliczona w prowizję, 
                        więc nadal płacisz tylko w przypadku sukcesu. To główna przewaga korzystania 
                        z profesjonalnej pomocy.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8 text-center space-y-4">
                  <Euro className="w-12 h-12 text-gold-accent mx-auto" />
                  <h3 className="text-2xl font-bold">Nie Pozwól Linii Zatrzymać Twoich Pieniędzy</h3>
                  <p className="content-prose">
                    Tysiące Polaków rocznie rezygnuje ze swoich praw, bo wydaje im się, że proces 
                    jest skomplikowany lub czasochłonny. Nie bądź jednym z nich. Sprawdź swoją sprawę 
                    w 2 minuty i dowiedz się, ile pieniędzy czeka na Ciebie.
                  </p>
                  <Button size="lg" className="aviation-gradient text-white">
                    <a href="https://claimwinger.com" target="_blank" rel="noopener">
                      Rozpocznij procedurę zwrotu
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Powiązane Tematy</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/odszkodowanie-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Odszkodowanie za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Kompleksowy przewodnik po rekompensatach dla pasażerów
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/anulowanie-lotu">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowanie Lotu</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Prawa pasażera przy anulowaniu przez przewoźnika
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/lot-przesuniety">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Lot Przesunięty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Co zrobić gdy przewoźnik zmienia termin przelotu
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        <footer className="border-t border-border py-12 bg-card">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <Link href="/" className="flex items-center gap-2 justify-center mb-4">
                <Plane className="w-6 h-6 text-aviation-blue" />
                <span className="font-bold text-lg">RekompensataLot.info</span>
              </Link>
              <p className="text-sm text-muted-foreground mb-6">
                Portal informacyjny poświęcony prawom pasażerów lotniczych w Polsce
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
                <Link href="/anulowany-lot" className="hover:text-primary transition-colors">Anulowany Lot</Link>
                <Link href="/lot-przesuniety" className="hover:text-primary transition-colors">Lot Przesunięty</Link>
                <Link href="/porownanie-firm-odszkodowawczych" className="hover:text-primary transition-colors">Porównanie Firm</Link>
              </div>
              <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
                <p>© 2026 RekompensataLot.info. Wszelkie prawa zastrzeżone.</p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}