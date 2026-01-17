import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createFAQSchema, createOrganizationSchema } from "@/components/JsonLd";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, AlertTriangle, Scale, FileText, ChevronDown, User, CheckCircle2, AlertCircle, Users, TrendingUp, ArrowRight, BadgeCheck, XCircle, Info } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ParalizLotniskaAmsterdam() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const organizationSchema = createOrganizationSchema();
  
  const articleSchema = createArticleSchema({
    headline: "Paraliż lotniska w Amsterdamie – czy pasażerowie mają szanse na odszkodowania za opóźnione i odwołane loty?",
    description: "Analiza prawna sytuacji pasażerów po paraliżu lotniska Schiphol w Amsterdamie. Czy można uzyskać odszkodowanie za odwołane i opóźnione loty?",
    url: "https://rekompensatalot.pl/paraliz-lotniska-amsterdam",
    datePublished: "2026-01-12",
    dateModified: "2026-01-12",
    author: {
      "@type": "Person",
      "name": "Karolina Wierzba",
      "jobTitle": "Radca Prawny",
      "url": "https://www.linkedin.com/in/karolina-wierzba"
    }
  });

  const faqSchema = createFAQSchema([
    {
      question: "Czy trudne warunki atmosferyczne automatycznie wyłączają odpowiedzialność linii lotniczych?",
      answer: "Nie. Samo wystąpienie trudnych warunków pogodowych nie wystarcza, aby linia lotnicza została zwolniona z odpowiedzialności. Przewoźnik musi dodatkowo wykazać, że podjął „wszelkie racjonalne środki", aby uniknąć opóźnienia lub odwołania lotu. W przypadku paraliżu lotniska w Amsterdamie kluczowe znaczenie miały problemy organizacyjne — niewystarczająca liczba pojazdów do odladzania, zbyt małe zapasy płynu do odladzania i brak dywersyfikacji jego dostaw – tym samym wiele wskazuje na to, że zaburzenia ruchu na tym lotnisku nie mogą być uznane za spowodowane przez „nadzwyczajne okoliczności" w rozumieniu Rozporządzenia 261/2004."
    },
    {
      question: "W jakich przypadkach przewoźnik może odmówić odszkodowania za odwołanie lotu do Amsterdamu?",
      answer: "Przewoźnik może odmówić odszkodowania tylko wtedy, gdy udowodni, że: odwołanie było spowodowane nadzwyczajnymi okolicznościami, niemożliwe było uniknięcie odwołania lub opóźnienia lotu, nawet jeśli przewoźnik podjąłby wszystkie racjonalne środki. W praktyce oznacza to, że powołanie się przez linię lotniczą na „złą pogodę" nie jest wystarczające. W przypadku Amsterdamu wiele odwołań wynikało z decyzji biznesowych przewoźników, którzy obawiali się, że ich samoloty utkną na Schiphol. W takich przypadkach należy uznać, że linie lotnicze ponoszą pełną odpowiedzialność wobec pasażerów i są zobowiązane do wypłaty odszkodowań na zasadach określonych Rozporządzeniem (WE) nr 261/2004."
    },
    {
      question: "Czy pasażer musi udowodnić winę przewoźnika?",
      answer: "Nie. Ciężar dowodu spoczywa w całości na linii lotniczej. Pasażer nie musi wykazywać, że przewoźnik popełnił błąd organizacyjny ani że mógł uniknąć opóźnienia. To przewoźnik musi udowodnić: istnienie nadzwyczajnych okoliczności, ich nieuchronność, oraz podjęcie wszystkich możliwych działań zapobiegawczych."
    }
  ]);

  return (
    <>
      <SEO
        title="Paraliż Lotniska Amsterdam - Odszkodowania za Odwołane Loty"
        description="Czy pasażerowie lotów z Amsterdamu mogą uzyskać odszkodowania po paraliżu lotniska Schiphol? Analiza prawna i praktyczne porady."
        url="https://rekompensatalot.pl/paraliz-lotniska-amsterdam"
      />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={organizationSchema} />
      
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero Section */}
        <section className="relative min-h-[600px] bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
          {/* Parallax Background */}
          <motion.div 
            className="absolute inset-0 z-0"
            style={{ 
              transform: `translateY(${scrollY * 0.5}px)`,
              willChange: "transform"
            }}
          >
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl"></div>
          </motion.div>

          <div className="relative z-10 container mx-auto px-4 py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Badge variant="secondary" className="bg-white/10 text-white border-white/20 backdrop-blur-sm px-4 py-2 text-sm font-medium">
                  <Info className="w-4 h-4 mr-2 inline" />
                  Aktualna analiza prawna
                </Badge>
              </motion.div>

              {/* Main Heading */}
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              >
                Odszkodowanie za Lot
              </motion.h1>

              {/* Amount */}
              <motion.div 
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-orange-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              >
                250-600 EUR
              </motion.div>

              {/* Description */}
              <motion.p 
                className="text-lg md:text-xl text-blue-50 font-light max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
              >
                Anulowany lot, zmiana godziny odlotu lub lot przesunięty?<br />
                Sprawdź, czy należy Ci się rekompensata od linii lotniczej.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Button 
                    asChild
                    size="lg"
                    className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all min-w-[240px]"
                  >
                    <a href="https://claimwinger.com" target="_blank" rel="noopener noreferrer">
                      Sprawdź swoją sprawę
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Button 
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm font-medium px-8 py-6 text-lg min-w-[240px]"
                  >
                    <a href="#article-content">
                      Dowiedz się więcej
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Decorative Wave Divider */}
          <div className="absolute bottom-0 left-0 right-0 z-20 text-slate-50">
            <svg viewBox="0 0 1440 120" fill="currentColor" className="w-full h-auto block" preserveAspectRatio="none">
              <path d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,96C960,107,1056,117,1152,112C1248,107,1344,85,1392,74.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
        </section>

        <header className="border-b border-border bg-card sticky top-0 z-50 backdrop-blur-xl bg-white/80">
          <div className="container py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                  <Plane className="w-6 h-6 text-blue-600" />
                </div>
                <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-900">
                  RekompensataLot.pl
                </h1>
              </Link>
              <nav className="hidden md:flex gap-6 items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors outline-none">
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
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors outline-none">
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
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors outline-none">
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
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors outline-none">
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

        <section id="article-content" className="bg-slate-50 py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
                
                {/* Article Header */}
                <div className="mb-12 text-center">
                  <div className="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-sm font-medium mb-6">
                    <FileText className="w-4 h-4" />
                    <span>Analiza Prawna</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                    Paraliż lotniska w Amsterdamie – czy pasażerowie mają szanse na odszkodowania za opóźnione i odwołane loty?
                  </h1>
                  
                  {/* Author Box */}
                  <div className="flex items-center justify-center gap-4 mt-8 p-4 bg-slate-50 rounded-xl max-w-md mx-auto">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-slate-900 font-semibold">Karolina Wierzba</p>
                      <p className="text-slate-500 text-sm">Radca Prawny</p>
                    </div>
                    <a 
                      href="https://www.linkedin.com/in/karolina-wierzba" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="ml-auto text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>

                <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
                  <p className="text-xl leading-relaxed text-slate-700 font-medium border-l-4 border-blue-500 pl-6">
                    Ruch na lotnisku Schiphol w Amsterdamie został w pierwszych dniach stycznia 2026 niemal całkowicie sparaliżowany – odwołano tysiące lotów. Ponadto pasażerowie, których loty się odbyły, musieli liczyć się z ogromnymi opóźnieniami.
                  </p>
                  
                  <p>
                    Czy pasażerowie, których loty zostały odwołane lub opóźnione w związku z sytuacją w Amsterdamie, mogą liczyć na odszkodowania?
                  </p>

                  <p>
                    Na pierwszy rzut oka może się wydawać, że nie – linie lotnicze będą zapewne powoływały się na to, że utrudnienia w ruchu lotniczym spowodowane były czynnikami pogodowymi, a więc okolicznościami, które pozostają poza ich kontrolą.
                  </p>

                  <p>
                    Zgodnie z <a href="https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX%3A32004R0261" target="_blank" rel="nofollow noopener" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">Rozporządzeniem (WE) nr 261/2004 Parlamentu Europejskiego i Rady z dnia 11 lutego 2004 r.</a> linie lotnicze nie są zobowiązane do wypłacenia odszkodowań jeśli wykażą, że <Link href="/anulowanie-lotu" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">odwołanie lotu</Link> spowodowane zostało zaistnieniem nadzwyczajnych okoliczności, których nie można było uniknąć pomimo podjęcia wszelkich racjonalnych środków. Do takich „nadzwyczajnych okoliczności" zalicza się w orzecznictwie powszechnie zjawiska pogodowe.
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </span>
                    Problemy organizacyjne – niewystarczająca infrastruktura do odladzania
                  </h2>
                  
                  <p>
                    Jednakże w przypadku paraliżu ruchu lotniczego na lotnisku w Amsterdamie sytuacja okazuje się być znacznie bardziej skomplikowana. Kluczową przyczyną zaistniałych utrudnień wydają się bowiem kwestie związane z niezapewnieniem wystarczającej liczby urządzeń do odladzania samolotów. Jak wynika z informacji medialnych, na lotnisku Schiphol pracowało 25 pojazdów do odladzania samolotów – liczba ta okazała się niewystarczająca wobec liczby lotów obsługiwanych przez to lotnisko. Ponadto po kilku dniach trudnych warunków pogodowych problemem okazała się także niewystarczająca ilość płynu do odladzania – co gorsza, szybkie pozyskanie dodatkowych dostaw było utrudnione, ze względu na fakt, iż płyn pozyskiwany był z Niemiec i nie zapewniono zdywersyfikowanych możliwości jego zakupu. Niedostatek płynu stał się w pewnym momencie tak poważnym problemem, że lotnisku groziło całkowite wstrzymanie działalności. Co ważne, za odladzanie samolotów odpowiadają linie lotnicze – a nie lotnisko. W Amsterdamie usługę odladzania dla wszystkich przewoźników świadczyły holenderskie linie lotnicze KLM – które jednocześnie obsługiwały znaczną część odwołanych i opóźnionych lotów.
                  </p>

                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8 my-8">
                    <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 text-blue-600" />
                      Za organizację odladzania odpowiadają linie lotnicze
                    </h3>
                    <p className="text-blue-800 leading-relaxed">
                      Powyższe okoliczności dotyczą kwestii organizacyjnych, pozostających w pełni pod kontrolą linii lotniczych. Tym samym nie sposób uznać, że stanowią one „nadzwyczajne okoliczności" w rozumieniu Rozporządzenia (WE) nr 261/2004 Parlamentu Europejskiego i Rady z dnia 11 lutego 2004. Wynika to z faktu, że gdyby zapewniono większą liczbę urządzeń do odśnieżania, a także większe zapasy płynu do odladzania (lub ewentualnie zapewniono by możliwość uzyskania jego szybkich dostaw i ze zdywersyfikowanych źródeł) nie doszłoby prawdopodobnie do masowych odwołań i opóźnień lotów.
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Trudne warunki w całej Holandii, ale odwołania dotyczyły głównie Amsterdamu</h2>
                  
                  <p>
                    Podkreślić należy, że pomimo, iż trudne zimowe warunki – w tym mróz i intensywne opady śniegu, objęły w tym samym czasie całe terytorium Holandii (ogłoszono dla całego kraju pomarańczowy poziom ostrzeżeń przed śniegiem) tylko na lotnisku w Amsterdamie doszło do tak poważnych zaburzeń ruchu lotniczego. W tym samym czasie na pozostałych holenderskich lotniskach (na których panowały bardzo zbliżone warunki pogodowe) co prawda dochodziło do opóźnień w połączeniach, ale odwoływanie lotów pozostawało rzadkością.
                  </p>
                  
                  <p>
                    Jak wynika z danych opublikowanych na portalu flightaware.com, 9 stycznia 2025 r. na lotnisku w Amsterdamie opóźnione były 504 połączenia a aż 175 lotów odwołano.
                  </p>

                  <p>
                    <Link href="/anulowany-lot" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">Anulowanie</Link> tego dnia dotyczyło przy tym następującej części połączeń obsługiwanych przez poszczególne linie lotnicze: KLM – 20%, German Airways – 55%, Air France – 27%, 83%; Austrian Airlines – 83%, Swiss – 83%, Helvetic – 100% oraz Icelandair – 66%.
                  </p>

                  <p>
                    Tego samego dnia na lotnisku w Eindhoven, drugim pod względem rocznej liczby pasażerów lotnisku w Holandii, nie odwołano żadnego lotu – chociaż wiele lotów było opóźnionych. Podobnie było także w Rotterdamie, gdzie również nie odwołano żadnego lotu, a opóźnione były tylko 4 połączenia.
                  </p>

                  <p>
                    Oczywiście należy uwzględnić, że Amsterdam obsługuje ogromną większość połączeń lotniczych w Holandii – nawet 85% całego ruchu lotniczego w tym kraju. Wydaje się przy tym, że infrastruktura mająca na celu umożliwienie realizacji lotów w warunkach zimowych, w tym w szczególności liczba pojazdów do odladzania nie była dostosowana do liczby realizowanych połączeń, co przesądziło o rozwoju katastrofalnej sytuacji w pierwszych dniach stycznia.
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Pojęcie „nadzwyczajnych okoliczności" jest interpretowane bardzo wąsko</h2>
                  
                  <p>
                    Zgodnie z art. 5 ust. 3 Rozporządzenia (WE) nr 261/2004 Parlamentu Europejskiego i Rady z dnia 11 lutego 2004 r., obsługujący przewoźnik lotniczy nie jest zobowiązany do wypłaty <Link href="/rekompensata-za-lot" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">rekompensaty</Link> przewidzianej jeżeli może dowieść, że odwołanie jest spowodowane zaistnieniem nadzwyczajnych okoliczności, których nie można było uniknąć pomimo podjęcia wszelkich racjonalnych środków.
                  </p>

                  <p>
                    Tym samym samo wystąpienie trudnych warunków pogodowych nie przesądza o braku odpowiedzialności linii lotniczych – konieczne jest ponadto, by przewoźnik wykazał, że podjął wszelkie racjonalne środki w celu uniknięcia okoliczności, które spowodowały opóźnienie lub <Link href="/lot-anulowany" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">odwołanie lotu</Link>. Wobec opisanych powyżej problemów dotyczących zapewnienia w Amsterdamie adekwatnej, dostosowanej do liczby obsługiwanych przez to lotnisko połączeń infrastruktury do odladzania – wydaje się, że warunek ten mógł nie zostać spełniony.
                  </p>

                  <p>
                    Warto także przywołać art. 19 konwencji montrealskiej zgodnie z którym przewoźnik może zostać zwolniony z odpowiedzialności za szkodę wynikłą z opóźnienia wyłącznie jeśli udowodni, że on sam oraz jego pracownicy i agenci podjęli wszystkie rozsądnie konieczne środki, aby uniknąć szkody, lub że niemożliwe było podjęcie przez nich takich środków.
                  </p>

                  <p>
                    Powyższy przepis powinien być traktowany jako kontekst interpretacyjny przy wykładni Rozporządzenia (WE) nr 261/2004, ponieważ konwencja montrealska stanowi integralną część wspólnotowego porządku prawnego, a zgodnie z art. 300 ust. 7 Traktatu ustanawiającego Wspólnotę Europejską instytucje Unii Europejskiej są związane zawartymi przez nią umowami i w konsekwencji umowy te mają pierwszeństwo przed aktami wtórnego prawa wspólnotowego.
                  </p>

                  <p>
                    W orzecznictwie Trybunału Sprawiedliwości Unii Europejskiej, a także w orzecznictwie sądów krajowych orzekających w sprawach związanych z <Link href="/odszkodowanie-za-lot" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">odszkodowaniami</Link> za opóźnienie i odwołanie lotów, pojęcie „nadzwyczajnych okoliczności" zwalniających przewoźnika z odpowiedzialności interpretowane jest bardzo wąsko.
                  </p>

                  <p>
                    Przykładem takiej wykładni przepisów Rozporządzenia (WE) nr 261/2004 jest wyrok Trybunału Sprawiedliwości Unii Europejskiej z dnia 22 grudnia 2008 r. w sprawie C-549/07, w którym podkreślono, że za „nadzwyczajne okoliczności" w rozumienie tego aktu prawnego uznać można jedynie problem, będący następstwem zdarzeń, które – ze względu na swój charakter lub źródło – nie wpisują się w ramy normalnego wykonywania działalności danego przewoźnika lotniczego i nie pozwalają mu na skuteczne nad nimi panowanie.
                  </p>

                  <p>
                    Powyższe orzecznictwo zgodne jest z dobrze utrwaloną zasadą, że w przypadku wykładni pojęć zawartych w przepisie, który stanowi odstępstwo od zasady lub, dokładniej, od przepisów wspólnotowych mających na celu ochronę konsumentów, powinny być one interpretowane w wąski sposób (wyrok TSUE z dnia 10 marca 2005 r. w sprawie C-336/03).
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Czy linie lotnicze podjęły „wszelkie racjonalne środki"</h2>
                  
                  <p>
                    W analizowanym przypadku wydaje się występować wiele przesłanek wskazujących na to, że linie lotnicze mogły skutecznie zapanować nad okolicznościami, które spowodowały w Amsterdamie odwołania i opóźnienia lotów. W szczególności linie lotnicze mogły zapewnić:
                  </p>
                  
                  <ul className="grid gap-3 my-6">
                    {[
                      "większą liczbę urządzeń do odladzania",
                      "większe zapasy płynu do odladzania",
                      "zdywersyfikowane źródła zaopatrzenia w płyn do odladzania"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-700 font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p>
                    Tym samym można domniemywać, że wykazanie przez przewoźników, że podjęli „wszelkie racjonalne środki" wymagane Rozporządzeniem (WE) nr 261/2004, aby ich samoloty doleciały na czas do lotnisk docelowych, może nastręczać daleko idące problemy – ostateczne rozstrzygnięcie tej kwestii wymagać będzie przy tym ostrożnej analizy poszczególnych przypadków.
                  </p>

                  <div className="bg-slate-50 border-l-4 border-blue-600 p-6 my-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Scale className="w-6 h-6 text-blue-600" />
                      Ciężar dowodu spoczywa na liniach lotniczych
                    </h3>
                    <div className="space-y-4 text-slate-700">
                      <p>
                        Co bardzo ważne, ciężar dowodu spoczywa na liniach lotniczych – to przewoźnik musi wykazać, że podjął „wszelkie racjonalne środki" w celu zapewnienia terminowej realizacji lotów, a tym samym opóźnienie lub <Link href="/lot-przesuniety" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">odwołanie lotu</Link> zostało spowodowane „nadzwyczajnymi okolicznościami". Ewentualnie linie lotnicze mogą udowodnić, że podjęcie jakichkolwiek środków w celu uniknięcia zaburzeń ruchu lotniczego w Amsterdamie nie było możliwe.
                      </p>

                      <p>
                        Dla pasażera ma to bardzo istotne konsekwencje. Przede wszystkim nie musi on samodzielnie udowadniać, że linia lotnicza mogła uniknąć opóźnienia lub odwołania lotu. To przewoźnik ma obowiązek przedstawić konkretne, wiarygodne i szczegółowe dowody na istnienie „nadzwyczajnych okoliczności" oraz na to, że podjął wszystkie możliwe działania, aby im zapobiec.
                      </p>

                      <p>
                        W praktyce oznacza to, że pasażer nie musi udowadniać zaniedbań organizacyjnych — to przewoźnik musi wykazać, że ich nie było.
                      </p>

                      <p>
                        W efekcie, nawet w sytuacjach złożonych – takich jak paraliż ruchu lotniczego w Amsterdamie – pasażerowie mają realną szansę na uzyskanie odszkodowania, jeśli przewoźnik nie będzie w stanie przedstawić przekonujących dowodów na istnienie i nieuchronność „nadzwyczajnych okoliczności". Samo ogólne powołanie się na „złą pogodę" nie jest bowiem wystarczające.
                      </p>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Odwołane loty do Amsterdamu – przesądziła nie pogoda, a decyzja biznesowa przewoźnika</h2>
                  
                  <p>
                    Osobną kwestię stanowi problem odwołanych lotów do Amsterdamu. Liczne linie lotnicze odwoływały loty do Amsterdamu obawiając się, że ich samoloty utkną na Schiphol – dotyczyło to także lotów, których wykonanie pod względem organizacyjnym i technicznym było możliwe.
                  </p>

                  <p>
                    Za skutki takiej decyzji – podyktowanej kalkulacją biznesową – linie lotnicze ponoszą pełną odpowiedzialność. Tym samym pasażerowie lotów do Amsterdamu mają realną szansę na <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">uzyskanie odszkodowań</a> – chociaż w każdym przypadku konieczne będzie dokonanie indywidualnej oceny sytuacji.
                  </p>

                  <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Warto walczyć o odszkodowania</h2>
                  
                  <p>
                    Chociaż sytuacja nie jest całkowicie jednoznaczna — bo jednym z czynników wpływających na opóźnienia i odwołania lotów na początku stycznia w Amsterdamie były trudne warunki pogodowe, które co do zasady wyłączają odpowiedzialność linii lotniczych — to jednak w wielu przypadkach <Link href="/zwrot-za-lot" className="text-blue-600 hover:text-blue-800 font-medium underline decoration-blue-200 hover:decoration-blue-600 transition-all">uzyskanie odszkodowania</Link> wydaje się realne. Analiza dostępnych informacji wskazuje, że poza pogodą wystąpiło również wiele okoliczności związanych z organizacją operacji lotniczych, za które odpowiadają przewoźnicy. To właśnie te elementy mogą przesądzić o ich odpowiedzialności za powstałe zakłócenia.
                  </p>

                  <p>
                    Nie przesądzając o wyniku ewentualnych postępowań sądowych, można stwierdzić, że pasażerowie dysponują argumentami, które mogą pozwolić na skuteczne uzyskanie należnych odszkodowań.
                  </p>

                  <div className="mt-16 border-t border-slate-200 pt-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">FAQ: Odszkodowania za loty do i z Amsterdamu</h2>
                    <div className="space-y-6">
                      <Card className="hover:shadow-md transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="text-lg font-bold text-slate-800 flex items-start gap-3">
                            <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm">1</span>
                            Czy trudne warunki atmosferyczne automatycznie wyłączają odpowiedzialność linii lotniczych?
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-slate-600 leading-relaxed">
                          <p>
                            Nie. Samo wystąpienie trudnych warunków pogodowych nie wystarcza, aby linia lotnicza została zwolniona z odpowiedzialności. Przewoźnik musi dodatkowo wykazać, że podjął „wszelkie racjonalne środki", aby uniknąć opóźnienia lub <Link href="/zmiana-godziny-odlotu" className="text-blue-600 hover:underline">odwołania lotu</Link>.
                          </p>
                          <p className="mt-3">
                            W przypadku paraliżu lotniska w Amsterdamie kluczowe znaczenie miały problemy organizacyjne — niewystarczająca liczba pojazdów do odladzania, zbyt małe zapasy płynu do odladzania i brak dywersyfikacji jego dostaw – tym samym wiele wskazuje na to, że zaburzenia ruchu na tym lotnisku nie mogą być uznane za spowodowane przez „nadzwyczajne okoliczności" w rozumieniu Rozporządzenia 261/2004.
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="hover:shadow-md transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="text-lg font-bold text-slate-800 flex items-start gap-3">
                            <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm">2</span>
                            W jakich przypadkach przewoźnik może odmówić odszkodowania za <Link href="/lot-przelozony" className="text-blue-600 hover:underline">odwołanie lotu</Link> do Amsterdamu?
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-slate-600 leading-relaxed">
                          <p>Przewoźnik może odmówić odszkodowania tylko wtedy, gdy udowodni, że:</p>
                          <ul className="list-disc pl-6 space-y-2 my-3">
                            <li>odwołanie było spowodowane nadzwyczajnymi okolicznościami,</li>
                            <li>niemożliwe było uniknięcie odwołania lub opóźnienia lotu, nawet jeśli przewoźnik podjąłby wszystkie racjonalne środki.</li>
                          </ul>
                          <p>
                            W praktyce oznacza to, że powołanie się przez linię lotniczą na „złą pogodę" nie jest wystarczające.
                          </p>
                          <p className="mt-3">
                            W przypadku Amsterdamu wiele odwołań wynikało z decyzji biznesowych przewoźników, którzy obawiali się, że ich samoloty utkną na Schiphol. W takich przypadkach należy uznać, że linie lotnicze ponoszą pełną odpowiedzialność wobec pasażerów i są zobowiązane do wypłaty odszkodowań na zasadach określonych Rozporządzeniem (WE) nr 261/2004.
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="hover:shadow-md transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="text-lg font-bold text-slate-800 flex items-start gap-3">
                            <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm">3</span>
                            Czy pasażer musi udowodnić winę przewoźnika?
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-slate-600 leading-relaxed">
                          <p>
                            Nie. Ciężar dowodu spoczywa w całości na linii lotniczej. Pasażer nie musi wykazywać, że przewoźnik popełnił błąd organizacyjny ani że mógł uniknąć opóźnienia. To przewoźnik musi udowodnić:
                          </p>
                          <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>istnienie nadzwyczajnych okoliczności,</li>
                            <li>ich nieuchronność,</li>
                            <li>oraz podjęcie wszystkich możliwych działań zapobiegawczych.</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <div className="mt-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-white/20 transition-all duration-700"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
                    
                    <div className="relative z-10">
                      <AlertTriangle className="w-16 h-16 text-amber-300 mx-auto mb-6" />
                      <h3 className="text-3xl font-bold mb-6">Twój lot został dotknięty paraliżem w Amsterdamie?</h3>
                      <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                        Nie rezygnuj z walki o swoje prawa. Pomimo trudnych warunków pogodowych, wiele wskazuje na to, że problemy organizacyjne linii lotniczych mogą przesądzić o Twoim prawie do odszkodowania.
                      </p>
                      <a 
                        href="https://claimwinger.com/pl/odwolany-lot" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-700 bg-white rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                      >
                        Sprawdź bezpłatnie, ile Ci się należy
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Articles */}
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  Zobacz również
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <Link href="/anulowany-lot" className="group">
                    <Card className="h-full hover:shadow-lg transition-all duration-300 border-slate-200 group-hover:border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-500">
                          Jak uzyskać rekompensatę za anulowanie lotu i jakie masz prawa.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/lot-przesuniety" className="group">
                    <Card className="h-full hover:shadow-lg transition-all duration-300 border-slate-200 group-hover:border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">Lot Przesunięty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-500">
                          Zmiana godziny odlotu - dowiedz się, kiedy należy się odszkodowanie.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/dlaczego-linie-odrzucaja-wnioski" className="group">
                    <Card className="h-full hover:shadow-lg transition-all duration-300 border-slate-200 group-hover:border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">Dlaczego Odrzucają?</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-slate-500">
                          Najczęstsze powody odrzucenia wniosku o odszkodowanie przez linie.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        <footer className="border-t border-slate-200 py-12 bg-white">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <Link href="/" className="flex items-center gap-2 justify-center mb-6">
                <div className="p-1.5 bg-blue-50 rounded-lg">
                  <Plane className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-bold text-lg text-slate-900">RekompensataLot.pl</span>
              </Link>
              <p className="text-sm text-slate-500 mb-8 max-w-lg mx-auto">
                Niezależny portal informacyjny poświęcony prawom pasażerów lotniczych w Polsce. Pomagamy zrozumieć przepisy i uzyskać należne odszkodowania.
              </p>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-600 mb-8">
                <Link href="/" className="hover:text-blue-600 transition-colors">Strona główna</Link>
                <Link href="/anulowany-lot" className="hover:text-blue-600 transition-colors">Anulowany Lot</Link>
                <Link href="/lot-przesuniety" className="hover:text-blue-600 transition-colors">Lot Przesunięty</Link>
                <Link href="/odszkodowanie-za-lot" className="hover:text-blue-600 transition-colors">Odszkodowanie</Link>
              </div>
              <div className="pt-8 border-t border-slate-100 text-sm text-slate-400">
                <p>© {new Date().getFullYear()} RekompensataLot.pl. Wszelkie prawa zastrzeżone.</p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}