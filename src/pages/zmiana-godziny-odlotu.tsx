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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown, Calendar, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function ZmianaGodzinyOdlotu() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Zmiana Godziny Odlotu – Twoje Prawa i Rekompensata",
    description: "Co zrobić gdy linia lotnicza zmienia godzinę odlotu? Poznaj swoje prawa do odszkodowania i procedurę dochodzenia roszczeń.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/zmiana-godziny-odlotu"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Czy za zmianę godziny odlotu należy mi się rekompensata?",
      answer: "Tak, jeśli zmiana spowodowała znaczne opóźnienie w dotarciu do celu (2+ godziny dla lotów krótkich, 3+ dla średnich, 4+ dla długich), przysługuje Ci odszkodowanie od 250 do 600 EUR."
    },
    {
      question: "Jak duża zmiana godziny uprawnia do odszkodowania?",
      answer: "Kluczowe jest opóźnienie w dotarciu do miejsca docelowego, nie sama zmiana godziny. Jeśli z powodu zmiany dotrzesz znacznie później niż pierwotnie planowano, masz prawo do rekompensaty."
    }
  ]);

  return (
    <>
      <SEO 
        title="Zmiana Godziny Odlotu – Odszkodowanie do 600 EUR | RekompensataLot.info"
        description="Linia lotnicza zmieniła godzinę Twojego lotu? Sprawdź, czy przysługuje Ci rekompensata finansowa. Poznaj swoje prawa pasażera."
        url="https://rekompensatalot.info/zmiana-godziny-odlotu"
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
                Zmiana Godziny Odlotu – <br />
                Kiedy Przysługuje Odszkodowanie?
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Przewoźnik zmienił godzinę Twojego lotu? Poznaj swoje prawa pasażera 
                i dowiedz się, jak otrzymać rekompensatę finansową.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Czym Jest Zmiana Godziny Odlotu?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Zmiana godziny odlotu to sytuacja, w której linia lotnicza jednostronnie modyfikuje 
                    planowany czas startu samolotu. Może to oznaczać zarówno przesunięcie lotu na wcześniejszą 
                    godzinę, jak i jego przeniesienie na późniejszy termin tego samego dnia lub inny dzień.
                  </p>
                  <p>
                    Ważne: Zmiana godziny odlotu różni się od <Link href="/anulowany-lot" className="text-aviation-blue hover:underline">anulowania lotu</Link> – 
                    w tym przypadku lot nadal się odbędzie, ale w innym czasie niż pierwotnie zaplanowano. 
                    Jednak skutki dla pasażera mogą być podobnie dotkliwe.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Clock className="w-8 h-8 text-aviation-blue" />
                    Kiedy Zmiana Daje Prawo do Rekompensaty?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="content-prose">
                      Nie każda zmiana godziny odlotu uprawnia do otrzymania pieniędzy od linii lotniczej. 
                      Kluczowe znaczenie ma:
                    </p>
                    
                    <div className="bg-aviation-light p-6 rounded-lg">
                      <h3 className="font-bold text-lg mb-4">Warunki Otrzymania Odszkodowania:</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>
                            <strong>Czas powiadomienia:</strong> Zostałeś poinformowany o zmianie mniej niż 14 dni przed planowanym odlotem
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>
                            <strong>Skala zmiany:</strong> Nowa godzina powoduje znaczne opóźnienie dotarcia do celu (3+ godziny)
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>
                            <strong>Przyczyna:</strong> Zmiana nie była spowodowana nadzwyczajnymi okolicznościami
                          </span>
                        </li>
                      </ul>
                    </div>

                    <p className="content-prose">
                      Jeśli twoja sytuacja spełnia te warunki, możesz <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić swoją sprawę</a> i 
                      dowiedzieć się, ile dokładnie pieniędzy przysługuje Ci od przewoźnika.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Ile Możesz Otrzymać za Zmianę Godziny?</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    Wysokość <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">rekompensaty finansowej</Link> zależy 
                    od długości planowanego przelotu, nie od ceny biletu:
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">250 €</div>
                        <CardTitle>Krótkie Trasy</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">Do 1500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Londyn<br />
                          Kraków - Berlin<br />
                          Gdańsk - Amsterdam
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-gold-accent">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">400 €</div>
                        <CardTitle>Średnie Trasy</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">1500-3500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Barcelona<br />
                          Kraków - Ateny<br />
                          Poznań - Lizbona
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">600 €</div>
                        <CardTitle>Długie Trasy</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">Powyżej 3500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Nowy Jork<br />
                          Kraków - Dubai<br />
                          Gdańsk - Singapur
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Typowe Scenariusze Zmiany Godziny</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-6 h-6 text-aviation-blue" />
                        Przesunięcie na Wcześniejszą Godzinę
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>
                          Linia lotnicza poinformowała Cię, że lot odjedzie 4 godziny wcześniej niż planowano. 
                          To może całkowicie zburzyć Twoje plany podróży.
                        </p>
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <p className="font-semibold mb-2">Twoje prawa:</p>
                          <ul className="space-y-2">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Możesz odmówić lotu i żądać pełnego zwrotu kosztów biletu</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Jeśli lot był mniej niż 14 dni - rekompensata może przysługiwać</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Przewoźnik musi zaproponować alternatywne rozwiązanie</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="w-6 h-6 text-aviation-blue" />
                        Przesunięcie na Późniejszą Godzinę
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>
                          Najbardziej powszechny scenariusz - przewoźnik opóźnia lot o kilka godzin, 
                          czasem nawet przenosząc go na następny dzień.
                        </p>
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <p className="font-semibold mb-2">Kiedy przysługuje rekompensata:</p>
                          <ul className="space-y-2">
                            <li className="flex items-start gap-2">
                              <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                              <span>Przesunięcie o 3+ godziny daje prawo do <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">odszkodowania</a></span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                              <span>Powiadomienie krótsze niż 14 dni wzmacnia Twoje roszczenie</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                              <span>Przeniesienie na inny dzień prawie zawsze kwalifikuje do wypłaty</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-6 h-6 text-amber-600" />
                        Seria Zmian Godziny
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>
                          Niektóre linie lotnicze wielokrotnie zmieniają godzinę tego samego lotu, 
                          powodując frustrację i niepewność u pasażerów.
                        </p>
                        <p className="font-semibold text-aviation-blue">
                          Każda zmiana jest oceniana oddzielnie. Jeśli ostateczna zmiana skutkuje 
                          znacznym opóźnieniem dotarcia do celu, <Link href="/zwrot-za-lot" className="underline">rekompensata przysługuje</Link> bez 
                          względu na wcześniejsze modyfikacje.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-blue-50 to-aviation-light dark:from-blue-950/20 dark:to-aviation-light/20">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-center">Procedura Postępowania</h3>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">1</div>
                        <h4 className="font-semibold mb-2">Dokumentacja</h4>
                        <p className="text-sm text-muted-foreground">
                          Zapisz wszystkie powiadomienia o zmianie godziny
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">2</div>
                        <h4 className="font-semibold mb-2">Weryfikacja</h4>
                        <p className="text-sm text-muted-foreground">
                          Sprawdź, czy kwalifikujesz się do rekompensaty
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">3</div>
                        <h4 className="font-semibold mb-2">Złożenie wniosku</h4>
                        <p className="text-sm text-muted-foreground">
                          Rozpocznij procedurę dochodzenia swoich praw
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">4</div>
                        <h4 className="font-semibold mb-2">Pieniądze</h4>
                        <p className="text-sm text-muted-foreground">
                          Otrzymaj 250-600 EUR na swoje konto
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Najczęstsze Pytania</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy małe zmiany godziny (30-60 minut) również dają prawo do odszkodowania?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Zazwyczaj NIE. Drobne zmiany harmonogramu są traktowane jako normalna część 
                        operacji lotniczych. Rekompensata przysługuje dopiero, gdy zmiana skutkuje 
                        znacznym opóźnieniem dotarcia do miejsca docelowego (zazwyczaj 3+ godziny).
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli zmiana godziny uniemożliwia mi ważne spotkanie?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Twoje osobiste plany nie wpływają na wysokość rekompensaty - jest ona ustalona 
                        prawnie. Jednak możesz dodatkowo ubiegać się o zwrot udokumentowanych kosztów 
                        (np. niewykorzystane rezerwacje hoteli), jeśli zmiana była winą przewoźnika. 
                        <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold ml-1">Sprawdź swoją sprawę</a>, 
                        aby poznać pełen zakres przysługujących Ci praw.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Jak długo mam czas na zgłoszenie roszczenia?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        W Polsce masz 3 lata od daty lotu na złożenie wniosku o <Link href="/odszkodowanie-za-lot" className="text-aviation-blue hover:underline">odszkodowanie</Link>. 
                        Nawet jeśli zmiana godziny miała miejsce dawno temu, nadal możesz dochodzić 
                        swoich praw.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy linia może uniknąć wypłaty, twierdząc że to "problem techniczny"?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Przewoźnicy często używają tego argumentu, ale problemy techniczne samolotu 
                        NIE są nadzwyczajną okolicznością zwalniającą z wypłaty. Linia lotnicza jest 
                        odpowiedzialna za utrzymanie swojej floty w należytym stanie. Tylko ekstremalne 
                        sytuacje (pogoda, strajki kontrolerów) mogą zwolnić z obowiązku wypłaty 
                        <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold ml-1">rekompensaty</a>.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8 text-center space-y-4">
                  <Euro className="w-12 h-12 text-gold-accent mx-auto" />
                  <h3 className="text-2xl font-bold">Nie Akceptuj Zmiany Bez Rekompensaty</h3>
                  <p className="content-prose">
                    Wiele linii lotniczych liczy na to, że pasażerowie zaakceptują zmianę godziny 
                    bez świadomości swoich praw. Nie pozwól, aby przewoźnik uniknął odpowiedzialności.
                  </p>
                  <Button size="lg" className="aviation-gradient text-white">
                    <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener">
                      Uzyskaj pieniądze od linii lotniczej
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Powiązane Tematy</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/lot-przesuniety">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Lot Przesunięty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Kompleksowy przewodnik po prawach przy przesunięciu lotu
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/anulowany-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Co zrobić, gdy przewoźnik całkowicie odwołuje przelot
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/rekompensata-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Rekompensata za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Wszystko o rekompensatach finansowych dla pasażerów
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