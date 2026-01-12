import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createOrganizationSchema } from "@/components/JsonLd";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, AlertTriangle, CheckCircle2, XCircle, FileText, Scale, ChevronDown, Euro, Shield } from "lucide-react";
import Link from "next/link";

export default function DlaczegLinieOdrzucajaWnioski() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Dlaczego linie lotnicze odrzucają wnioski, które ClaimWinger wygrywa?",
    description: "Większość wniosków o odszkodowanie jest odrzucanych automatycznie. Dowiedz się, dlaczego linie lotnicze odmawiają wypłat i jak wyspecjalizowane firmy wygrywają te same sprawy.",
    datePublished: "2026-01-10",
    dateModified: "2026-01-10",
    url: "https://rekompensatalot.info/dlaczego-linie-odrzucaja-wnioski"
  });

  return (
    <>
      <SEO 
        title="Dlaczego linie odrzucają wnioski, które ClaimWinger wygrywa? | RekompensataLot.info"
        description="Większość wniosków o odszkodowanie jest odrzucanych automatycznie. Dowiedz się, dlaczego linie lotnicze odmawiają wypłat i jak wyspecjalizowane firmy wygrywają te same sprawy."
        url="https://rekompensatalot.info/dlaczego-linie-odrzucaja-wnioski"
      />
      <JsonLd data={organizationSchema} />
      <JsonLd data={articleSchema} />
      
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
                Dlaczego linie lotnicze odrzucają wnioski, które ClaimWinger wygrywa?
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Większość pasażerów otrzymuje odmowę na wniosek o odszkodowanie. Poznaj prawdziwe 
                powody automatycznych odmów i dowiedz się, jak wyspecjalizowane firmy wygrywają 
                te same sprawy.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <div className="content-prose space-y-4">
                  <p>
                    Większość pasażerów, którzy składają wniosek o <Link href="/odszkodowanie-za-lot" className="text-aviation-blue hover:underline">odszkodowanie za lot</Link>, 
                    otrzymuje odpowiedź odmowną. Często pojawiają się sformułowania takie jak „nadzwyczajne okoliczności", 
                    „problemy operacyjne" albo „brak podstaw do wypłaty". Dla wielu osób to moment, w którym 
                    sprawa zostaje porzucona — mimo że w rzeczywistości nadal istnieją realne podstawy do wypłaty 
                    nawet 250, 400 lub 600 euro.
                  </p>
                  <p>
                    Dlaczego więc linie lotnicze tak często odrzucają roszczenia, które później wygrywają 
                    wyspecjalizowane firmy takie jak <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">ClaimWinger</a>?
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <AlertTriangle className="w-8 h-8 text-amber-600" />
                    Automatyczne systemy odrzucania wniosków
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="content-prose">
                      Pierwszym powodem jest sposób, w jaki linie lotnicze przetwarzają wnioski.
                    </p>
                    <p className="content-prose">
                      W większości przypadków nie analizuje ich prawnik ani specjalista od prawa pasażera, 
                      lecz <strong>zautomatyzowany system decyzyjny</strong>, który działa według kilku prostych reguł:
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>jeśli lot został oznaczony jako „operacyjny" → odmowa</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>jeśli w bazie pojawiła się burza, strajk lub usterka → „extraordinary circumstances"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>jeśli pasażer nie dostarczył dokumentów → automatyczne zamknięcie sprawy</span>
                      </li>
                    </ul>
                    <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-lg border border-red-200 dark:border-red-800 mt-4">
                      <p className="text-sm font-semibold text-red-800 dark:text-red-400 mb-2">
                        System NIE sprawdza, czy:
                      </p>
                      <ul className="space-y-1 text-sm text-red-800 dark:text-red-400">
                        <li>• usterka była naprawdę nadzwyczajna,</li>
                        <li>• strajk był wewnętrzny czy zewnętrzny,</li>
                        <li>• pogoda faktycznie uniemożliwiała start.</li>
                      </ul>
                    </div>
                    <p className="content-prose pt-2">
                      Dlatego tysiące spraw jest odrzucanych „hurtowo", nawet jeśli zgodnie z{" "}
                      <a href="https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32004R0261" target="_blank" rel="nofollow noopener" className="text-aviation-blue hover:underline">rozporządzeniem WE 261/2004</a>{" "}
                      pasażer ma pełne prawo do <Link href="/rekompensata-za-lot" className="text-aviation-blue hover:underline">rekompensaty finansowej</Link>.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Trzy najczęstsze powody błędnych odmów</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-aviation-blue text-white flex items-center justify-center font-bold flex-shrink-0">1</span>
                        Błędna kwalifikacja przyczyny
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm mb-3">
                        Linia lotnicza często przypisuje opóźnienie do „nadzwyczajnych okoliczności", 
                        mimo że w rzeczywistości był to:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>brak załogi,</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>opóźnienie wcześniejszego rejsu,</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-0.5 flex-shrink-0" />
                          <span>usterka techniczna samolotu.</span>
                        </li>
                      </ul>
                      <p className="text-sm font-semibold mt-3 text-aviation-blue">
                        To NIE są okoliczności zwalniające z odpowiedzialności.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-aviation-blue text-white flex items-center justify-center font-bold flex-shrink-0">2</span>
                        Brak lub zła dokumentacja pasażera
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Jeśli pasażer nie dołączy raportu, numeru rejsu zastępczego czy potwierdzenia 
                        opóźnienia, system linii automatycznie kończy sprawę — nawet jeśli w bazach 
                        lotniczych dane są dostępne.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-aviation-blue text-white flex items-center justify-center font-bold flex-shrink-0">3</span>
                        Odrzucenie przez algorytm, nie przez człowieka
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        W pierwszym etapie roszczenie rzadko trafia do prawnika. To oznacza, że wiele 
                        poprawnych wniosków nigdy nie jest faktycznie analizowanych przez osobę posiadającą 
                        wiedzę prawniczą.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Jak w praktyce wygląda to w ClaimWinger?</h2>
                <div className="content-prose space-y-4 mb-6">
                  <p>
                    Poniżej trzy typowe przykłady z realnych scenariuszy, z którymi pracują{" "}
                    <a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">specjaliści ClaimWinger</a>.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-lg">Case 1</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p><strong>Lot:</strong> Warszawa – Barcelona (Ryanair)</p>
                      <p><strong>Odmowa linii:</strong> „problemy operacyjne"</p>
                      <p><strong>Co się wydarzyło:</strong> samolot przyleciał z innego rejsu z opóźnieniem</p>
                      <p><strong>Działanie ClaimWinger:</strong> analiza rotacji samolotu i raportów lotniczych</p>
                      <p className="text-green-700 dark:text-green-400 font-bold pt-2">
                        <CheckCircle2 className="w-5 h-5 inline mr-2" />
                        Efekt: 400 € odszkodowania dla pasażera
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-lg">Case 2</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p><strong>Lot:</strong> Frankfurt – Stambuł (Turkish Airlines)</p>
                      <p><strong>Odmowa:</strong> „nadzwyczajne okoliczności"</p>
                      <p><strong>Rzeczywisty powód:</strong> awaria techniczna</p>
                      <p><strong>Działanie ClaimWinger:</strong> wykazanie, że awaria nie była nadzwyczajna</p>
                      <p className="text-green-700 dark:text-green-400 font-bold pt-2">
                        <CheckCircle2 className="w-5 h-5 inline mr-2" />
                        Efekt: 600 € wypłacone po ponownym rozpatrzeniu
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                    <CardHeader>
                      <CardTitle className="text-lg">Case 3</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p><strong>Lot:</strong> Mediolan – Warszawa</p>
                      <p><strong>Odmowa:</strong> „brak podstaw"</p>
                      <p><strong>Problem:</strong> brak dokumentów po stronie pasażera</p>
                      <p><strong>Działanie ClaimWinger:</strong> pozyskanie danych lotniczych z baz ruchu lotniczego</p>
                      <p className="text-green-700 dark:text-green-400 font-bold pt-2">
                        <CheckCircle2 className="w-5 h-5 inline mr-2" />
                        Efekt: 250 € wypłaty
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-2 border-gold-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Scale className="w-8 h-8 text-gold-accent" />
                    Dlaczego duże firmy często takich spraw nie podejmują?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="content-prose">
                      Najwięksi gracze rynkowi pracują w modelu skali. Oznacza to, że:
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>liczy się szybkość,</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>liczy się automatyzacja,</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>trudne sprawy są często odrzucane jako „nieopłacalne".</span>
                      </li>
                    </ul>
                    <div className="bg-aviation-light p-4 rounded-lg mt-4">
                      <p className="text-sm font-semibold mb-2">ClaimWinger działa inaczej:</p>
                      <p className="text-sm">
                        Koncentruje się właśnie na sprawach, które wcześniej zostały odrzucone. Zamiast 
                        automatu, każda sprawa przechodzi ręczną analizę prawną i techniczną.
                      </p>
                      <p className="text-sm mt-3 font-semibold text-aviation-blue">
                        To dlatego wnioski uznane za „przegrane" bardzo często okazują się wygrane 
                        przy właściwym podejściu.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Co zrobić, jeśli Twoja sprawa została odrzucona?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Jeżeli Twoje roszczenie zostało zamknięte przez linię lotniczą, nie oznacza to, że nie 
                    przysługuje Ci <Link href="/zwrot-za-lot" className="text-aviation-blue hover:underline">zwrot pieniędzy</Link>. 
                    W wielu przypadkach jest to jedynie decyzja systemu, a nie realna ocena prawna.
                  </p>
                  <p>
                    Firma ClaimWinger specjalizuje się w{" "}
                    <a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">odzyskiwaniu odszkodowań za opóźnione i odwołane loty</a>{" "}
                    właśnie w takich sytuacjach — wtedy, gdy linia lotnicza powiedziała „nie", a przepisy 
                    mówią coś innego.
                  </p>
                </div>
              </div>

              <Card className="bg-gradient-to-br from-aviation-light to-blue-50 dark:from-aviation-light/20 dark:to-blue-950/20 border-0">
                <CardContent className="p-8 md:p-12">
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 rounded-full aviation-gradient text-white flex items-center justify-center mx-auto">
                      <FileText className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">
                      Twoja sprawa została odrzucona?
                    </h3>
                    <p className="text-lg md:text-xl content-prose max-w-2xl mx-auto">
                      To nie koniec drogi. <a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Specjaliści ClaimWinger</a> zajmują 
                      się właśnie takimi przypadkami — sprawdzają każdą odmowę i wygrywają 
                      sprawy, które linie lotnicze próbowały zamknąć.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                      <Button size="lg" className="aviation-gradient text-white text-lg px-8 py-6">
                        <a href="https://claimwinger.com/pl" target="_blank" rel="noopener">
                          Sprawdź swoją sprawę teraz
                        </a>
                      </Button>
                      <Button size="lg" variant="outline" className="border-2 border-aviation-blue text-aviation-blue hover:bg-aviation-blue hover:text-white text-lg px-8 py-6">
                        <Link href="/odszkodowanie-za-lot">
                          Dowiedz się więcej o prawach pasażera
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Najczęstsze Pytania</h2>
                <div className="space-y-4">
                  <Card className="border-2 border-border hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-aviation-blue/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-aviation-blue font-bold">?</span>
                        </div>
                        <span>Czy mogę ponownie złożyć wniosek, jeśli linia odrzuciła moje roszczenie?</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed">
                        TAK. Odmowa linii lotniczej nie jest ostateczna. Możesz ponownie wystąpić 
                        z roszczeniem, przedstawiając dodatkowe dowody lub korzystając z pomocy 
                        wyspecjalizowanej firmy, która lepiej udokumentuje sprawę i zna strategie 
                        negocjacyjne.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-border hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-aviation-blue/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-aviation-blue font-bold">?</span>
                        </div>
                        <span>Ile czasu mam na dochodzenie odszkodowania?</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed">
                        W Polsce masz 3 lata od daty zdarzenia. Nawet jeśli linia odrzuciła Twój 
                        wniosek rok temu, nadal możesz działać. Nie trać czasu – im szybciej 
                        zaczniesz, tym szybciej otrzymasz <Link href="/zwrot-za-lot" className="text-aviation-blue hover:underline font-semibold">zwrot pieniędzy</Link>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-border hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-aviation-blue/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-aviation-blue font-bold">?</span>
                        </div>
                        <span>Czy muszę płacić z góry za pomoc w dochodzeniu roszczenia?</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed">
                        NIE. Firmy takie jak <a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">ClaimWinger</a> działają 
                        na zasadzie "no win, no fee" – płacisz prowizję tylko wtedy, gdy otrzymasz 
                        pieniądze. Jeśli sprawa się nie powiedzie, nic nie tracisz.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-border hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-aviation-blue/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-aviation-blue font-bold">?</span>
                        </div>
                        <span>Co jeśli linia twierdzi, że to były "nadzwyczajne okoliczności"?</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed">
                        To najczęstsza wymówka linii lotniczych. Jednak większość przypadków 
                        technicznych usterek, braków załogi czy opóźnień rotacji samolotu NIE 
                        jest nadzwyczajnymi okolicznościami według <a href="https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32004R0261" target="_blank" rel="nofollow noopener" className="text-aviation-blue hover:underline">rozporządzenia WE 261/2004</a>. 
                        Wyspecjalizowana firma wie, jak to udowodnić.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Powiązane Artykuły</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <Link href="/anulowany-lot">
                    <Card className="h-full border-2 hover:border-aviation-blue/50 hover:shadow-xl transition-all hover:-translate-y-1">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-aviation-blue/10 flex items-center justify-center mb-4">
                          <Plane className="w-6 h-6 text-aviation-blue" />
                        </div>
                        <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Kompleksowy przewodnik po prawach pasażera w przypadku anulowania lotu
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/odszkodowanie-za-lot">
                    <Card className="h-full border-2 hover:border-aviation-blue/50 hover:shadow-xl transition-all hover:-translate-y-1">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-gold-accent/10 flex items-center justify-center mb-4">
                          <Euro className="w-6 h-6 text-gold-accent" />
                        </div>
                        <CardTitle className="text-lg">Odszkodowanie za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Wszystko o odszkodowaniach: kwoty, procedury i Twoje prawa
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/paraliz-lotniska-amsterdam">
                    <Card className="h-full border-2 hover:border-aviation-blue/50 hover:shadow-xl transition-all hover:-translate-y-1">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-aviation-blue/10 flex items-center justify-center mb-4">
                          <AlertTriangle className="w-6 h-6 text-amber-600" />
                        </div>
                        <CardTitle className="text-lg">Paraliż Amsterdam</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Chaos na Schiphol - Twoje prawa jako pasażera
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
                <Link href="/odszkodowanie-za-lot" className="hover:text-primary transition-colors">Odszkodowanie</Link>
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