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

export default function OdszkodowanieZaLot() {
  const organizationSchema = createOrganizationSchema();
  
  const articleSchema = createArticleSchema({
    headline: "Odszkodowanie za Lot - Jak Otrzymać Pieniądze od Linii Lotniczej",
    description: "Kompletny przewodnik po odszkodowaniach za lot. Dowiedz się, jak otrzymać rekompensatę 250-600 EUR od linii lotniczej za anulowany lot lub zmianę terminu.",
    url: "https://rekompensatalot.info/odszkodowanie-za-lot",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07"
  });

  const faqSchema = createFAQSchema([
    {
      question: "Kiedy przysługuje odszkodowanie za lot?",
      answer: "Odszkodowanie za lot przysługuje gdy linia lotnicza anulowała lot, przesunęła lot powodując znaczne opóźnienie, lub odmówiła wejścia na pokład z powodu overbookingu. Kwota wynosi od 250 do 600 EUR w zależności od długości trasy."
    },
    {
      question: "Ile pieniędzy można otrzymać od linii lotniczej?",
      answer: "Wysokość rekompensaty zależy od długości lotu: 250 EUR dla tras do 1500 km, 400 EUR dla tras 1500-3500 km, oraz 600 EUR dla tras powyżej 3500 km."
    },
    {
      question: "Czy muszę płacić za pomoc w uzyskaniu odszkodowania?",
      answer: "Możesz działać samodzielnie bez kosztów lub skorzystać z firm specjalizujących się w rekompensatach na zasadzie no win, no fee - płacisz prowizję tylko jeśli otrzymasz pieniądze."
    },
    {
      question: "Jak długo trwa proces otrzymania rekompensaty?",
      answer: "Czas oczekiwania zależy od linii lotniczej. Niektóre przewoźniki płacą w ciągu 4-6 tygodni, inne mogą przedłużać proces do kilku miesięcy."
    }
  ]);

  return (
    <>
      <SEO
        title="Odszkodowanie za Lot - Jak Otrzymać Pieniądze od Linii Lotniczej | RekompensataLot.info"
        description="Kompletny przewodnik po odszkodowaniach za lot. Dowiedz się, jak otrzymać rekompensatę 250-600 EUR od linii lotniczej za anulowany lot lub zmianę terminu."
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
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji" className="cursor-pointer">
                        Błędy w Reklamacji
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/bledy-w-reklamacji-lotu" className="w-full cursor-pointer">
                        Błędy w Reklamacji Lotu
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
                Odszkodowanie za Lot – <br />
                Twoje Prawa Pasażera
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Kompleksowy przewodnik po tym, jak otrzymać pieniądze od linii lotniczej. 
                Poznaj swoje prawa i dowiedz się, kiedy przysługuje Ci rekompensata finansowa.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Kiedy Przysługuje Odszkodowanie za Lot?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Jako pasażer lotniczy masz prawo do odszkodowania finansowego w wielu sytuacjach, 
                    gdy linia lotnicza nie dotrzymuje umowy przewozu. Europejskie prawo lotnicze (Rozporządzenie 
                    UE 261/2004) chroni Twoje prawa i określa, kiedy możesz otrzymać pieniądze od przewoźnika.
                  </p>
                  <p>
                    Rekompensata za lot może Ci przysługiwać w następujących przypadkach:
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <Card className="border-2 hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Gdy przewoźnik całkowicie anulował lot bez odpowiedniego powiadomienia lub 
                        alternatywy
                      </p>
                      <Link href="/anulowany-lot" className="text-aviation-blue hover:underline text-sm font-semibold mt-4 block">
                        Zobacz szczegóły →
                      </Link>
                    </CardContent>
                  </Card>

                  <Card className="border-2 hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg">Lot Przesunięty</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Zmiana godziny odlotu lub przelot przełożony na inny termin skutkujący 
                        znacznym opóźnieniem
                      </p>
                      <Link href="/lot-przesuniety" className="text-aviation-blue hover:underline text-sm font-semibold mt-4 block">
                        Zobacz szczegóły →
                      </Link>
                    </CardContent>
                  </Card>

                  <Card className="border-2 hover:border-aviation-blue/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg">Odmowa Wejścia na Pokład</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Gdy pomimo ważnego biletu nie zostałeś wpuszczony na pokład z powodu 
                        overbookingu
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="border-2 border-gold-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Euro className="w-8 h-8 text-gold-accent" />
                    Ile Pieniędzy Możesz Otrzymać?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="content-prose">
                      Wysokość odszkodowania za lot zależy od długości trasy przelotu. 
                      Kwoty są ustalone przez prawo europejskie i obowiązują wszystkie linie lotnicze:
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-4xl font-bold text-aviation-blue mb-3">250 EUR</div>
                        <div className="text-base font-semibold mb-2">Do 1500 km</div>
                        <div className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Londyn<br />
                          Kraków - Paryż<br />
                          Gdańsk - Amsterdam
                        </div>
                      </div>

                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-4xl font-bold text-aviation-blue mb-3">400 EUR</div>
                        <div className="text-base font-semibold mb-2">1500-3500 km</div>
                        <div className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Barcelona<br />
                          Kraków - Lizbona<br />
                          Poznań - Ateny
                        </div>
                      </div>

                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-4xl font-bold text-aviation-blue mb-3">600 EUR</div>
                        <div className="text-base font-semibold mb-2">Powyżej 3500 km</div>
                        <div className="text-sm text-muted-foreground">
                          Przykłady:<br />
                          Warszawa - Nowy Jork<br />
                          Kraków - Dubai<br />
                          Gdańsk - Bangkok
                        </div>
                      </div>
                    </div>

                    <p className="content-prose pt-4">
                      Aby <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić, ile dokładnie Ci się należy</a>, 
                      możesz skorzystać z kalkulatora online, który uwzględni wszystkie szczegóły Twojego lotu.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Podstawowe Warunki Otrzymania Rekompensaty</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Musi być spełnione WSZYSTKIE z tych warunków
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span><strong>Zasięg geograficzny:</strong> Lot odbywał się z lotniska w UE lub przez przewoźnika z siedzibą w UE</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span><strong>Odpowiedzialność przewoźnika:</strong> Problem nie był spowodowany nadzwyczajnymi okolicznościami</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span><strong>Ważna rezerwacja:</strong> Posiadałeś potwierdzony bilet i stawiłeś się na odprawę na czas</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span><strong>Termin zgłoszenia:</strong> Od problemu minęło nie więcej niż 3 lata (w Polsce)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-amber-600" />
                        Kiedy Odszkodowanie NIE Przysługuje?
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="content-prose mb-4">
                        Linie lotnicze nie muszą płacić rekompensaty, gdy problem był spowodowany 
                        tzw. nadzwyczajnymi okolicznościami, których przewoźnik nie mógł przewidzieć ani im zapobiec:
                      </p>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Ekstremalne warunki pogodowe (burze, huragany, śnieżyce)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Strajki kontrolerów ruchu lotniczego (nie strajki pracowników linii)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Zagrożenia bezpieczeństwa (alarmy bombowe, zagrożenia terrorystyczne)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Polityczna niestabilność (konflikty zbrojne, zamknięcie przestrzeni powietrznej)</span>
                        </li>
                      </ul>
                      <p className="content-prose mt-4">
                        Uwaga: Techniczne problemy samolotu, choroba załogi czy problemy operacyjne linii 
                        <strong> NIE są nadzwyczajnymi okolicznościami</strong> – w takich przypadkach rekompensata przysługuje.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Jak Otrzymać Pieniądze od Linii Lotniczej?</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    Proces uzyskania odszkodowania za lot składa się z kilku kroków. Możesz działać 
                    samodzielnie lub skorzystać z pomocy specjalistów, którzy zajmą się całą procedurą.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">1</div>
                        <CardTitle>Zbierz Dokumentację</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Potwierdzenie rezerwacji z numerem lotu</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Karta pokładowa (boarding pass)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>E-maile lub SMS-y od linii lotniczej</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Zdjęcia tablic informacyjnych (opcjonalnie)</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">2</div>
                        <CardTitle>Zweryfikuj Uprawnienia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Sprawdź, czy Twoja sytuacja spełnia warunki do otrzymania rekompensaty. 
                          Możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić swoją sprawę online</a> w 
                          kilka minut – podasz podstawowe informacje o locie i dowiesz się, 
                          ile pieniędzy Ci przysługuje.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">3</div>
                        <CardTitle>Złóż Reklamację</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Możesz samodzielnie napisać do linii lotniczej lub skorzystać z pomocy 
                          profesjonalistów. Wiele osób wybiera <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">rozpoczęcie procedury odszkodowania 
                          przez wyspecjalizowane firmy</a>, które mają doświadczenie w negocjacjach 
                          z przewoźnikami.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">4</div>
                        <CardTitle>Otrzymaj Zwrot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Po pozytywnym rozpatrzeniu sprawy pieniądze wpłyną na Twoje konto. 
                          Cały proces może potrwać od kilku tygodni do kilku miesięcy, w zależności 
                          od współpracy ze strony linii lotniczej.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <Card className="border-0 bg-gradient-to-br from-aviation-light to-blue-50 dark:from-aviation-light/20 dark:to-blue-950/20">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <Shield className="w-12 h-12 text-aviation-blue flex-shrink-0" />
                      <div>
                        <h3 className="text-2xl font-bold mb-3">Twoje Prawa są Chronione Prawem UE</h3>
                        <p className="content-prose">
                          Rozporządzenie UE 261/2004 to jedno z najsilniejszych praw konsumenckich w Europie. 
                          Chroni ono pasażerów lotniczych i nakłada na przewoźników obowiązek wypłaty 
                          rekompensaty w przypadku problemów z lotem.
                        </p>
                        <p className="content-prose">
                          Linie lotnicze często próbują unikać wypłat, ale masz prawo dochodzić swoich 
                          roszczeń. Nie daj się zniechęcić odmowom – <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">możesz uzyskać 
                          pieniądze od linii lotniczej</a> nawet wtedy, gdy początkowo odmawia ona wypłaty.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Najczęściej Zadawane Pytania</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy muszę płacić za pomoc w uzyskaniu odszkodowania?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Możesz działać samodzielnie (bez kosztów) lub skorzystać z firm specjalizujących się 
                        w rekompensatach. Większość takich firm działa na zasadzie "no win, no fee" – 
                        płacisz prowizję tylko jeśli otrzymasz pieniądze. Prowizja wynosi zazwyczaj 
                        25-35% kwoty odszkodowania.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Jak długo trwa proces otrzymania rekompensaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Czas oczekiwania zależy od linii lotniczej. Niektóre przewoźniki płacą w ciągu 
                        4-6 tygodni, inne mogą przedłużać proces do kilku miesięcy. Jeśli linia nie reaguje, 
                        sprawa może trafić do sądu, co wydłuża procedurę, ale zwiększa szanse na sukces.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę dostać odszkodowanie za lot sprzed roku?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Tak! W Polsce masz 3 lata od daty lotu na zgłoszenie reklamacji. Nawet jeśli 
                        problem miał miejsce dawno temu, nadal możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">złożyć wniosek o zwrot</a> 
                        i otrzymać pieniądze od linii lotniczej.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli kupiłem bilet promocyjny lub tani?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Cena biletu nie ma znaczenia! Prawa pasażera obowiązują niezależnie od tego, 
                        czy zapłaciłeś 100 zł czy 1000 zł za bilet. Rekompensata za lot przesunięty 
                        czy anulowany przysługuje tak samo na najtańszych, jak i najdroższych biletach.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę dostać pieniądze, jeśli linia zaproponowała mi alternatywny lot?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        To zależy od tego, jak duże było opóźnienie w dotarciu do celu. Jeśli alternatywny 
                        lot spowodował, że dotarłeś 3+ godziny później niż pierwotnie planowano, rekompensata 
                        Ci przysługuje mimo zaproponowania innego przelotu.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia lotnicza twierdzi, że to była nadzwyczajna okoliczność?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Linie lotnicze często nadużywają tego argumentu. Musisz zweryfikować, czy rzeczywiście 
                        była to nadzwyczajna okoliczność (np. ekstremalna pogoda potwierdzona przez służby 
                        meteorologiczne). Problemy techniczne, braki personelu czy inne problemy operacyjne 
                        NIE są nadzwyczajnymi okolicznościami i odszkodowanie przysługuje.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <Clock className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold">Nie Czekaj – Sprawdź Swoje Uprawnienia</h3>
                    <p className="content-prose">
                      Jeśli miałeś problem z lotem w ciągu ostatnich 3 lat, możesz mieć prawo do 
                      rekompensaty finansowej. Weryfikacja zajmuje tylko kilka minut, a możesz 
                      otrzymać 250-600 EUR na swoje konto.
                    </p>
                    <Button size="lg" className="aviation-gradient text-white">
                      <a href="https://claimwinger.com" target="_blank" rel="noopener">
                        Sprawdź, czy przysługuje Ci zwrot
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Konkretne Sytuacje</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Link href="/anulowany-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Przewoźnik odwołał Twój lot? Sprawdź, jak otrzymać rekompensatę 
                          za anulowanie przelotu.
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
                          Zmiana godziny odlotu lub przelot przełożony? Dowiedz się o swoich 
                          prawach do odszkodowania.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/rekompensata-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Rekompensata za Przelot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Kompletny przewodnik po procedurze otrzymywania pieniędzy od przewoźnika.
                        </p>
                      </CardContent>
                    </Card>
                  </Link>

                  <Link href="/paraliz-lotniska-amsterdam">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Paraliż Lotniska Amsterdam</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Chaos na lotnisku Schiphol - poznaj swoje prawa i możliwości.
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
                <ul className="flex flex-wrap gap-2">
                  <li><Link href="/bledy-w-reklamacji-lotu" className="hover:text-foreground transition-colors">Błędy w reklamacji</Link></li>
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