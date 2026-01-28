import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createBreadcrumbSchema, createFAQSchema } from "@/components/JsonLd";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import { useScroll } from "@/hooks/use-scroll";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane, XCircle, AlertTriangle, Clock, FileX, MessageSquareX, ChevronDown, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function BledyWReklamacjiLotu() {
  const { scrolled, scrollDirection } = useScroll();

  const mistakes = [
    {
      icon: XCircle,
      number: "1",
      title: "Akceptacja vouchera zamiast gotówki",
      description: "Linie lotnicze często proponują voucher, mile lub zniżkę na przyszły lot, sugerując że to „równoważna forma rekompensaty”.",
      details: "Zgodnie z rozporządzeniem UE 261/2004, pasażer ma prawo do wypłaty gotówkowej (250–600 €). Voucher może być przyjęty tylko dobrowolnie. Po zaakceptowaniu vouchera linia często uznaje sprawę za zamkniętą.",
      color: "text-red-600"
    },
    {
      icon: AlertTriangle,
      number: "2",
      title: "Przyjęcie ogólnej odmowy bez weryfikacji",
      description: "Typowa odpowiedź linii: „Lot został zakłócony z powodu nadzwyczajnych okoliczności”.",
      details: "Linia nie musi mieć racji tylko dlatego, że tak twierdzi. Często jako „nadzwyczajne” podawane są: braki załogi, problemy operacyjne, opóźnienia rotacyjne, decyzje biznesowe. W wielu takich przypadkach odszkodowanie nadal się należy.",
      color: "text-orange-600"
    },
    {
      icon: Clock,
      number: "3",
      title: "Błędne przekonanie, że „minął termin”",
      description: "Niektóre linie informują, że reklamacja została złożona po terminie.",
      details: "To manipulacja. Rozporządzenie UE 261 nie przewiduje terminu na złożenie reklamacji. Obowiązuje termin przedawnienia: Polska do 1 roku, Niemcy, Rumunia, Portugalia 3 lata.",
      color: "text-yellow-600"
    },
    {
      icon: FileX,
      number: "4",
      title: "Wysyłanie niepotrzebnych dokumentów",
      description: "Linie lotnicze często proszą o dodatkowe zaświadczenia, potwierdzenia, oświadczenia i dokumenty niezwiązane z opóźnieniem.",
      details: "Celem bywa wydłużenie procesu lub zniechęcenie pasażera. Do roszczenia wystarczą zwykle: dane lotu, potwierdzenie rezerwacji i dane pasażera.",
      color: "text-blue-600"
    },
    {
      icon: MessageSquareX,
      number: "5",
      title: "Samodzielna eskalacja bez znajomości procedur",
      description: "Pasażerowie często piszą emocjonalne maile, grożą sądem bez podstaw, nie odpowiadają na pisma w terminie.",
      details: "Linie lotnicze znają te schematy i potrafią je wykorzystać. Brak formalnej eskalacji = brak realnej presji na linię.",
      color: "text-purple-600"
    }
  ];

  const nextSteps = [
    { title: "Ponowna analiza podstaw odmowy", desc: "Sprawdź dokładnie argumenty linii lotniczej" },
    { title: "Formalna eskalacja", desc: "Skieruj sprawę do wyższej instancji" },
    { title: "Wezwanie do zapłaty", desc: "Wystosuj formalne wezwanie przedsądowe" },
    { title: "Postępowanie sądowe", desc: "W ostateczności skorzystaj z drogi sądowej" }
  ];

  const faqItems = [
    {
      question: "Czy linia lotnicza zawsze ma rację, gdy odrzuca reklamację?",
      answer: "Nie. Odrzucenie jest często automatyczne i nie uwzględnia indywidualnych okoliczności. Wiele odmów opiera się na nieprecyzyjnych lub błędnych argumentach."
    },
    {
      question: "Czy voucher zamyka drogę do gotówki?",
      answer: "Często tak. Po jego zaakceptowaniu linia uznaje sprawę za zakończoną. Masz prawo do wypłaty gotówkowej zgodnie z rozporządzeniem UE 261/2004."
    },
    {
      question: "Czy mogę odzyskać odszkodowanie po kilku miesiącach?",
      answer: "Tak, o ile nie minął termin przedawnienia obowiązujący w danym kraju. W Polsce masz do 1 roku, w wielu krajach UE nawet 3 lata."
    },
    {
      question: "Czy każda odmowa oznacza brak prawa do odszkodowania?",
      answer: "Nie. Wiele odmów opiera się na nieprecyzyjnych lub błędnych argumentach. Warto zweryfikować podstawy odmowy z profesjonalistą."
    },
    {
      question: "Czy warto eskalować sprawę samodzielnie?",
      answer: "Tylko jeśli zna się procedury i podstawy prawne. W przeciwnym razie łatwo popełnić błąd, który może kosztować Cię należne odszkodowanie."
    }
  ];

  return (
    <>
      <SEO
        title="5 Błędów w Reklamacji Lotu – Przez Nie Tracisz Odszkodowanie | RekompensataLot.pl"
        description="Linia lotnicza odrzuciła Twoją reklamację? Sprawdź 5 błędów, przez które pasażerowie tracą odszkodowanie 250-600 EUR za lot. Voucher, nadzwyczajne okoliczności, brak terminu."
      />
      <JsonLd data={createArticleSchema({
        headline: "5 Błędów w Reklamacji Lotu – Przez Które Pasażerowie Tracą Odszkodowanie",
        description: "Wielu pasażerów ma prawo do odszkodowania za lot, ale nigdy go nie otrzymuje. Nie dlatego, że linia lotnicza miała rację — tylko dlatego, że reklamacja została złożona w niewłaściwy sposób.",
        image: "https://rekompensatalot.pl/og-image.png",
        datePublished: "2026-01-28",
        dateModified: "2026-01-28",
        url: "https://rekompensatalot.pl/bledy-w-reklamacji-lotu"
      })} />
      <JsonLd data={createBreadcrumbSchema([
        { name: "Strona główna", url: "https://rekompensatalot.pl" },
        { name: "5 Błędów w Reklamacji Lotu", url: "https://rekompensatalot.pl/bledy-w-reklamacji-lotu" }
      ])} />
      <JsonLd data={createFAQSchema(faqItems)} />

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
              <Link href="/" className="flex items-center gap-2">
                <Plane className={`text-aviation-blue transition-all duration-300 ${scrolled ? "w-6 h-6" : "w-8 h-8"}`} />
                <h1 className={`font-bold transition-all duration-300 ${scrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"}`}>
                  RekompensataLot.pl
                </h1>
              </Link>
              <nav className="hidden md:flex gap-6 items-center">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Anulowanie
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowany-lot" className="cursor-pointer">Anulowany Lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/anulowanie-lotu" className="cursor-pointer">Anulowanie Lotu</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-anulowany" className="cursor-pointer">Lot Anulowany</Link>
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
                      <Link href="/lot-przesuniety" className="cursor-pointer">Lot Przesunięty</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zmiana-godziny-odlotu" className="cursor-pointer">Zmiana Godziny Odlotu</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/lot-przelozony" className="cursor-pointer">Lot Przełożony</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Odszkodowania
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64">
                    <DropdownMenuItem asChild>
                      <Link href="/odszkodowanie-za-lot" className="w-full cursor-pointer">Odszkodowanie za Lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/rekompensata-za-lot" className="w-full cursor-pointer">Rekompensata za Lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/zwrot-za-lot" className="w-full cursor-pointer">Zwrot za Lot</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji-lotu" className="w-full cursor-pointer">Błędy w Reklamacji</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/jak-dochodzic-odszkodowania" className="w-full cursor-pointer">Jak Dochodzić Odszkodowania</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/terminy-przedawnienia-roszczen" className="w-full cursor-pointer">Terminy Przedawnienia</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/samodzielnie-czy-z-prawnikiem" className="w-full cursor-pointer">Samodzielnie czy z prawnikiem?</Link>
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
                      <Link href="/firmy-odszkodowawcze" className="cursor-pointer">Firmy Odszkodowawcze</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/porownanie-firm-odszkodowawczych" className="cursor-pointer">Porównanie Firm</Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
              <MobileMenu />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-red-600 via-orange-600 to-yellow-600 text-white py-20 md:py-28 mt-20">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                5 Błędów w Reklamacji, <br />
                Przez Które <span className="text-white/90">Tracisz Odszkodowanie</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Wielu pasażerów ma prawo do odszkodowania za lot, ale nigdy go nie otrzymuje. 
                Nie dlatego, że linia lotnicza miała rację — tylko dlatego, że reklamacja została złożona w niewłaściwy sposób.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-white text-red-600 hover:bg-white/90 text-lg px-8 py-6">
                  <a href="https://claimwinger.com" target="_blank" rel="noopener">
                    Sprawdź swoją sprawę
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <Card className="border-2 border-red-200">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                    Dlaczego linie lotnicze odrzucają reklamacje?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Poniżej przedstawiamy <strong>5 najczęstszych błędów</strong>, które sprawiają, 
                    że linie lotnicze odrzucają roszczenia, nawet jeśli odszkodowanie <strong>250-600 EUR</strong> się należy.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Poznaj te pułapki i uniknij ich, aby zwiększyć swoje szanse na otrzymanie należnych pieniędzy.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 5 Mistakes */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="max-w-5xl mx-auto space-y-12">
              {mistakes.map((mistake, index) => (
                <Card key={index} className="border-l-4 border-l-red-600">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white flex items-center justify-center text-2xl font-bold`}>
                          {mistake.number}
                        </div>
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-3 flex items-center gap-2">
                          <mistake.icon className={`w-6 h-6 ${mistake.color}`} />
                          {mistake.title}
                        </CardTitle>
                        <p className="text-lg text-muted-foreground mb-4">
                          {mistake.description}
                        </p>
                        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg p-4">
                          <p className="text-base leading-relaxed">
                            {mistake.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* What to do if rejected */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Co zrobić, jeśli reklamacja została odrzucona?
                </h2>
                <p className="text-xl text-muted-foreground">
                  Odrzucenie reklamacji nie oznacza końca sprawy. 
                  W wielu przypadkach jest to pierwszy, automatyczny etap.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {nextSteps.map((step, index) => (
                  <Card key={index} className="border-2">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Card className="bg-gradient-to-r from-aviation-blue to-blue-600 text-white border-0">
                  <CardContent className="py-8">
                    <h3 className="text-2xl font-bold mb-4">
                      Właśnie na tym etapie wiele spraw kończy się wypłatą
                    </h3>
                    <p className="text-lg mb-6 text-white/90">
                      Profesjonalna pomoc zwiększa szanse na otrzymanie odszkodowania nawet do 98%
                    </p>
                    <Button size="lg" className="bg-white text-aviation-blue hover:bg-white/90">
                      <a href="https://claimwinger.com" target="_blank" rel="noopener">
                        Złóż wniosek o rekompensatę
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                FAQ – Najczęstsze pytania pasażerów
              </h2>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 aviation-gradient text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">
                Nie popełniaj tych błędów – uzyskaj należne odszkodowanie
              </h2>
              <p className="text-xl text-white/90">
                Skorzystaj z profesjonalnej pomocy i zwiększ swoje szanse na otrzymanie 250-600 EUR
              </p>
              <Button size="lg" className="bg-white text-aviation-blue hover:bg-white/90 text-lg px-8 py-6">
                <a href="https://claimwinger.com" target="_blank" rel="noopener">
                  Rozpocznij procedurę odszkodowania
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Author Section */}
        <section className="py-12 border-t border-border bg-muted/20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm text-muted-foreground">
                Artykuł przygotowany przez zespół <strong>RekompensataLot.pl</strong>
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Ostatnia aktualizacja: 28 stycznia 2026
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-12 bg-card">
          <div className="container">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Plane className="w-6 h-6 text-aviation-blue" />
                  <span className="font-bold text-lg">RekompensataLot.pl</span>
                </Link>
                <p className="text-sm text-muted-foreground">
                  Portal informacyjny o prawach pasażerów lotniczych w Polsce.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Anulowanie</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/anulowany-lot" className="text-muted-foreground hover:text-foreground transition-colors">Anulowany lot</Link></li>
                  <li><Link href="/anulowanie-lotu" className="text-muted-foreground hover:text-foreground transition-colors">Anulowanie lotu</Link></li>
                  <li><Link href="/lot-anulowany" className="text-muted-foreground hover:text-foreground transition-colors">Lot anulowany</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Przesunięcie</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/lot-przesuniety" className="text-muted-foreground hover:text-foreground transition-colors">Lot przesunięty</Link></li>
                  <li><Link href="/zmiana-godziny-odlotu" className="text-muted-foreground hover:text-foreground transition-colors">Zmiana godziny odlotu</Link></li>
                  <li><Link href="/lot-przelozony" className="text-muted-foreground hover:text-foreground transition-colors">Lot przełożony</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Poradniki</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/bledy-w-reklamacji-lotu" className="text-muted-foreground hover:text-foreground transition-colors">Błędy w reklamacji</Link></li>
                  <li><Link href="/jak-dochodzic-odszkodowania" className="text-muted-foreground hover:text-foreground transition-colors">Jak dochodzić odszkodowania</Link></li>
                  <li><Link href="/terminy-przedawnienia-roszczen" className="text-muted-foreground hover:text-foreground transition-colors">Terminy przedawnienia</Link></li>
                  <li><Link href="/samodzielnie-czy-z-prawnikiem" className="text-muted-foreground hover:text-foreground transition-colors">Samodzielnie czy z prawnikiem?</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
              <p>© 2026 RekompensataLot.pl. Wszelkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}