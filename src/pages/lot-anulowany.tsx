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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function LotAnulowany() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Lot Anulowany – Jak Uzyskać Odszkodowanie?",
    description: "Przewodnik po prawach pasażera w przypadku anulowanego lotu. Dowiedz się, jak otrzymać rekompensatę finansową.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/lot-anulowany"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Co robić gdy lot został anulowany?",
      answer: "Zachowaj wszystkie dokumenty (potwierdzenie rezerwacji, boarding pass), poproś o pisemne potwierdzenie anulowania od linii lotniczej, a następnie złóż wniosek o rekompensatę w ciągu 3 lat od zdarzenia."
    },
    {
      question: "Kiedy nie przysługuje odszkodowanie za lot anulowany?",
      answer: "Odszkodowanie nie przysługuje gdy anulowanie nastąpiło z powodu okoliczności nadzwyczajnych (warunki pogodowe, strajki kontroli lotów, zagrożenia bezpieczeństwa) lub gdy zostałeś poinformowany o anulowaniu minimum 14 dni wcześniej."
    }
  ]);

  return (
    <>
      <SEO 
        title="Lot Anulowany – Rekompensata do 600 EUR | RekompensataLot.info"
        description="Twój lot został anulowany? Dowiedz się, jak uzyskać odszkodowanie od linii lotniczej. Sprawdź swoje prawa i możliwą kwotę rekompensaty."
        url="https://rekompensatalot.info/lot-anulowany"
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
                Lot Anulowany – <br />
                Twoje Prawa i Rekompensata
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Linia lotnicza anulowała Twój lot? Nie pozostawaj z pustymi rękami. 
                Dowiedz się, jak uzyskać pieniądze od przewoźnika i jakie kroki podjąć.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Co Oznacza "Lot Anulowany"?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Lot anulowany to sytuacja, w której przewoźnik lotniczy decyduje się nie wykonywać 
                    zaplanowanego przelotu. W praktyce oznacza to, że samolot w ogóle nie wystartuje 
                    z lotniska, a pasażerowie pozostają na miejscu bez możliwości kontynuowania podróży 
                    zgodnie z pierwotnym planem.
                  </p>
                  <p>
                    To różni się od sytuacji, gdy <Link href="/lot-przesuniety" className="text-aviation-blue hover:underline">lot jest przesunięty</Link> - 
                    w tamtym przypadku przewoźnik zmienia termin przelotu, ale nadal planuje go wykonać. 
                    Lot anulowany oznacza całkowitą rezygnację z danego rejsu.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Euro className="w-8 h-8 text-gold-accent" />
                    Ile Pieniędzy Możesz Otrzymać?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="content-prose">
                      Za lot anulowany przysługuje Ci <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">rekompensata finansowa</Link> w 
                      wysokości zależnej od długości trasy:
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-aviation-light p-5 rounded-lg text-center">
                        <div className="text-4xl font-bold text-aviation-blue mb-2">250 EUR</div>
                        <div className="font-semibold mb-2">Loty do 1500 km</div>
                        <div className="text-sm text-muted-foreground">
                          • Warszawa - Londyn<br />
                          • Kraków - Berlin<br />
                          • Gdańsk - Kopenhaga
                        </div>
                      </div>

                      <div className="bg-gold-accent/10 p-5 rounded-lg text-center border-2 border-gold-accent">
                        <div className="text-4xl font-bold text-aviation-blue mb-2">400 EUR</div>
                        <div className="font-semibold mb-2">Loty 1500-3500 km</div>
                        <div className="text-sm text-muted-foreground">
                          • Warszawa - Barcelona<br />
                          • Kraków - Lizbona<br />
                          • Poznań - Ateny
                        </div>
                      </div>

                      <div className="bg-aviation-light p-5 rounded-lg text-center">
                        <div className="text-4xl font-bold text-aviation-blue mb-2">600 EUR</div>
                        <div className="font-semibold mb-2">Powyżej 3500 km</div>
                        <div className="text-sm text-muted-foreground">
                          • Warszawa - Nowy Jork<br />
                          • Kraków - Dubai<br />
                          • Gdańsk - Bangkok
                        </div>
                      </div>
                    </div>

                    <p className="content-prose pt-2">
                      Aby <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić dokładną kwotę dla swojego lotu</a>, 
                      wystarczy podać numer rejsu i datę. Weryfikacja jest bezpłatna i zajmuje kilka minut.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Podstawowe Warunki Otrzymania Rekompensaty</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Kiedy Rekompensata PRZYSŁUGUJE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Lot został anulowany mniej niż 14 dni przed planowanym odlotem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Przewoźnik nie zaproponował odpowiedniej alternatywy (powodującej minimalne opóźnienie)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Anulowanie nie było spowodowane nadzwyczajnymi okolicznościami</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>Lot odbywał się z lotniska w UE lub przez przewoźnika z siedzibą w UE</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-amber-600" />
                        Kiedy Rekompensata NIE Przysługuje
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Przewoźnik nie musi płacić rekompensaty, gdy lot anulowany był z powodu 
                        nadzwyczajnych okoliczności:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <span>Ekstremalna pogoda (huragany, śnieżyce uniemożliwiające lot)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <span>Strajki kontrolerów ruchu lotniczego (nie pracowników linii!)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <span>Zagrożenia bezpieczeństwa (alarmy bombowe, incydenty terrorystyczne)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <span>Konflikty polityczne lub wojenne zamykające przestrzeń powietrzną</span>
                        </li>
                      </ul>
                      <p className="text-sm mt-3 font-semibold text-aviation-blue">
                        Ważne: Problemy techniczne samolotu, brak załogi czy konsolidacja lotów 
                        NIE są nadzwyczajnymi okolicznościami i <Link href="/odszkodowanie-za-lot" className="underline">odszkodowanie przysługuje</Link>!
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Procedura Uzyskania Pieniędzy</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Krok 1: Zabezpiecz Dokumentację</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Już na lotnisku zbierz wszystkie dowody dotyczące anulowania:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Potwierdzenie rezerwacji i numer lotu</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Pisemne potwierdzenie anulowania od przewoźnika</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>E-maile lub SMS-y z informacjami o anulowaniu</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zdjęcia tablic informacyjnych na lotnisku</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Krok 2: Zweryfikuj Swoje Uprawnienia</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Przed rozpoczęciem procedury warto sprawdzić, czy Twoja sytuacja kwalifikuje 
                        się do rekompensaty. Możesz to zrobić <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">bezpłatnie online</a> - 
                        wystarczy podać szczegóły lotu, a system automatycznie oceni Twoje szanse 
                        i powie, ile pieniędzy możesz otrzymać.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Krok 3: Rozpocznij Dochodzenie Roszczenia</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <p>Masz dwie główne opcje:</p>
                        <div className="grid md:grid-cols-2 gap-3">
                          <div className="bg-aviation-light p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Samodzielnie</h4>
                            <p className="text-muted-foreground">
                              Skontaktuj się bezpośrednio z linią lotniczą. Wymaga czasu i 
                              cierpliwości w negocjacjach. Przewoźnicy często odmawiają w pierwszej 
                              kolejności lub przeciągają proces.
                            </p>
                          </div>
                          <div className="bg-gold-accent/10 p-4 rounded-lg border border-gold-accent">
                            <h4 className="font-semibold mb-2">Z pomocą ekspertów (polecane)</h4>
                            <p className="text-muted-foreground">
                              <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Złóż wniosek przez specjalistów</a>. 
                              Płacisz prowizję tylko w przypadku sukcesu (zwykle 25-35%). Większość 
                              spraw kończy się pozytywnie, a Ty oszczędzasz czas i nerwy.
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-aviation-light to-blue-50 dark:from-aviation-light/20 dark:to-blue-950/20">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-center">Dodatkowe Prawa przy Anulowaniu</h3>
                    <p className="content-prose text-center">
                      Oprócz rekompensaty finansowej, przewoźnik musi zapewnić Ci:
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg text-center">
                        <CheckCircle2 className="w-8 h-8 text-aviation-blue mx-auto mb-2" />
                        <h4 className="font-semibold mb-2">Pomoc Materialna</h4>
                        <p className="text-sm text-muted-foreground">
                          Posiłki, napoje, możliwość wykonania połączeń telefonicznych
                        </p>
                      </div>
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg text-center">
                        <CheckCircle2 className="w-8 h-8 text-aviation-blue mx-auto mb-2" />
                        <h4 className="font-semibold mb-2">Zakwaterowanie</h4>
                        <p className="text-sm text-muted-foreground">
                          Jeśli musisz czekać do następnego dnia - hotel i transport do niego
                        </p>
                      </div>
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg text-center">
                        <CheckCircle2 className="w-8 h-8 text-aviation-blue mx-auto mb-2" />
                        <h4 className="font-semibold mb-2">Wybór Opcji</h4>
                        <p className="text-sm text-muted-foreground">
                          Pełny zwrot kosztów biletu LUB alternatywny lot najszybszą trasą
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
                      <CardTitle className="text-lg">Czy mogę otrzymać rekompensatę za lot anulowany rok temu?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK! W Polsce masz 3 lata na zgłoszenie roszczenia od daty lotu. Nawet 
                        jeśli anulowanie miało miejsce dawno temu, nadal możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">uzyskać 
                        pieniądze od linii lotniczej</a>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia zaproponowała mi lot następnego dnia?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Jeśli różnica w czasie dotarcia do celu przekracza określone limity (2-4 godziny, 
                        zależnie od dystansu), rekompensata nadal przysługuje mimo otrzymania alternatywy. 
                        Propozycja lotu na następny dzień zazwyczaj oznacza, że <Link href="/zwrot-za-lot" className="text-aviation-blue hover:underline">zwrot Ci się należy</Link>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy promocyjny bilet też uprawnia do rekompensaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Absolutnie TAK. Cena biletu nie ma znaczenia - czy zapłaciłeś 100 zł czy 
                        2000 zł, Twoje prawa są identyczne. <Link href="/rekompensata-za-anulowany-lot" className="text-aviation-blue hover:underline">Rekompensata za anulowany lot</Link> zależy 
                        tylko od długości trasy, nie od ceny biletu.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8 text-center space-y-4">
                  <Euro className="w-12 h-12 text-gold-accent mx-auto" />
                  <h3 className="text-2xl font-bold">Gotowy Otrzymać Swoją Rekompensatę?</h3>
                  <p className="content-prose">
                    Nie pozwól, aby linia lotnicza pozostawiła Cię bez pieniędzy za lot anulowany. 
                    Sprawdź swoją sprawę w kilka minut i dowiedz się, ile dokładnie możesz otrzymać.
                  </p>
                  <Button size="lg" className="aviation-gradient text-white">
                    <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener">
                      Sprawdź swoją sprawę
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Zobacz Także</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/anulowanie-lotu">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowanie Lotu</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Szczegółowy przewodnik po procedurach i prawach pasażera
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
                          Co zrobić, gdy przewoźnik zmienia termin przelotu
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/odszkodowanie-od-linii-lotniczej">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Odszkodowanie od Linii</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Jak skutecznie otrzymać pieniądze od przewoźnika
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
              </div>
              <div>
                <h3 className="font-semibold mb-4">Odszkodowania</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/odszkodowanie-za-lot" className="text-muted-foreground hover:text-primary transition-colors">
                      Odszkodowanie za lot
                    </Link>
                  </li>
                  <li>
                    <Link href="/rekompensata-za-lot" className="text-muted-foreground hover:text-primary transition-colors">
                      Rekompensata za lot
                    </Link>
                  </li>
                  <li>
                    <Link href="/zwrot-za-lot" className="text-muted-foreground hover:text-primary transition-colors">
                      Zwrot za lot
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