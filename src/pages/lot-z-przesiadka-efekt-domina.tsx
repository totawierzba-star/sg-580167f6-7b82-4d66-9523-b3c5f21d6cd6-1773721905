import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createFAQSchema } from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ArrowRight, Clock, Plane, AlertTriangle, CheckCircle2, XCircle, MapPin, Calendar, Euro, FileText, Scale, Shield, Gauge, Menu, ChevronDown } from "lucide-react";
import { useScroll } from "@/hooks/use-scroll";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { MobileMenu } from "@/components/MobileMenu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function LotZPrzesiadkaEfektDomina() {
  const { scrolled, scrollDirection } = useScroll();

  const articleSchema = createArticleSchema({
    headline: "Lot z przesiadką i efekt domina – Kto odpowiada za spóźnienie?",
    description: "Kompleksowy przewodnik wyjaśniający zasady odszkodowań przy lotach z przesiadką. Dowiedz się, kiedy przysługuje Ci rekompensata za efekt domina i jak liczyć opóźnienie na trasach łączonych.",
    author: {
      "@type": "Organization",
      name: "RekompensataLot.pl"
    },
    datePublished: "2026-01-28",
    dateModified: "2026-01-28",
    url: "https://rekompensatalot.pl/lot-z-przesiadka-efekt-domina"
  });

  const faqSchema = createFAQSchema([
    {
      question: "Czy otrzymam odszkodowanie, jeśli pierwszy lot był spóźniony tylko 20 minut, ale przez to straciłem przesiadkę?",
      answer: "Tak, jeśli wszystkie loty były na jednym bilecie (through ticket) i dotarłeś do miejsca docelowego z opóźnieniem powyżej 3 godzin. Nie ma znaczenia, jak małe było opóźnienie pierwszego segmentu – liczy się całkowity czas dotarcia do celu końcowego."
    },
    {
      question: "Jak liczy się opóźnienie przy lotach z przesiadką?",
      answer: "Opóźnienie liczy się od momentu dotarcia do ostatecznego miejsca przeznaczenia wskazanego na bilecie. Jeśli np. leciałeś Warszawa-Paryż-Nowy Jork i dotarłeś do Nowego Jorku z opóźnieniem 4 godzin, przysługuje Ci odszkodowanie – nawet jeśli pierwszy lot był spóźniony tylko 30 minut."
    },
    {
      question: "Co to jest through ticket i dlaczego to ważne?",
      answer: "Through ticket to bilet obejmujący wszystkie segmenty podróży zarezerwowane w jednej transakcji, z jednym numerem rezerwacji. Przy takim bilecie linia lotnicza odpowiada za całą trasę, więc efekt domina wywołany przez opóźnienie pierwszego lotu uprawnia do odszkodowania."
    },
    {
      question: "Czy dostanę odszkodowanie, jeśli kupiłem oddzielne bilety na każdy lot?",
      answer: "Niestety, zazwyczaj nie. Jeśli kupiłeś osobne bilety (tzw. self-transfer), każda linia odpowiada tylko za swój segment. Opóźnienie pierwszego lotu nie zobowiązuje drugiej linii do wypłaty odszkodowania za ucieczką połączenie."
    },
    {
      question: "Linia mówi, że opóźnienie pierwszego lotu było krótkie, więc nie należy mi się nic. Czy to prawda?",
      answer: "To nieprawda. Zgodnie z rozporządzeniem UE 261/2004, przy lotach łączonych liczy się opóźnienie w dotarciu do miejsca docelowego, nie opóźnienia poszczególnych segmentów. Jeśli ostateczne opóźnienie wyniosło ponad 3 godziny, masz prawo do rekompensaty."
    },
    {
      question: "Co jeśli linia lotnicza zaoferowała mi alternatywny lot, ale dotarłem do celu z 5-godzinnym opóźnieniem?",
      answer: "Nadal przysługuje Ci odszkodowanie. Fakt, że linia próbowała Cię przebukować, nie zmienia tego, że dotarłeś do miejsca docelowego z wielogodzinnym opóźnieniem. Liczy się faktyczny czas przybycia, nie intencje przewoźnika."
    },
    {
      question: "Czy linie lotnicze często odmawiają wypłaty przy efekcie domina?",
      answer: "Tak, to jeden z najczęstszych scenariuszy odrzucenia. Linie argumentują, że „każdy lot był osobno w normie” lub że „to nie nasza wina, tylko port lotniczy”. W rzeczywistości prawo jasno stanowi: liczy się całkowite opóźnienie w miejscu docelowym."
    },
    {
      question: "Jak udowodnić, że moje loty były na jednym bilecie?",
      answer: "Potrzebna jest kopia potwierdzenia rezerwacji (booking confirmation) z jednym numerem PNR dla wszystkich segmentów. To dowód, że loty były zarezerwowane jako jedna całość. Jeśli masz osobne potwierdzenia dla każdego lotu, to znak, że były to oddzielne bilety."
    }
  ]);

  const dominoScenarios = [
    {
      icon: Plane,
      title: "Scenariusz 1: Krótkie opóźnienie → utracona przesiadka",
      route: "Kraków → Amsterdam → Los Angeles",
      delay1: "Pierwszy lot opóźniony o 25 minut",
      delay2: "Utracona przesiadka w Amsterdamie",
      delay3: "Przebukowanie na lot 6 godzin później",
      result: "Całkowite opóźnienie: 5 godzin 25 minut w Los Angeles",
      compensation: "600 EUR – bo liczy się opóźnienie w miejscu docelowym",
      color: "border-l-4 border-l-blue-500"
    },
    {
      icon: Clock,
      title: "Scenariusz 2: Efekt domina z trzech lotów",
      route: "Gdańsk → Frankfurt → Dubaj → Bangkok",
      delay1: "Gdańsk-Frankfurt: 40 min opóźnienia",
      delay2: "Utracona przesiadka w Frankfurcie",
      delay3: "Przełożenie na następny lot do Dubaju → utracona przesiadka do Bangkoku",
      result: "Całkowite opóźnienie: 9 godzin w Bangkoku",
      compensation: "600 EUR – cała trasa na jednym bilecie",
      color: "border-l-4 border-l-purple-500"
    },
    {
      icon: MapPin,
      title: "Scenariusz 3: Ostatni odcinek w normie, ale efekt domina trwa",
      route: "Warszawa → Londyn → Nowy Jork",
      delay1: "Warszawa-Londyn: 3 godziny opóźnienia",
      delay2: "Utracona przesiadka w Londynie",
      delay3: "Londyn-Nowy Jork: wylot punktualny (lot zastępczy)",
      result: "Całkowite opóźnienie w Nowym Jorku: 4 godziny",
      compensation: "600 EUR – mimo że ostatni lot był punktualny",
      color: "border-l-4 border-l-green-500"
    }
  ];

  const comparisonData = [
    {
      criterion: "Typ biletu",
      throughTicket: "Wszystkie loty na jednym PNR",
      separateTickets: "Każdy lot osobny PNR",
      icon: FileText
    },
    {
      criterion: "Odpowiedzialność linii",
      throughTicket: "Linia odpowiada za całą trasę",
      separateTickets: "Każda linia tylko za swój segment",
      icon: Shield
    },
    {
      criterion: "Jak liczy się opóźnienie",
      throughTicket: "Od miejsca docelowego końcowego",
      separateTickets: "Każdy lot oddzielnie",
      icon: Gauge
    },
    {
      criterion: "Efekt domina",
      throughTicket: "Kwalifikuje do odszkodowania",
      separateTickets: "Nie kwalifikuje (każdy lot osobno)",
      icon: AlertTriangle
    },
    {
      criterion: "Utrata przesiadki",
      throughTicket: "Linia musi Cię przebukować i zapewnić opiekę",
      separateTickets: "Brak obowiązku – sam musisz kupić nowy bilet",
      icon: Plane
    },
    {
      criterion: "Wysokość odszkodowania",
      throughTicket: "Do 600 EUR (zależy od dystansu końcowego)",
      separateTickets: "Brak odszkodowania za utraconą przesiadkę",
      icon: Euro
    },
    {
      criterion: "Obowiązki przewoźnika",
      throughTicket: "Posiłki, hotel, transport (jeśli konieczne)",
      separateTickets: "Brak obowiązku – sam pokrywasz koszty",
      icon: CheckCircle2
    },
    {
      criterion: "Najczęstsze błędy pasażerów",
      throughTicket: "Myślą, że małe opóźnienie = brak praw",
      separateTickets: "Myślą, że mają takie same prawa jak przy through ticket",
      icon: XCircle
    }
  ];

  const commonMistakes = [
    {
      icon: XCircle,
      mistake: "„Pierwszy lot był spóźniony tylko 20 minut, więc nie mam prawa do odszkodowania”",
      truth: "Błąd! Jeśli loty były na jednym bilecie i dotarłeś do celu z opóźnieniem >3h, należy Ci się rekompensata – nawet jeśli pierwszy segment był spóźniony minimalnie.",
      color: "text-red-600"
    },
    {
      icon: AlertTriangle,
      mistake: "„Linia przebukowała mnie na inny lot, więc już się nie należy odszkodowanie”",
      truth: "Błąd! Przebukowanie nie anuluje Twojego prawa. Jeśli mimo przebukowania dotarłeś do celu z opóźnieniem >3h, odszkodowanie nadal przysługuje.",
      color: "text-orange-600"
    },
    {
      icon: Clock,
      mistake: "„Każdy lot był osobno punktualny, więc wszystko w porządku”",
      truth: "Błąd! Przy through ticket nie liczy się punktualność poszczególnych lotów, tylko czas dotarcia do miejsca docelowego. Efekt domina = podstawa do roszczenia.",
      color: "text-yellow-600"
    },
    {
      icon: FileText,
      mistake: "„Kupiłem bilety na jednej stronie, więc to through ticket”",
      truth: "Niekoniecznie! Niektóre platformy (np. Kiwi, Skyscanner) sprzedają oddzielne bilety jako pakiet. Sprawdź, czy masz jeden numer PNR, czy osobne potwierdzenia.",
      color: "text-blue-600"
    }
  ];

  const actionSteps = [
    {
      icon: FileText,
      step: "1. Sprawdź typ biletu",
      description: "Zweryfikuj, czy wszystkie loty są na jednym numerze rezerwacji (PNR). Jeśli tak – masz through ticket i pełne prawa do odszkodowania przy efekcie domina."
    },
    {
      icon: Clock,
      step: "2. Oblicz rzeczywiste opóźnienie",
      description: "Policz czas od zaplanowanego przybycia do miejsca docelowego końcowego do faktycznego przybycia. Jeśli >3h – kwalifikujesz się do rekompensaty."
    },
    {
      icon: FileText,
      step: "3. Zbierz dokumentację",
      description: "Potrzebujesz: potwierdzenia rezerwacji, kart pokładowych wszystkich lotów, dokumentacji opóźnień (zdjęcia tablic informacyjnych, emaile od linii)."
    },
    {
      icon: Scale,
      step: "4. Złóż reklamację lub skorzystaj z pomocy",
      description: "Możesz pisać sam do linii lotniczej (przygotuj się na odmowę i długą walkę) lub skorzystać z profesjonalnego serwisu, który zna wszystkie kruczki prawne."
    }
  ];

  return (
    <>
      <SEO
        title="Lot z przesiadką i efekt domina – Kto odpowiada za spóźnienie? | RekompensataLot.pl"
        description="Kompleksowy przewodnik o odszkodowaniach przy lotach z przesiadką. Dowiedz się, jak liczy się opóźnienie przy through ticket, kiedy efekt domina uprawnia do rekompensaty i jak uniknąć typowych błędów."
        url="https://rekompensatalot.pl/lot-z-przesiadka-efekt-domina"
        image="https://rekompensatalot.pl/og-image.png"
      />
      
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md" 
            : "bg-transparent"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2 group">
                <Plane className="h-6 w-6 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" />
                <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  RekompensataLot.pl
                </span>
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-1">
                <Link href="/">
                  <Button variant="ghost" size="sm">Strona główna</Button>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      Anulowanie <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/anulowany-lot">Anulowany lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowanie-lotu">Anulowanie lotu</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-anulowany">Lot anulowany</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      Zmiana lotu <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przesuniety">Lot przesunięty</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zmiana-godziny-odlotu">Zmiana godziny</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przelozony">Lot przełożony</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      Odszkodowania <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/odszkodowanie-za-lot">Odszkodowanie za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/rekompensata-za-lot">Rekompensata za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zwrot-za-lot">Zwrot za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-dochodzic-odszkodowania">Jak dochodzić odszkodowania</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/terminy-przedawnienia-roszczen">Terminy przedawnienia</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji-lotu">Błędy w reklamacji</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/samodzielnie-czy-z-prawnikiem">Samodzielnie czy z prawnikiem</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-z-przesiadka-efekt-domina">Lot z przesiadką</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      Firmy <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/firmy-odszkodowawcze">Firmy odszkodowawcze</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/porownanie-firm-odszkodowawczych">Porównanie firm</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <ThemeSwitch />
              </div>

              {/* Mobile Menu */}
              <div className="md:hidden flex items-center space-x-2">
                <ThemeSwitch />
                <MobileMenu />
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 hover:bg-blue-200">
              Loty z przesiadką
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 bg-clip-text text-transparent leading-tight">
              Lot z przesiadką i „efekt domina" – Kto odpowiada za spóźnienie?
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Pierwszy lot spóźniony tylko 20 minut, ale przez to utraciłeś przesiadkę i dotarłeś do celu 5 godzin później? 
              <strong className="text-foreground"> Nadal masz prawo do odszkodowania!</strong> Dowiedz się, jak działa „efekt domina" 
              i kiedy linia lotnicza musi zapłacić – nawet przy małym opóźnieniu początkowym.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Sprawdź swoją sprawę
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" asChild>
                <a href="#jak-liczyc">Jak liczyć opóźnienie</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Alert Box */}
        <section className="py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <Alert className="border-l-4 border-l-blue-500 bg-blue-50 dark:bg-blue-950/30">
              <AlertTriangle className="h-5 w-5 text-blue-600" />
              <AlertDescription className="text-base">
                <strong className="text-blue-900 dark:text-blue-100">Kluczowa zasada:</strong> Przy lotach na jednym bilecie (tzw. through ticket) 
                <strong> nie ma znaczenia, jak małe było opóźnienie pierwszego segmentu</strong>. Liczy się całkowity czas dotarcia 
                do miejsca docelowego końcowego. Jeśli przekroczył 3 godziny – masz prawo do rekompensaty do 600 EUR.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* Co to jest efekt domina */}
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Clock className="h-8 w-8 text-blue-600" />
                Czym jest „efekt domina" przy lotach z przesiadką?
              </h2>
              <div className="prose prose-lg max-w-none dark:prose-invert">
                <p className="text-lg leading-relaxed">
                  <strong>Efekt domina</strong> to sytuacja, w której niewielkie opóźnienie pierwszego lotu powoduje <strong>lawinę konsekwencji</strong>: 
                  utraconą przesiadkę, konieczność przebukowania, wielogodzinne oczekiwanie na kolejny lot i ostatecznie – 
                  <strong> dotarcie do celu z gigantycznym opóźnieniem</strong>.
                </p>

                <p className="text-lg leading-relaxed mt-4">
                  Przykład: Lecisz z Warszawy do Nowego Jorku przez Londyn. Pierwszy lot (Warszawa-Londyn) jest spóźniony 30 minut. 
                  Przez te pół godziny <strong>uciekła Ci przesiadka do Nowego Jorku</strong>. Linia przebukuje Cię na następny lot – 
                  ale ten jest dopiero za 6 godzin. W efekcie <strong>dotarłeś do Nowego Jorku z 6,5-godzinnym opóźnieniem</strong> 
                  – mimo że pierwszy lot był spóźniony tylko minimalnie.
                </p>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg p-6 my-6 border-l-4 border-l-blue-500">
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-blue-600" />
                    Najważniejsza zasada prawna
                  </h3>
                  <p className="text-base leading-relaxed mb-0">
                    Rozporządzenie UE 261/2004 jasno stanowi: przy lotach na <strong>jednym bilecie</strong> (tzw. through ticket) 
                    opóźnienie liczy się od <strong>momentu dotarcia do miejsca docelowego końcowego</strong>, nie od poszczególnych segmentów. 
                    Jeśli całkowite opóźnienie przekroczyło 3 godziny, <strong>przysługuje Ci odszkodowanie do 600 EUR</strong> 
                    – niezależnie od tego, jak małe było początkowe opóźnienie.
                  </p>
                </div>

                <p className="text-lg leading-relaxed">
                  <strong>Kluczowe pojęcie: Through ticket</strong> (bilet przelotowy) to rezerwacja obejmująca wszystkie segmenty podróży 
                  w jednej transakcji, z <strong>jednym numerem PNR</strong>. Dzięki temu linia lotnicza odpowiada za całą trasę 
                  – i to ona ponosi odpowiedzialność za efekt domina.
                </p>
              </div>
            </div>

            <Separator />

            {/* Realne scenariusze */}
            <div id="scenariusze">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Plane className="h-8 w-8 text-purple-600" />
                Realne scenariusze: Jak efekt domina działa w praktyce
              </h2>

              <div className="grid gap-6">
                {dominoScenarios.map((scenario, index) => (
                  <Card key={index} className={`p-6 hover:shadow-lg transition-shadow ${scenario.color}`}>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                        <scenario.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-3">{scenario.title}</h3>
                        <div className="space-y-2 text-muted-foreground">
                          <p className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-blue-600" />
                            <strong>Trasa:</strong> {scenario.route}
                          </p>
                          <p className="flex items-start gap-2">
                            <Clock className="h-4 w-4 text-orange-600 mt-1" />
                            <span>
                              <strong>Co się stało:</strong><br />
                              • {scenario.delay1}<br />
                              • {scenario.delay2}<br />
                              • {scenario.delay3}
                            </span>
                          </p>
                          <p className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <strong>Rezultat:</strong> {scenario.result}
                          </p>
                        </div>
                        <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border-l-4 border-l-green-500">
                          <p className="text-base font-semibold text-green-900 dark:text-green-100 flex items-center gap-2">
                            <Euro className="h-5 w-5" />
                            {scenario.compensation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Sprawdź, ile możesz dostać za swój lot
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            <Separator />

            {/* Porównanie: through ticket vs oddzielne bilety */}
            <div id="jak-liczyc">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-600" />
                Through ticket vs oddzielne bilety – kluczowa różnica
              </h2>

              <Alert className="mb-8 bg-yellow-50 dark:bg-yellow-950/30 border-l-4 border-l-yellow-500">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <AlertDescription>
                  <strong>Uwaga!</strong> Typ biletu decyduje o tym, czy masz prawo do odszkodowania przy efekcie domina. 
                  Sprawdź poniżej, jaka jest różnica między through ticket a oddzielnymi biletami.
                </AlertDescription>
              </Alert>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <th className="p-4 text-left font-semibold">Kryterium</th>
                      <th className="p-4 text-left font-semibold">Through Ticket (1 PNR)</th>
                      <th className="p-4 text-left font-semibold">Oddzielne bilety</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-900/50" : "bg-white dark:bg-gray-800"}>
                        <td className="p-4 font-medium flex items-center gap-2">
                          <row.icon className="h-5 w-5 text-blue-600" />
                          {row.criterion}
                        </td>
                        <td className="p-4 text-green-700 dark:text-green-400">{row.throughTicket}</td>
                        <td className="p-4 text-red-700 dark:text-red-400">{row.separateTickets}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg p-6 border-l-4 border-l-blue-500">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-blue-600" />
                  Jak sprawdzić, jaki masz bilet?
                </h3>
                <ul className="space-y-2 text-base">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Through ticket:</strong> Jedno potwierdzenie rezerwacji z jednym numerem PNR dla wszystkich lotów. 
                    Przykład: PNR ABC123 obejmuje loty Warszawa-Amsterdam-Bangkok.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Oddzielne bilety:</strong> Dwa lub więcej potwierdzeń, każde z osobnym numerem PNR. 
                    Przykład: PNR ABC123 (Warszawa-Amsterdam) + PNR XYZ789 (Amsterdam-Bangkok).</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator />

            {/* Najczęstsze błędy pasażerów */}
            <div id="bledy">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <XCircle className="h-8 w-8 text-red-600" />
                Najczęstsze błędy pasażerów przy lotach z przesiadką
              </h2>

              <div className="grid gap-6">
                {commonMistakes.map((item, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg bg-red-100 dark:bg-red-950/30 ${item.color}`}>
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2 text-red-900 dark:text-red-100">
                          Błędne przekonanie:
                        </h3>
                        <p className="text-muted-foreground mb-3 italic">
                          {item.mistake}
                        </p>
                        <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border-l-4 border-l-green-500">
                          <p className="text-sm font-semibold text-green-900 dark:text-green-100 mb-1">
                            ✓ Prawda jest taka:
                          </p>
                          <p className="text-sm text-green-800 dark:text-green-200">
                            {item.truth}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Alert className="mt-8 bg-red-50 dark:bg-red-950/30 border-l-4 border-l-red-500">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <AlertDescription>
                  <strong>Pamiętaj:</strong> Linie lotnicze często wykorzystują te błędne przekonania pasażerów, aby odrzucić reklamacje. 
                  Nie daj się nabrać! Jeśli masz through ticket i dotarłeś do celu z opóźnieniem &gt;3h, <strong>masz prawo do odszkodowania</strong> 
                  – bez względu na to, co powie linia.
                </AlertDescription>
              </Alert>
            </div>

            <Separator />

            {/* Jak działać krok po kroku */}
            <div id="jak-dzialac">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Scale className="h-8 w-8 text-purple-600" />
                Jak dochodzić odszkodowania przy efekcie domina?
              </h2>

              <div className="grid gap-6">
                {actionSteps.map((step, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-purple-500">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{step.step}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg p-6 border-l-4 border-l-blue-500">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  Samodzielnie czy z pomocą profesjonalistów?
                </h3>
                <p className="text-base leading-relaxed mb-4">
                  Sprawy związane z efektem domina są <strong>jednymi z najtrudniejszych</strong> w reklamacjach lotniczych. 
                  Linie często argumentują, że „pierwszy lot był w normie”, „to wina portu lotniczego” lub „przebukowanie anulowało roszczenie".
                </p>
                <p className="text-base leading-relaxed mb-4">
                  <strong>Pisanie samemu:</strong> Przygotuj się na długą walkę, wielokrotne odrzucenia i konieczność znajomości 
                  rozporządzenia UE 261/2004. Skuteczność: ~15-30% (linie często ignorują reklamacje indywidualne).
                </p>
                <p className="text-base leading-relaxed mb-0">
                  <strong>Skorzystanie z profesjonalnego serwisu:</strong> Specjaliści znają wszystkie kruczki prawne, 
                  mają bazę precedensów i doświadczenie w prowadzeniu spraw sądowych. Skuteczność: ~80-95%. 
                  Prowizja tylko w przypadku sukcesu (zazwyczaj 25-35% odzyskanej kwoty). <strong>Zero ryzyka finansowego</strong>.
                </p>
              </div>

              <div className="mt-8 text-center">
                <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Złóż wniosek o rekompensatę – bez ryzyka
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <p className="text-sm text-muted-foreground mt-3">
                  Płacisz tylko w przypadku sukcesu • Bez ukrytych kosztów • Proces online w 5 minut
                </p>
              </div>
            </div>

            <Separator />

            {/* FAQ */}
            <div id="faq">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-600" />
                Najczęściej zadawane pytania
              </h2>

              <div className="space-y-4">
                {faqSchema.mainEntity.map((faq: { name: string; acceptedAnswer: { text: string } }, index: number) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0" />
                      {faq.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed pl-7">
                      {faq.acceptedAnswer.text}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Podsumowanie */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8" />
                Podsumowanie: Nie daj się oszukać liniom lotniczym
              </h2>
              <div className="space-y-4 text-lg">
                <p className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span><strong>Przy through ticket</strong> (jednym bilecie) efekt domina uprawnia do odszkodowania – nawet jeśli początkowe opóźnienie było małe.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span><strong>Liczy się całkowity czas dotarcia</strong> do miejsca docelowego końcowego, nie opóźnienia poszczególnych lotów.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span><strong>Opóźnienie &gt;3h = do 600 EUR</strong> rekompensaty, zależnie od dystansu całej trasy.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span><strong>Nie ma znaczenia</strong>, że linia Cię przebukował – jeśli i tak dotarłeś spóźniony, należy Ci się odszkodowanie.</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <span><strong>Samodzielne reklamacje są trudne</strong> – linie często odrzucają wnioski przy efekcie domina. Profesjonalna pomoc zwiększa szanse sukcesu z 15% do 90%.</span>
                </p>
              </div>

              <div className="mt-8 text-center">
                <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="secondary" className="group">
                    Rozpocznij procedurę odszkodowania
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Related Articles */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Przeczytaj również:</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link href="/samodzielnie-czy-z-prawnikiem">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      <Scale className="h-5 w-5 text-blue-600" />
                      Samodzielnie czy z prawnikiem?
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Porównanie skuteczności pisania reklamacji samemu vs. skorzystanie z profesjonalnej pomocy prawnej.
                    </p>
                  </Card>
                </Link>

                <Link href="/bledy-w-reklamacji-lotu">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-red-600" />
                      5 błędów w reklamacji lotu
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Odkryj najczęstsze błędy, które pasażerowie popełniają przy składaniu reklamacji i dowiedz się, jak ich uniknąć.
                    </p>
                  </Card>
                </Link>

                <Link href="/jak-dochodzic-odszkodowania">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-purple-600" />
                      Jak dochodzić odszkodowania?
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Pełen przewodnik krok po kroku: od złożenia reklamacji po uzyskanie pieniędzy od linii lotniczej.
                    </p>
                  </Card>
                </Link>

                <Link href="/terminy-przedawnienia-roszczen">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-orange-600" />
                      Terminy przedawnienia roszczeń
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Jak długo możesz dochodzić odszkodowania? Sprawdź terminy przedawnienia w różnych krajach i nie daj się zaskoczyć.
                    </p>
                  </Card>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Plane className="h-6 w-6 text-blue-400" />
                <span className="font-bold text-xl text-white">RekompensataLot.pl</span>
              </div>
              <p className="text-sm">
                Niezależny portal informacyjny o prawach pasażerów lotniczych i możliwościach uzyskania rekompensaty za zakłócenia w podróży.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Anulowanie</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/anulowany-lot" className="hover:text-white transition-colors">Anulowany lot</Link></li>
                <li><Link href="/anulowanie-lotu" className="hover:text-white transition-colors">Anulowanie lotu</Link></li>
                <li><Link href="/lot-anulowany" className="hover:text-white transition-colors">Lot anulowany</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Zmiana lotu</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/lot-przesuniety" className="hover:text-white transition-colors">Lot przesunięty</Link></li>
                <li><Link href="/zmiana-godziny-odlotu" className="hover:text-white transition-colors">Zmiana godziny</Link></li>
                <li><Link href="/lot-przelozony" className="hover:text-white transition-colors">Lot przełożony</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Poradniki</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/odszkodowanie-za-lot" className="hover:text-white transition-colors">Odszkodowanie za lot</Link></li>
                <li><Link href="/rekompensata-za-lot" className="hover:text-white transition-colors">Rekompensata za lot</Link></li>
                <li><Link href="/jak-dochodzic-odszkodowania" className="hover:text-white transition-colors">Jak dochodzić odszkodowania</Link></li>
                <li><Link href="/terminy-przedawnienia-roszczen" className="hover:text-white transition-colors">Terminy przedawnienia</Link></li>
                <li><Link href="/bledy-w-reklamacji-lotu" className="hover:text-white transition-colors">Błędy w reklamacji</Link></li>
                <li><Link href="/samodzielnie-czy-z-prawnikiem" className="hover:text-white transition-colors">Samodzielnie czy z prawnikiem</Link></li>
                <li><Link href="/lot-z-przesiadka-efekt-domina" className="hover:text-white transition-colors">Lot z przesiadką</Link></li>
                <li><Link href="/firmy-odszkodowawcze" className="hover:text-white transition-colors">Firmy odszkodowawcze</Link></li>
                <li><Link href="/porownanie-firm-odszkodowawczych" className="hover:text-white transition-colors">Porównanie firm</Link></li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-gray-700" />

          <div className="max-w-7xl mx-auto text-center text-sm">
            <p>&copy; 2026 RekompensataLot.pl. Wszystkie prawa zastrzeżone.</p>
            <p className="mt-2 text-gray-400">
              Portal informacyjny. Nie świadczymy usług prawnych. Informacje mają charakter edukacyjny.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}