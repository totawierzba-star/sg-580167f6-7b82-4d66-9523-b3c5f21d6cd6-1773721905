import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createOrganizationSchema, createFAQSchema } from "@/components/JsonLd";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { scrolled, scrollDirection } = useScroll();

  const situationCards = [
    {
      icon: Plane,
      title: "Anulowany Lot",
      description: "Linia lotnicza odwołała Twój lot? Możesz otrzymać rekompensatę.",
      link: "/anulowany-lot",
      color: "text-aviation-blue"
    },
    {
      icon: Clock,
      title: "Lot Przesunięty",
      description: "Zmiana godziny odlotu? Sprawdź, czy należy Ci się odszkodowanie.",
      link: "/lot-przesuniety",
      color: "text-gold-accent"
    },
    {
      icon: Euro,
      title: "Rekompensata",
      description: "Dowiedz się, ile pieniędzy możesz odzyskać od linii lotniczej.",
      link: "/odszkodowanie-za-lot",
      color: "text-aviation-blue"
    }
  ];

  const compensationAmounts = [
    { distance: "Do 1500 km", amount: "250 EUR", example: "Warszawa - Londyn" },
    { distance: "1500-3500 km", amount: "400 EUR", example: "Warszawa - Barcelona" },
    { distance: "Powyżej 3500 km", amount: "600 EUR", example: "Warszawa - Nowy Jork" }
  ];

  const steps = [
    { step: "1", title: "Sprawdź swoją sytuację", desc: "Dowiedz się, czy przysługuje Ci odszkodowanie" },
    { step: "2", title: "Zgromadź dokumenty", desc: "Potwierdzenie rezerwacji i boarding pass" },
    { step: "3", title: "Złóż wniosek", desc: "Rozpocznij procedurę odszkodowania" },
    { step: "4", title: "Otrzymaj pieniądze", desc: "250-600 EUR na Twoje konto" }
  ];

  const faqSchema = createFAQSchema([
    {
      question: "Kiedy mogę otrzymać rekompensatę za lot?",
      answer: "Rekompensatę możesz otrzymać gdy lot został anulowany, przesunięty lub zmieniony z winy przewoźnika. Wysokość odszkodowania wynosi 250-600 EUR w zależności od odległości lotu."
    },
    {
      question: "Ile czasu mam na zgłoszenie roszczenia?",
      answer: "W Polsce masz 3 lata od daty lotu na zgłoszenie roszczenia o odszkodowanie. Nie zwlekaj jednak - im szybciej zgłosisz sprawę, tym szybciej otrzymasz pieniądze."
    },
    {
      question: "Czy muszę płacić z góry za pomoc w dochodzeniu rekompensaty?",
      answer: "Nie. Profesjonalne firmy zajmujące się roszczeniami pobierają prowizję dopiero po wygranej sprawie. Jeśli nie otrzymasz pieniędzy, nie płacisz nic."
    }
  ]);

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RekompensataLot.info",
    "url": "https://rekompensatalot.info",
    "description": "Portal informacyjny o odszkodowaniach za anulowane, przesunięte i zmienione loty. Dowiedz się jak otrzymać 250-600 EUR rekompensaty od linii lotniczej.",
    "inLanguage": "pl-PL",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://rekompensatalot.info/?s={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Strona główna",
        "item": "https://rekompensatalot.info"
      }
    ]
  };

  return (
    <>
      <SEO
        title="RekompensataLot.info - Odszkodowania za Anulowane i Przesunięte Loty"
        description="Dowiedz się, jak otrzymać odszkodowanie 250-600 EUR za anulowany, przesunięty lub zmieniony lot. Kompleksowy poradnik praw pasażera w Polsce."
      />
      <JsonLd data={createOrganizationSchema()} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      
      <main className="min-h-screen bg-background">
        {/* Header */}
        <header 
          className={`
            fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-md
            transition-all duration-300 ease-in-out
            ${scrolled ? "py-2 shadow-lg" : "py-4 shadow-none"}
            ${scrollDirection === "down" && scrolled ? "-translate-y-full" : "translate-y-0"}
          `}
        >
          <div className="container">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plane className={`text-aviation-blue transition-all duration-300 ${scrolled ? "w-6 h-6" : "w-8 h-8"}`} />
                <h1 className={`font-bold transition-all duration-300 ${scrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"}`}>
                  RekompensataLot.info
                </h1>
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
                  <DropdownMenuTrigger className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Odszkodowania
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64">
                    <DropdownMenuItem asChild>
                      <Link href="/odszkodowanie-za-lot" className="w-full cursor-pointer">
                        Odszkodowanie za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/rekompensata-za-lot" className="w-full cursor-pointer">
                        Rekompensata za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zwrot-za-lot" className="w-full cursor-pointer">
                        Zwrot za Lot
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/paraliz-lotniska-amsterdam" className="w-full cursor-pointer">
                        Paraliż Amsterdam
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dlaczego-linie-odrzucaja-wnioski" className="w-full cursor-pointer">
                        Dlaczego Linie Odrzucają Wnioski
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-wydac-odszkodowanie" className="w-full cursor-pointer">
                        Jak Wydać Odszkodowanie
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-dochodzic-odszkodowania" className="w-full cursor-pointer">
                        Jak Dochodzić Odszkodowania
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/terminy-przedawnienia-roszczen" className="w-full cursor-pointer">
                        Terminy Przedawnienia Roszczeń
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji-lotu" className="w-full cursor-pointer">
                        Błędy w Reklamacji Lotu
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/samodzielnie-czy-z-prawnikiem" className="w-full cursor-pointer">
                        Samodzielnie czy z prawnikiem
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-z-przesiadka-efekt-domina" className="w-full cursor-pointer">
                        Lot z przesiadką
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

        {/* Hero Section */}
        <section className="aviation-gradient text-white py-20 md:py-28 mt-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Odszkodowanie za Lot <br />
                <span className="text-gold-accent">250-600 EUR</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Anulowany lot, zmiana godziny odlotu lub lot przesunięty? 
                Sprawdź, czy należy Ci się rekompensata od linii lotniczej.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-white text-aviation-blue hover:bg-white/90 text-lg px-8 py-6">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener" className="flex items-center gap-2">
                    Sprawdź swoją sprawę
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                  <Link href="/odszkodowanie-za-lot">
                    Dowiedz się więcej
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Situation Cards */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="section-heading">Co się stało z Twoim lotem?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Wybierz swoją sytuację i dowiedz się, jakie masz prawa jako pasażer
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {situationCards.map((card, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                  <CardHeader>
                    <card.icon className={`w-12 h-12 mb-4 ${card.color}`} />
                    <CardTitle className="text-xl">{card.title}</CardTitle>
                    <CardDescription className="text-base">{card.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={card.link}>
                      <Button variant="outline" className="w-full">
                        Czytaj więcej
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Compensation Amounts */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="section-heading">Ile pieniędzy możesz otrzymać?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Wysokość rekompensaty zależy od długości lotu
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {compensationAmounts.map((item, index) => (
                <Card key={index} className="text-center border-2">
                  <CardHeader>
                    <CardTitle className="text-2xl text-aviation-blue">{item.amount}</CardTitle>
                    <CardDescription className="text-lg font-semibold">{item.distance}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Przykład: {item.example}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="section-heading">Jak to działa?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Prosty proces w 4 krokach
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {steps.map((item, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full aviation-gradient text-white flex items-center justify-center text-2xl font-bold mx-auto">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button size="lg" className="aviation-gradient text-white text-lg px-8 py-6">
                <a href="https://claimwinger.com" target="_blank" rel="noopener">
                  Rozpocznij procedurę odszkodowania
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Rights Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="section-heading text-center">Twoje prawa pasażera</h2>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-6 h-6 text-aviation-blue" />
                      Rozporządzenie UE 261/2004
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="content-prose">
                      Pasażerowie lotów w Unii Europejskiej mają prawo do rekompensaty w przypadku:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Anulowania lotu bez odpowiedniego powiadomienia</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Zmiany godziny odlotu skutkującej znacznym opóźnieniem</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Lotu przesunietego o więcej niż 3 godziny</span>
                      </li>
                    </ul>
                    <p className="content-prose">
                      Rekompensata wynosi od 250 do 600 EUR w zależności od długości lotu. 
                      <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline ml-1">
                        Sprawdź, czy przysługuje Ci zwrot
                      </a>.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-6 h-6 text-aviation-blue" />
                      Dokumenty potrzebne do reklamacji
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                        <span>Potwierdzenie rezerwacji z numerem lotu</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                        <span>Karta pokładowa (boarding pass)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-0.5 flex-shrink-0" />
                        <span>Potwierdzenie anulowania lub zmiany terminu od linii lotniczej</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 aviation-gradient text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">
                Gotowy, aby uzyskać pieniądze od linii lotniczej?
              </h2>
              <p className="text-xl text-white/90">
                Proces jest prosty i bezpłatny. Sprawdź swoją sprawę w kilka minut.
              </p>
              <Button size="lg" className="bg-white text-aviation-blue hover:bg-white/90 text-lg px-8 py-6">
                <a href="https://claimwinger.com" target="_blank" rel="noopener">
                  Złóż wniosek o rekompensatę
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12 bg-card">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 justify-center mb-4">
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
                  <li><Link href="/bledy-w-reklamacji-lotu" className="hover:text-foreground transition-colors">Błędy w reklamacji</Link></li>
                  <li><Link href="/samodzielnie-czy-z-prawnikiem" className="hover:text-foreground transition-colors">Samodzielnie czy z prawnikiem</Link></li>
                  <li><Link href="/lot-z-przesiadka-efekt-domina" className="hover:text-foreground transition-colors">Lot z przesiadką</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
              <p>© 2026 RekompensataLot.info. Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}