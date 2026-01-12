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

export default function LotPrzelozony() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Lot Przełożony – Rekompensata i Prawa Pasażera",
    description: "Co zrobić gdy przewoźnik przełożył Twój lot na inny termin? Sprawdź, czy przysługuje Ci odszkodowanie finansowe.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/lot-przelozony"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Czy za lot przełożony należy mi się rekompensata?",
      answer: "Tak, jeśli przełożenie spowodowało znaczne opóźnienie w dotarciu do celu (2-4 godziny zależnie od dystansu), przysługuje Ci odszkodowanie od 250 do 600 EUR zgodnie z prawem UE."
    },
    {
      question: "Jak szybko muszę zostać poinformowany o przełożeniu lotu?",
      answer: "Jeśli poinformowano Cię mniej niż 14 dni przed odlotem i nie zaproponowano odpowiedniej alternatywy, masz prawo do rekompensaty finansowej."
    }
  ]);

  return (
    <>
      <SEO 
        title="Lot Przełożony – Odszkodowanie do 600 EUR | RekompensataLot.info"
        description="Przewoźnik przełożył Twój lot? Poznaj swoje prawa do rekompensaty finansowej i dowiedz się, jak skutecznie uzyskać pieniądze."
        url="https://rekompensatalot.info/lot-przelozony"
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
                Lot Przełożony – <br />
                Twoje Prawa i Odszkodowanie
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Linia lotnicza przełożyła Twój lot na inny termin? Dowiedz się, kiedy przysługuje 
                Ci rekompensata finansowa i jak ją otrzymać.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Co To Znaczy "Lot Przełożony"?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Lot przełożony to sytuacja, w której przewoźnik lotniczy jednostronnie zmienia 
                    pierwotnie zaplanowany termin Twojego przelotu – przenosząc go na inną datę lub 
                    znacząco zmieniając godzinę odlotu w ramach tego samego dnia.
                  </p>
                  <p>
                    W praktyce oznacza to, że nie polecisz wtedy, kiedy planowałeś, a linia lotnicza 
                    oferuje Ci alternatywny termin. To może całkowicie zburzyć Twoje plany – wakacje, 
                    spotkania biznesowe, ważne wydarzenia rodzinne.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Calendar className="w-8 h-8 text-aviation-blue" />
                    Różnica Między Przełożeniem a Anulowaniem
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-aviation-light p-4 rounded-lg">
                      <h3 className="font-bold mb-2">Lot Przełożony:</h3>
                      <p className="text-sm">
                        Przewoźnik informuje, że Twój lot odbędzie się w innym terminie niż 
                        zarezerwowany. Otrzymujesz nowy numer lotu lub nową datę/godzinę tego samego lotu.
                      </p>
                    </div>
                    
                    <div className="bg-aviation-light p-4 rounded-lg">
                      <h3 className="font-bold mb-2"><Link href="/anulowany-lot" className="text-aviation-blue hover:underline">Lot Anulowany</Link>:</h3>
                      <p className="text-sm">
                        Przewoźnik całkowicie odwołuje przelot i nie oferuje automatycznie 
                        alternatywnego terminu na tym samym połączeniu.
                      </p>
                    </div>

                    <p className="text-sm font-semibold text-aviation-blue mt-4">
                      Dla pasażera skutki są podobne – w obu przypadkach możesz otrzymać 
                      <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="underline ml-1">rekompensatę finansową</a>, 
                      jeśli spełnione są określone warunki.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Kiedy Przysługuje Rekompensata?</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    Nie każde przełożenie lotu daje prawo do odszkodowania. Kluczowe są następujące czynniki:
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Clock className="w-6 h-6 text-aviation-blue" />
                          Czas Powiadomienia
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <p>
                          Im później zostałeś poinformowany o przełożeniu, tym większe masz prawa:
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span><strong>Mniej niż 7 dni</strong> przed lotem – silne podstawy do rekompensaty</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span><strong>7-14 dni</strong> przed lotem – rekompensata możliwa przy znacznym przesunięciu</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <span><strong>Powyżej 14 dni</strong> – rekompensata rzadsza, ale możliwa przy drastycznej zmianie</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Euro className="w-6 h-6 text-gold-accent" />
                          Skala Przesunięcia
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <p>
                          Wysokość i sam fakt wypłaty zależą od tego, jak bardzo nowy termin różni się od pierwotnego:
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                            <span><strong>3+ godziny</strong> różnicy w czasie dotarcia do celu</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Inny dzień</strong> niż pierwotnie zaplanowany</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Euro className="w-4 h-4 text-gold-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Zmiana</strong> powodująca utratę połączeń lub planów</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gold-accent/10 border-2 border-gold-accent">
                    <CardContent className="p-6">
                      <p className="font-semibold text-center">
                        Nie masz pewności, czy Twoja sytuacja kwalifikuje się do wypłaty? 
                        <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline ml-1">
                          Sprawdź bezpłatnie w 2 minuty
                        </a> – system automatycznie oceni Twoje prawa.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Ile Pieniędzy Możesz Otrzymać?</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">Rekompensata finansowa</Link> jest 
                    ustalona prawnie i zależy wyłącznie od odległości lotu, nie od ceny biletu:
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">250 €</div>
                        <CardTitle>Loty Krótkie</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">Do 1500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Londyn<br />
                          Kraków - Paryż<br />
                          Gdańsk - Frankfurt
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-gold-accent">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">400 €</div>
                        <CardTitle>Loty Średnie</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">1500-3500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Barcelona<br />
                          Kraków - Ateny<br />
                          Poznań - Madryt
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">600 €</div>
                        <CardTitle>Loty Długie</CardTitle>
                        <p className="text-sm text-muted-foreground mt-2">Powyżej 3500 km</p>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Nowy Jork<br />
                          Kraków - Bangkok<br />
                          Gdańsk - Toronto
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Co Możesz Zrobić?</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-aviation-blue" />
                        Opcja 1: Przyjąć Nowy Termin + Rekompensata
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>
                          Możesz zaakceptować lot w nowym terminie i jednocześnie <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">ubiegać się o odszkodowanie</a>, 
                          jeśli przełożenie było znaczące.
                        </p>
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <p className="font-semibold mb-2">Kiedy to ma sens:</p>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Nadal możesz odbyć podróż w nowym terminie</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Przełożenie powoduje znaczną niedogodność</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Chcesz otrzymać dodatkowe pieniądze za problem</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Euro className="w-6 h-6 text-gold-accent" />
                        Opcja 2: Odmowa + Pełny Zwrot Kosztów
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>
                          Masz prawo odmówić lotu w nowym terminie i żądać pełnego <Link href="/zwrot-za-lot" className="text-aviation-blue hover:underline">zwrotu pieniędzy</Link> za bilet.
                        </p>
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <p className="font-semibold mb-2">Kiedy to wybrać:</p>
                          <ul className="space-y-1">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Nowy termin całkowicie nie pasuje do Twoich planów</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Nie chcesz już odbywać tej podróży</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                              <span>Znalazłeś lepszą alternatywę u innego przewoźnika</span>
                            </li>
                          </ul>
                        </div>
                        <p className="text-xs text-muted-foreground mt-3">
                          Zwrot musi nastąpić w ciągu 7 dni. Możesz dodatkowo ubiegać się o rekompensatę, jeśli przełożenie było winą przewoźnika.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-blue-50 to-aviation-light dark:from-blue-950/20 dark:to-aviation-light/20">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-center">Jak Rozpocząć Procedurę?</h3>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">1</div>
                        <h4 className="font-semibold mb-2">Dokumentacja</h4>
                        <p className="text-sm text-muted-foreground">
                          Zachowaj powiadomienie o przełożeniu lotu
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">2</div>
                        <h4 className="font-semibold mb-2">Weryfikacja</h4>
                        <p className="text-sm text-muted-foreground">
                          Sprawdź, czy kwalifikujesz się do pieniędzy
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">3</div>
                        <h4 className="font-semibold mb-2">Wniosek</h4>
                        <p className="text-sm text-muted-foreground">
                          Złóż reklamację do przewoźnika
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mx-auto mb-3">4</div>
                        <h4 className="font-semibold mb-2">Wypłata</h4>
                        <p className="text-sm text-muted-foreground">
                          Otrzymaj 250-600 EUR na konto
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
                      <CardTitle className="text-lg">Czy przełożenie o jeden dzień daje prawo do rekompensaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK, w większości przypadków. Przełożenie na inny dzień jest traktowane jako 
                        znacząca zmiana, zwłaszcza jeśli zostałeś poinformowany mniej niż 14 dni przed 
                        pierwotnym terminem. <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Sprawdź swoją sytuację</a>, 
                        aby poznać dokładną wysokość przysługującej Ci kwoty.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli przełożenie spowodowało dodatkowe koszty (hotel, taksówki)?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Możesz dodatkowo żądać zwrotu udokumentowanych kosztów poniesionych w wyniku 
                        przełożenia lotu. To oddzielne roszczenie od standardowej rekompensaty 250-600 EUR. 
                        Zachowaj wszystkie rachunki i faktury. <Link href="/odszkodowanie-za-lot" className="text-aviation-blue hover:underline">Dowiedz się więcej o odszkodowaniach</Link>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy linia może uniknąć wypłaty mówiąc, że to "problem operacyjny"?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        NIE. Problemy operacyjne, techniczne czy brak załogi to wewnętrzne problemy 
                        przewoźnika, za które ponosi odpowiedzialność. Tylko ekstremalne sytuacje 
                        (ekstremalna pogoda, strajki kontrolerów ruchu) mogą zwolnić linię z obowiązku 
                        wypłaty rekompensaty. Nie pozwól, aby przewoźnik uniknął odpowiedzialności 
                        używając wymówek.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Jak długo trwa otrzymanie pieniędzy?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Zależy od sposobu dochodzenia roszczeń. Samodzielnie może to zająć 3-12 miesięcy 
                        (linie często odmawiają w pierwszej kolejności). Korzystając z <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">pomocy ekspertów</a>, 
                        średni czas to 8-12 tygodni, przy znacznie wyższym wskaźniku sukcesu.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8 text-center space-y-4">
                  <Euro className="w-12 h-12 text-gold-accent mx-auto" />
                  <h3 className="text-2xl font-bold">Nie Rezygnuj Ze Swoich Praw</h3>
                  <p className="content-prose">
                    Przełożenie lotu to poważna niedogodność, za którą linia lotnicza powinna ponieść 
                    konsekwencje finansowe. Nie pozwól, aby przewoźnik uniknął odpowiedzialności.
                  </p>
                  <Button size="lg" className="aviation-gradient text-white">
                    <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener">
                      Rozpocznij dochodzenie swoich praw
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
                          Dowiedz się więcej o prawach przy przesunięciu przelotu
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
                          Kompleksowy przewodnik po anulowaniu przez przewoźnika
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