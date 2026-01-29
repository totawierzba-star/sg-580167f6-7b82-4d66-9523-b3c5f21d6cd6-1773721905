import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createFAQSchema, createBreadcrumbSchema } from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, CheckCircle, XCircle, Clock, Euro, Scale, FileText, Users, TrendingUp, AlertTriangle, ChevronDown } from "lucide-react";
import { useScroll } from "@/hooks/use-scroll";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MobileMenu } from "@/components/MobileMenu";

export default function SamodzielnieCzyZPrawnikiem() {
  const { scrolled, scrollDirection } = useScroll();

  const comparisonData = {
    samodzielnie: {
      title: "Reklamacja samodzielna",
      pros: [
        { text: "Brak prowizji – wszystkie pieniądze dla Ciebie", icon: Euro },
        { text: "Pełna kontrola nad procesem", icon: FileText },
        { text: "Natychmiastowy start – bez oczekiwania", icon: Clock },
        { text: "Brak konieczności dzielenia się danymi", icon: Users }
      ],
      cons: [
        { text: "Automatyczne odmowy od linii lotniczych", icon: XCircle },
        { text: "Brak znajomości procedur prawnych", icon: Scale },
        { text: "Czasochłonny proces (miesiące korespondencji)", icon: Clock },
        { text: "Niska skuteczność bez doświadczenia prawniczego", icon: TrendingUp },
        { text: "Ryzyko błędów formalnych", icon: AlertTriangle }
      ],
      color: "blue"
    },
    profesjonalnie: {
      title: "Z profesjonalnym serwisem",
      pros: [
        { text: "Wysoka skuteczność (70-90% spraw)", icon: TrendingUp },
        { text: "Oszczędność czasu – zero biurokracji", icon: Clock },
        { text: "Znajomość taktyk linii lotniczych", icon: Scale },
        { text: "Profesjonalna eskalacja i reprezentacja", icon: Users },
        { text: "Brak ryzyka finansowego (no win, no fee)", icon: Euro }
      ],
      cons: [
        { text: "Prowizja od kwoty odszkodowania (25-35%)", icon: Euro },
        { text: "Konieczność udostępnienia dokumentów", icon: FileText }
      ],
      color: "green"
    }
  };

  const decisionFactors = [
    {
      title: "Wartość roszczenia",
      description: "Dla kwot 250-600 € prowizja jest ekonomicznie uzasadniona. Przy wyższych kwotach różnica jest bardziej odczuwalna.",
      recommendation: "Powyżej 400 € warto rozważyć profesjonalną pomoc"
    },
    {
      title: "Dostępny czas",
      description: "Samodzielna reklamacja wymaga miesięcy korespondencji, śledzenia odpowiedzi i wielokrotnego reagowania na odmowy.",
      recommendation: "Brak czasu = profesjonalny serwis"
    },
    {
      title: "Doświadczenie prawnicze",
      description: "Znajomość Rozporządzenia UE 261/2004, procedur eskalacyjnych i taktyk linii lotniczych znacząco zwiększa szanse.",
      recommendation: "Brak doświadczenia = niższa skuteczność"
    },
    {
      title: "Kompleksowość sprawy",
      description: "Proste przypadki (jasne opóźnienie >3h) łatwiej załatwić samemu. Złożone sytuacje wymagają ekspertyzy.",
      recommendation: "Skomplikowana sprawa = potrzebna pomoc prawna"
    }
  ];

  const processComparison = [
    {
      stage: "Złożenie reklamacji",
      samodzielnie: "Musisz sam znaleźć formularz, wypełnić poprawnie i wysłać",
      profesjonalnie: "Wypełniasz prosty formularz online – resztą zajmuje się serwis",
      winner: "profesjonalnie"
    },
    {
      stage: "Odpowiedź linii",
      samodzielnie: "Często automatyczna odmowa z ogólnymi argumentami",
      profesjonalnie: "Profesjonalna analiza odpowiedzi i przygotowanie kontrargumentów",
      winner: "profesjonalnie"
    },
    {
      stage: "Eskalacja",
      samodzielnie: "Samodzielne pisanie kolejnych pism, bez znajomości procedur",
      profesjonalnie: "Automatyczna eskalacja przez prawników ze znajomością systemu",
      winner: "profesjonalnie"
    },
    {
      stage: "Postępowanie sądowe",
      samodzielnie: "Konieczność zatrudnienia prawnika na własny koszt lub rezygnacja",
      profesjonalnie: "Pełna reprezentacja bez dodatkowych kosztów",
      winner: "profesjonalnie"
    },
    {
      stage: "Czas realizacji",
      samodzielnie: "6-18 miesięcy (lub więcej przy błędach)",
      profesjonalnie: "3-9 miesięcy średnio",
      winner: "profesjonalnie"
    },
    {
      stage: "Skuteczność",
      samodzielnie: "20-40% (wiele osób rezygnuje po pierwszej odmowie)",
      profesjonalnie: "70-90% zakończonych sukcesem",
      winner: "profesjonalnie"
    }
  ];

  const realScenarios = [
    {
      title: "Scenariusz 1: Prosty przypadek",
      situation: "Lot opóźniony o 4 godziny, jasna przyczyna techniczna, linia potwierdza opóźnienie",
      recommendation: "Można spróbować samodzielnie",
      reason: "Proste, udokumentowane przypadki mają wyższe szanse powodzenia bez pomocy prawnej"
    },
    {
      title: "Scenariusz 2: Odmowa z powodu „nadzwyczajnych okoliczności”",
      situation: "Linia twierdzi, że opóźnienie było poza jej kontrolą (np. warunki pogodowe, strajk)",
      recommendation: "Profesjonalny serwis",
      reason: "Wymaga znajomości orzecznictwa i umiejętności weryfikacji argumentów linii"
    },
    {
      title: "Scenariusz 3: Wielokrotne przesunięcia lotu",
      situation: "Lot zmieniany kilka razy, trudno ustalić rzeczywistą przyczynę",
      recommendation: "Profesjonalny serwis",
      reason: "Złożone przypadki wymagają analizy prawnej i doświadczenia w podobnych sprawach"
    },
    {
      title: "Scenariusz 4: Linia ignoruje korespondencję",
      situation: "Wysłałeś reklamację, ale nie otrzymujesz odpowiedzi lub dostajesz ogólniki",
      recommendation: "Profesjonalny serwis",
      reason: "Potrzebna eskalacja i presja prawna, której indywidualny pasażer nie może wywrzeć"
    }
  ];

  const mythBusting = [
    {
      myth: "Profesjonalne serwisy zawsze wygrywają sprawy",
      truth: "Nie każda sprawa ma podstawy prawne. Dobre serwisy oceniają szanse przed przyjęciem zlecenia."
    },
    {
      myth: "Samodzielna reklamacja zawsze kończy się odmową",
      truth: "W prostych, dobrze udokumentowanych przypadkach linie czasem wypłacają odszkodowanie od razu."
    },
    {
      myth: "Prowizja 30% to za dużo",
      truth: "30% z 600 € (180 €) vs. 100% z 0 € (bo linia odrzuciła reklamację). Liczy się efekt końcowy."
    },
    {
      myth: "Mogę najpierw spróbować sam, a potem oddać sprawę",
      truth: "Można, ale niektóre błędy w początkowej korespondencji mogą utrudnić późniejszą pomoc prawną."
    }
  ];

  const articleSchema = createArticleSchema({
    headline: "Samodzielnie czy z prawnikiem? Jak skutecznie walczyć o odszkodowanie za lot",
    description: "Kompleksowe porównanie samodzielnego dochodzenia odszkodowania od linii lotniczych vs. skorzystanie z profesjonalnego serwisu. Poznaj plusy, minusy i realną skuteczność każdej metody.",
    datePublished: "2026-01-28",
    dateModified: "2026-01-28",
    image: "https://rekompensatalot.pl/og-image.png",
    url: "https://rekompensatalot.pl/samodzielnie-czy-z-prawnikiem"
  });

  const faqSchema = createFAQSchema([
    {
      question: "Czy warto składać reklamację samodzielnie?",
      answer: "W prostych przypadkach (jasne opóźnienie >3h, dobra dokumentacja) można spróbować samodzielnie. W skomplikowanych sprawach lub po otrzymaniu odmowy lepiej skorzystać z profesjonalnej pomocy."
    },
    {
      question: "Ile kosztuje profesjonalny serwis odszkodowawczy?",
      answer: "Większość działa na zasadzie „no win, no fee” – prowizja 25-35% tylko w przypadku sukcesu. Brak ryzyka finansowego dla pasażera."
    },
    {
      question: "Jaka jest skuteczność samodzielnej reklamacji?",
      answer: "Około 20-40%, ponieważ linie automatycznie odrzucają większość roszczeń, a pasażerowie często rezygnują po pierwszej odmowie."
    },
    {
      question: "Jaka jest skuteczność profesjonalnych serwisów?",
      answer: "70-90% spraw kończy się sukcesem dzięki znajomości procedur, doświadczeniu prawniczemu i możliwości eskalacji do sądu."
    },
    {
      question: "Czy mogę najpierw spróbować sam, a potem oddać sprawę profesjonalistom?",
      answer: "Tak, ale uwaga: błędy w początkowej korespondencji (np. akceptacja vouchera, przyznanie się do błędnych faktów) mogą utrudnić lub uniemożliwić późniejszą pomoc."
    },
    {
      question: "Ile czasu zajmuje samodzielne dochodzenie odszkodowania?",
      answer: "Zazwyczaj 6-18 miesięcy, w zależności od współpracy linii lotniczej i ewentualnych błędów proceduralnych."
    },
    {
      question: "Ile czasu zajmuje proces z profesjonalnym serwisem?",
      answer: "Średnio 3-9 miesięcy, ponieważ profesjonaliści znają najskuteczniejsze ścieżki eskalacji."
    },
    {
      question: "Czy linie lotnicze traktują poważniej profesjonalne serwisy?",
      answer: "Tak. Profesjonalne serwisy mają działy prawne, znają orzecznictwo i są gotowe iść do sądu – to wywiera realną presję."
    }
  ]);

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Strona główna", url: "https://rekompensatalot.pl" },
    { name: "Poradniki", url: "https://rekompensatalot.pl/#poradniki" },
    { name: "Samodzielnie czy z prawnikiem", url: "https://rekompensatalot.pl/samodzielnie-czy-z-prawnikiem" }
  ]);

  return (
    <>
      <SEO
        title="Samodzielnie czy z prawnikiem? Jak skutecznie walczyć o pieniądze | RekompensataLot.pl"
        description="Porównanie samodzielnego dochodzenia odszkodowania za lot vs. profesjonalny serwis. Skuteczność, koszty, czas – co się bardziej opłaca?"
        url="https://rekompensatalot.pl/samodzielnie-czy-z-prawnikiem"
        image="https://rekompensatalot.pl/og-image.png"
      />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg" 
            : "bg-transparent"
        } ${scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 md:h-20">
              <Link href="/" className="flex items-center space-x-2 group">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <span className="text-white font-bold text-sm md:text-lg">RL</span>
                </div>
                <span className="font-bold text-lg md:text-xl bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  RekompensataLot.pl
                </span>
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                <Link href="/">
                  <Button variant="ghost" size="sm" className="text-sm lg:text-base">
                    Strona główna
                  </Button>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-sm lg:text-base">
                      Anulowanie <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/anulowany-lot" className="cursor-pointer">Anulowany lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowanie-lotu" className="cursor-pointer">Anulowanie lotu</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-anulowany" className="cursor-pointer">Lot anulowany</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-sm lg:text-base">
                      Zmiana lotu <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przesuniety" className="cursor-pointer">Lot przesunięty</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zmiana-godziny-odlotu" className="cursor-pointer">Zmiana godziny</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przelozony" className="cursor-pointer">Lot przełożony</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-sm lg:text-base">
                      Odszkodowania <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/odszkodowanie-za-lot" className="cursor-pointer">Odszkodowanie za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/rekompensata-za-lot" className="cursor-pointer">Rekompensata za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zwrot-za-lot" className="cursor-pointer">Zwrot za lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-wydac-odszkodowanie" className="cursor-pointer">Jak wydać odszkodowanie</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/paraliz-lotniska-amsterdam" className="cursor-pointer">Paraliż Amsterdamu</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-dochodzic-odszkodowania" className="cursor-pointer">Jak dochodzić</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/terminy-przedawnienia-roszczen" className="cursor-pointer">Terminy przedawnienia</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji-lotu" className="cursor-pointer">Błędy w reklamacji</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/samodzielnie-czy-z-prawnikiem" className="cursor-pointer">Samodzielnie czy z prawnikiem</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-z-przesiadka-efekt-domina" className="cursor-pointer">Lot z przesiadką</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-sm lg:text-base">
                      Firmy <ChevronDown className="ml-1 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/firmy-odszkodowawcze" className="cursor-pointer">Firmy odszkodowawcze</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/porownanie-firm-odszkodowawczych" className="cursor-pointer">Porównanie firm</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dlaczego-linie-odrzucaja-wnioski" className="cursor-pointer">Dlaczego odrzucają</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Mobile Menu */}
              <MobileMenu />
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="pt-24 md:pt-32 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              Porównanie metod
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-900 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight">
              Samodzielnie czy z prawnikiem?<br />Jak skutecznie walczyć o pieniądze
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Obiektywne porównanie: reklamacja własna vs. profesjonalny serwis.<br className="hidden sm:inline" />
              Poznaj realną skuteczność, koszty i czas każdej metody.
            </p>
          </div>
        </div>

        {/* Quick Summary */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border-2 border-blue-200 dark:border-blue-800">
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FileText className="h-6 w-6 text-blue-600" />
                    Samodzielnie
                  </h3>
                  <div className="space-y-2 text-sm md:text-base">
                    <p className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Brak prowizji</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Skuteczność 20-40%</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Czas: 6-18 miesięcy</span>
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Scale className="h-6 w-6 text-purple-600" />
                    Z profesjonalistami
                  </h3>
                  <div className="space-y-2 text-sm md:text-base">
                    <p className="flex items-start gap-2">
                      <Euro className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>Prowizja 25-35%</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Skuteczność 70-90%</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Czas: 3-9 miesięcy</span>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-16">
          
          {/* Introduction */}
          <section>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                Otrzymałeś odszkodowanie za zakłócony lot? A może linia lotnicza odrzuciła Twoją reklamację? 
                Wielu pasażerów staje przed dylematem: <strong>czy walczyć samodzielnie, czy zlecić sprawę profesjonalistom</strong>?
              </p>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                Poniżej znajdziesz obiektywne porównanie obu ścieżek – z realnymi danymi, plusami, minusami 
                i praktycznymi scenariuszami, które pomogą Ci podjąć świadomą decyzję.
              </p>
            </div>
          </section>

          {/* Detailed Comparison */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Szczegółowe porównanie metod
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Samodzielnie */}
              <Card className="border-2 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-6 text-blue-700 dark:text-blue-400">
                    {comparisonData.samodzielnie.title}
                  </h3>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Zalety
                    </h4>
                    <ul className="space-y-3">
                      {comparisonData.samodzielnie.pros.map((pro, idx) => {
                        const Icon = pro.icon;
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <Icon className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{pro.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-red-600" />
                      Wady
                    </h4>
                    <ul className="space-y-3">
                      {comparisonData.samodzielnie.cons.map((con, idx) => {
                        const Icon = con.icon;
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <Icon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{con.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Profesjonalnie */}
              <Card className="border-2 border-green-200 dark:border-green-800">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-400">
                    {comparisonData.profesjonalnie.title}
                  </h3>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Zalety
                    </h4>
                    <ul className="space-y-3">
                      {comparisonData.profesjonalnie.pros.map((pro, idx) => {
                        const Icon = pro.icon;
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <Icon className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{pro.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-red-600" />
                      Wady
                    </h4>
                    <ul className="space-y-3">
                      {comparisonData.profesjonalnie.cons.map((con, idx) => {
                        const Icon = con.icon;
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <Icon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{con.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Process Comparison Table */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Porównanie etapów procesu
            </h2>
            <Card>
              <CardContent className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                        <th className="text-left p-3 font-semibold">Etap</th>
                        <th className="text-left p-3 font-semibold">Samodzielnie</th>
                        <th className="text-left p-3 font-semibold">Profesjonalnie</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processComparison.map((row, idx) => (
                        <tr key={idx} className="border-b border-gray-100 dark:border-gray-800">
                          <td className="p-3 font-medium">{row.stage}</td>
                          <td className="p-3 text-sm text-gray-600 dark:text-gray-400">
                            {row.samodzielnie}
                          </td>
                          <td className="p-3 text-sm">
                            <span className={row.winner === "profesjonalnie" ? "text-green-600 dark:text-green-400 font-medium" : ""}>
                              {row.profesjonalnie}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Decision Factors */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Od czego zależy najlepsza decyzja?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {decisionFactors.map((factor, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">{factor.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                      {factor.description}
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg">
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                        ✓ {factor.recommendation}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Real Scenarios */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Realne scenariusze – co wybrać?
            </h2>
            <div className="space-y-6">
              {realScenarios.map((scenario, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3">{scenario.title}</h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      <strong>Sytuacja:</strong> {scenario.situation}
                    </p>
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-4 rounded-lg border-l-4 border-green-500">
                      <p className="font-semibold text-green-900 dark:text-green-100 mb-2">
                        Rekomendacja: {scenario.recommendation}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {scenario.reason}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Myth Busting */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Mity i fakty
            </h2>
            <div className="space-y-4">
              {mythBusting.map((item, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <XCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2 text-red-700 dark:text-red-400">
                          Mit: {item.myth}
                        </h3>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 mt-3 ml-10">
                      <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="font-medium text-green-700 dark:text-green-400">
                          Prawda: {item.truth}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Final Recommendation */}
          <section>
            <Card className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 border-2 border-blue-300 dark:border-blue-700">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold mb-6">Podsumowanie</h2>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-lg leading-relaxed mb-4">
                    <strong>Kiedy składać reklamację samodzielnie?</strong>
                  </p>
                  <ul className="text-left mb-6">
                    <li>Masz czas i cierpliwość do miesięcy korespondencji</li>
                    <li>Sprawa jest prosta i dobrze udokumentowana</li>
                    <li>Znasz procedury prawne lub jesteś gotów się ich nauczyć</li>
                  </ul>
                  
                  <p className="text-lg leading-relaxed mb-4">
                    <strong>Kiedy skorzystać z profesjonalnej pomocy?</strong>
                  </p>
                  <ul className="text-left mb-6">
                    <li>Otrzymałeś odmowę z powodu „nadzwyczajnych okoliczności”</li>
                    <li>Sprawa jest skomplikowana (wielokrotne zmiany, niejasne przyczyny)</li>
                    <li>Zależy Ci na czasie i wysokiej skuteczności</li>
                    <li>Linia ignoruje Twoją korespondencję</li>
                  </ul>

                  <div className="bg-white/50 dark:bg-gray-900/50 p-6 rounded-lg mt-6">
                    <p className="text-xl font-bold text-blue-700 dark:text-blue-400 mb-3">
                      Pamiętaj: Liczy się efekt końcowy
                    </p>
                    <p className="text-base">
                      70% z 600 € (420 €) z pomocą profesjonalistów<br />
                      to więcej niż 0 € po samodzielnej odmowie.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      Sprawdź swoją sprawę <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/jak-dochodzic-odszkodowania">
                    <Button size="lg" variant="outline">
                      Jak samodzielnie dochodzić
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* FAQ Section */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Najczęściej zadawane pytania
            </h2>
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Czy warto składać reklamację samodzielnie?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    W prostych przypadkach (jasne opóźnienie &gt;3h, dobra dokumentacja) można spróbować samodzielnie. 
                    W skomplikowanych sprawach lub po otrzymaniu odmowy lepiej skorzystać z profesjonalnej pomocy.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Ile kosztuje profesjonalny serwis odszkodowawczy?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Większość działa na zasadzie „no win, no fee” – prowizja 25-35% tylko w przypadku sukcesu. 
                    Brak ryzyka finansowego dla pasażera.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Jaka jest skuteczność samodzielnej reklamacji?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Około 20-40%, ponieważ linie automatycznie odrzucają większość roszczeń, 
                    a pasażerowie często rezygnują po pierwszej odmowie.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Jaka jest skuteczność profesjonalnych serwisów?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    70-90% spraw kończy się sukcesem dzięki znajomości procedur, doświadczeniu prawniczemu 
                    i możliwości eskalacji do sądu.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">
                    Czy mogę najpierw spróbować sam, a potem oddać sprawę profesjonalistom?
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Tak, ale uwaga: błędy w początkowej korespondencji (np. akceptacja vouchera, 
                    przyznanie się do błędnych faktów) mogą utrudnić lub uniemożliwić późniejszą pomoc.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Ile czasu zajmuje samodzielne dochodzenie odszkodowania?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Zazwyczaj 6-18 miesięcy, w zależności od współpracy linii lotniczej i ewentualnych błędów proceduralnych.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Ile czasu zajmuje proces z profesjonalnym serwisem?</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Średnio 3-9 miesięcy, ponieważ profesjonaliści znają najskuteczniejsze ścieżki eskalacji.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">
                    Czy linie lotnicze traktują poważniej profesjonalne serwisy?
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    Tak. Profesjonalne serwisy mają działy prawne, znają orzecznictwo i są gotowe iść do sądu – 
                    to wywiera realną presję.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Related Articles */}
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Powiązane artykuły</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/jak-dochodzic-odszkodowania">
                <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-2">Jak dochodzić odszkodowania</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Kompletny przewodnik po samodzielnym dochodzeniu rekompensaty
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/bledy-w-reklamacji-lotu">
                <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-2">5 błędów w reklamacji</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Najczęstsze błędy, przez które tracisz odszkodowanie
                    </p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/porownanie-firm-odszkodowawczych">
                <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-2">Porównanie firm</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Które serwisy odszkodowawcze są najlepsze?
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-semibold mb-4">O portalu</h3>
                <p className="text-gray-400 text-sm">
                  RekompensataLot.pl – niezależny portal informacyjny o prawach pasażerów lotniczych.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Anulowanie</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/anulowany-lot" className="text-gray-400 hover:text-white transition-colors">Anulowany lot</Link></li>
                  <li><Link href="/anulowanie-lotu" className="text-gray-400 hover:text-white transition-colors">Anulowanie lotu</Link></li>
                  <li><Link href="/lot-anulowany" className="text-gray-400 hover:text-white transition-colors">Lot anulowany</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Zmiana lotu</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/lot-przesuniety" className="text-gray-400 hover:text-white transition-colors">Lot przesunięty</Link></li>
                  <li><Link href="/zmiana-godziny-odlotu" className="text-gray-400 hover:text-white transition-colors">Zmiana godziny</Link></li>
                  <li><Link href="/lot-przelozony" className="text-gray-400 hover:text-white transition-colors">Lot przełożony</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Poradniki</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/jak-dochodzic-odszkodowania" className="text-gray-400 hover:text-white transition-colors">Jak dochodzić</Link></li>
                  <li><Link href="/terminy-przedawnienia-roszczen" className="text-gray-400 hover:text-white transition-colors">Terminy przedawnienia</Link></li>
                  <li><Link href="/bledy-w-reklamacji-lotu" className="text-gray-400 hover:text-white transition-colors">Błędy w reklamacji</Link></li>
                  <li><Link href="/samodzielnie-czy-z-prawnikiem" className="text-gray-400 hover:text-white transition-colors">Samodzielnie czy z prawnikiem</Link></li>
                  <li><Link href="/lot-z-przesiadka-efekt-domina" className="text-gray-400 hover:text-white transition-colors">Lot z przesiadką</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
              <p>© 2026 RekompensataLot.pl – Zespół rekompensatalot.info. Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}