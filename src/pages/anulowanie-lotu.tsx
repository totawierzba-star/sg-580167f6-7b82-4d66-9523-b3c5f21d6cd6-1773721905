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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown, AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function AnulowanieLotu() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Anulowanie Lotu – Twoje Prawa i Rekompensata",
    description: "Co zrobić gdy linia lotnicza anuluje Twój lot? Poznaj swoje prawa do odszkodowania do 600 EUR.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/anulowanie-lotu"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Czy za anulowanie lotu należy mi się rekompensata?",
      answer: "Tak, jeśli lot został anulowany mniej niż 14 dni przed planowanym odlotem i nie było okoliczności nadzwyczajnych, przysługuje Ci odszkodowanie od 250 do 600 EUR zgodnie z rozporządzeniem UE 261/2004."
    },
    {
      question: "Ile wynosi odszkodowanie za anulowanie lotu?",
      answer: "Wysokość odszkodowania zależy od dystansu: 250 EUR (do 1500 km), 400 EUR (1500-3500 km), 600 EUR (powyżej 3500 km). Kwota może być zmniejszona o 50% jeśli otrzymałeś alternatywny lot z niewielkim opóźnieniem."
    }
  ]);

  return (
    <>
      <SEO 
        title="Anulowanie Lotu – Odszkodowanie do 600 EUR | RekompensataLot.info"
        description="Linia lotnicza anulowała Twój lot? Sprawdź, jak uzyskać rekompensatę do 600 EUR. Poznaj swoje prawa pasażera i procedurę dochodzenia odszkodowania."
        url="https://rekompensatalot.info/anulowanie-lotu"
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
                Anulowanie Lotu – <br />
                Prawa Pasażera i Procedury
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Przewoźnik anulował Twój lot? Poznaj swoje prawa i dowiedz się, jak skutecznie 
                uzyskać pieniądze od linii lotniczej jako rekompensatę za niedogodności.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Czym Jest Anulowanie Lotu?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Anulowanie lotu to sytuacja, w której przewoźnik lotniczy całkowicie rezygnuje 
                    z wykonania zaplanowanego przelotu. W przeciwieństwie do sytuacji, gdy <Link href="/lot-przesuniety" className="text-aviation-blue hover:underline">lot jest przesunięty</Link> na 
                    inny termin, anulowanie oznacza, że konkretny rejs nie zostanie zrealizowany w ogóle.
                  </p>
                  <p>
                    Jako pasażer dotknięty anulowaniem lotu masz prawo do dwóch rzeczy: zwrotu kosztów 
                    biletu LUB alternatywnego transportu do miejsca docelowego, ORAZ rekompensaty finansowej 
                    za poniesione niedogodności.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <AlertTriangle className="w-8 h-8 text-amber-600" />
                    Najczęstsze Przyczyny Anulowania Lotu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="content-prose">
                      Linie lotnicze anulują loty z różnych powodów. Niektóre dają prawo do rekompensaty, 
                      inne nie. Oto najczęstsze sytuacje:
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                        <h3 className="font-bold text-red-800 dark:text-red-400 mb-2">
                          Przyczyny po stronie linii (rekompensata PRZYSŁUGUJE)
                        </h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>Problemy techniczne samolotu</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>Brak załogi (choroba, strajk pracowników linii)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>Problemy operacyjne przewoźnika</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>Zbyt niska liczba rezerwacji (konsolidacja lotów)</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h3 className="font-bold text-blue-800 dark:text-blue-400 mb-2">
                          Nadzwyczajne okoliczności (rekompensata NIE przysługuje)
                        </h3>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Ekstremalne warunki pogodowe</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Strajki kontrolerów ruchu lotniczego</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Zagrożenia bezpieczeństwa</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Konflikty polityczne/wojenne</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <p className="content-prose pt-2">
                      Aby <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić swoją sprawę</a> i 
                      dowiedzieć się, czy możesz otrzymać pieniądze, wystarczy podać szczegóły lotu.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Rekompensata za Anulowanie Lotu</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    W przypadku anulowania lotu przez przewoźnika przysługuje Ci <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">rekompensata finansowa</Link>, 
                    której wysokość zależy od długości trasy przelotu. Kwota jest niezależna od ceny biletu.
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">250 €</div>
                        <CardTitle>Do 1500 km</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady tras:<br />
                          Warszawa - Londyn<br />
                          Kraków - Paryż
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-gold-accent">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">400 €</div>
                        <CardTitle>1500-3500 km</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady tras:<br />
                          Warszawa - Barcelona<br />
                          Gdańsk - Ateny
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-aviation-blue/30">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">600 €</div>
                        <CardTitle>Powyżej 3500 km</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przykłady tras:<br />
                          Warszawa - Nowy Jork<br />
                          Kraków - Dubai
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Co Możesz Zrobić w Przypadku Anulowania?</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">1</div>
                        <CardTitle>Natychmiastowe Działania na Lotnisku</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zażądaj pisemnego potwierdzenia anulowania od linii lotniczej</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zapisz szczegóły: numer lotu, przyczynę podaną przez przewoźnika</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zrób zdjęcia tablic informacyjnych pokazujących anulowanie</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zachowaj wszystkie dokumenty: boarding pass, potwierdzenia</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">2</div>
                        <CardTitle>Wybierz Opcję Przewozu lub Zwrotu</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">Linia lotnicza musi zaproponować Ci wybór:</p>
                      <div className="grid md:grid-cols-2 gap-3">
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Opcja A: Alternatywny lot</h4>
                          <p className="text-sm text-muted-foreground">
                            Przewoźnik musi znaleźć Ci nowy lot do miejsca docelowego 
                            (nawet u innej linii), najwcześniej jak to możliwe
                          </p>
                        </div>
                        <div className="bg-aviation-light p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Opcja B: Zwrot pieniędzy</h4>
                          <p className="text-sm text-muted-foreground">
                            Pełny zwrot kosztów biletu w ciągu 7 dni, jeśli zdecydujesz 
                            się nie kontynuować podróży
                          </p>
                        </div>
                      </div>
                      <p className="text-sm mt-3 text-muted-foreground">
                        Uwaga: Wybór jednej z tych opcji NIE oznacza rezygnacji z <Link href="/odszkodowanie-za-lot" className="text-aviation-blue hover:underline">odszkodowania finansowego</Link>!
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold">3</div>
                        <CardTitle>Zgłoś Wniosek o Rekompensatę</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Po uporaniu się z bezpośrednimi konsekwencjami anulowania, czas na 
                        uzyskanie pieniędzy od przewoźnika. Możesz:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <Euro className="w-4 h-4 text-gold-accent mt-1 flex-shrink-0" />
                          <span>
                            <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Złożyć wniosek o rekompensatę</a> przez 
                            wyspecjalizowaną firmę (płatne tylko w przypadku sukcesu)
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Euro className="w-4 h-4 text-gold-accent mt-1 flex-shrink-0" />
                          <span>
                            Samodzielnie skontaktować się z linią lotniczą (dłuższy proces, 
                            wymaga cierpliwości w negocjacjach)
                          </span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-blue-50 to-aviation-light dark:from-blue-950/20 dark:to-aviation-light/20">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <Clock className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold text-center">Kiedy Musisz Zostać Poinformowany?</h3>
                    <div className="grid md:grid-cols-3 gap-4 text-center">
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg">
                        <div className="font-bold text-aviation-blue text-3xl mb-2">&lt; 7 dni</div>
                        <p className="text-sm">Jeśli powiadomiono Cię mniej niż 7 dni przed odlotem - <strong>rekompensata przysługuje</strong></p>
                      </div>
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg">
                        <div className="font-bold text-aviation-blue text-3xl mb-2">7-14 dni</div>
                        <p className="text-sm">Jeśli powiadomiono 7-14 dni wcześniej i nie zaoferowano odpowiedniej alternatywy - <strong>rekompensata może przysługiwać</strong></p>
                      </div>
                      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg">
                        <div className="font-bold text-aviation-blue text-3xl mb-2">&gt; 14 dni</div>
                        <p className="text-sm">Jeśli powiadomiono ponad 14 dni wcześniej - <strong>rekompensata nie przysługuje</strong></p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Najczęstsze Pytania o Anulowanie Lotu</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę otrzymać rekompensatę, jeśli przewoźnik zaproponował mi alternatywny lot?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK, w większości przypadków. Jeśli alternatywny lot powoduje, że dotrzesz 
                        do celu 2+ godziny później (krótkie loty) lub 3+ godzin później (długie loty) 
                        niż pierwotnie planowano, rekompensata nadal Ci przysługuje mimo otrzymania zamiennika.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia lotnicza twierdzi, że to była nadzwyczajna okoliczność?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Przewoźnicy często nadużywają tego argumentu, aby uniknąć płatności. Musisz 
                        zweryfikować, czy rzeczywiście zaistniała nadzwyczajna okoliczność. Problemy 
                        techniczne samolotu, brak załogi czy konsolidacja lotów z powodów ekonomicznych 
                        NIE są nadzwyczajnymi okolicznościami. <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Sprawdź swoją sprawę</a> - 
                        eksperci pomogą Ci ocenić zasadność argumentów linii.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Jak długo mam czas na zgłoszenie reklamacji?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        W Polsce masz 3 lata od daty anulowania lotu na złożenie wniosku o rekompensatę. 
                        Nawet jeśli problem miał miejsce dawno temu, wciąż możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">uzyskać pieniądze 
                        od linii lotniczej</a>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy rekompensata przysługuje też za loty łączone (z przesiadką)?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK, jeśli wszystkie loty były częścią jednej rezerwacji. Jeśli anulowanie 
                        pierwszego odcinka spowodowało, że przegapiłeś połączenie, traktowane jest 
                        to jako jedno anulowanie i przysługuje Ci <Link href="/rekompensata-za-anulowany-lot" className="text-aviation-blue hover:underline">rekompensata za całą trasę</Link>.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8 text-center space-y-4">
                  <Euro className="w-12 h-12 text-gold-accent mx-auto" />
                  <h3 className="text-2xl font-bold">Nie Daj Się Zniechęcić Odmowie</h3>
                  <p className="content-prose">
                    Linie lotnicze często odmawiają wypłaty w pierwszej kolejności, licząc, 
                    że pasażerowie się zniechęcą. Nie rezygnuj! Większość spraw kończy się 
                    sukcesem, gdy pasażer wytrwa w dochodzeniu swoich praw.
                  </p>
                  <Button size="lg" className="aviation-gradient text-white">
                    <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener">
                      Rozpocznij procedurę odszkodowania
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Powiązane Sytuacje</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/lot-przesuniety">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Lot Przesunięty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Zmiana godziny odlotu lub przełożenie na inny termin
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/zwrot-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Zwrot za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Jak skutecznie otrzymać pieniądze od przewoźnika
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/odszkodowanie-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Odszkodowanie za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Kompleksowy przewodnik po prawach pasażera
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