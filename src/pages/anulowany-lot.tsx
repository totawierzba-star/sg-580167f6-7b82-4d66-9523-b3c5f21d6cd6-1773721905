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

export default function AnulowanyLot() {
  const organizationSchema = createOrganizationSchema();
  
  const articleSchema = createArticleSchema({
    headline: "Anulowany Lot - Jak Uzyskać Rekompensatę za Anulowanie Lotu",
    description: "Linia lotnicza anulowała Twój lot? Dowiedz się, jakie masz prawa i jak otrzymać rekompensatę 250-600 EUR za anulowanie lotu. Poradnik krok po kroku.",
    url: "https://rekompensatalot.info/anulowany-lot",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07"
  });

  const faqSchema = createFAQSchema([
    {
      question: "Ile czasu mam na zgłoszenie reklamacji za anulowany lot?",
      answer: "W Polsce masz do 3 lat od daty anulowania lotu na złożenie reklamacji. Jednak im szybciej zaczniesz procedurę, tym lepiej - dokumenty będą świeższe, a proces może przebiegać sprawniej."
    },
    {
      question: "Czy mogę otrzymać rekompensatę jeśli linia zaproponowała mi alternatywny lot?",
      answer: "Tak, w niektórych przypadkach. Jeśli alternatywny lot powoduje znaczne opóźnienie ponad 2-4 godziny w zależności od dystansu lub nie był zaproponowany wystarczająco wcześnie, nadal możesz uzyskać pieniądze od linii lotniczej."
    },
    {
      question: "Czy rekompensata dotyczy lotów czarterowych?",
      answer: "Tak, prawa pasażerów obowiązują również w przypadku lotów czarterowych. Jeśli Twój lot czarterowy został anulowany, masz takie same uprawnienia do rekompensaty jak w przypadku lotów regularnych."
    }
  ]);

  return (
    <>
      <SEO
        title="Anulowany Lot - Jak Uzyskać Rekompensatę? | RekompensataLot.info"
        description="Linia lotnicza anulowała Twój lot? Dowiedz się, jakie masz prawa i jak otrzymać rekompensatę 250-600 EUR za anulowanie lotu. Poradnik krok po kroku."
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
                Anulowany Lot – <br />
                Twoje Prawa i Rekompensata
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Gdy linia lotnicza anulowała Twój lot, możesz mieć prawo do rekompensaty finansowej. 
                Dowiedz się, kiedy przysługuje Ci zwrot i jak go uzyskać.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Co to znaczy, że lot został anulowany?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Anulowanie lotu to sytuacja, w której przewoźnik lotniczy całkowicie rezygnuje z realizacji 
                    zaplanowanego przelotu. Oznacza to, że samolot w ogóle nie odlatuje z lotniska, a pasażerowie 
                    otrzymują informację o anulowaniu.
                  </p>
                  <p>
                    Anulowany lot różni się od opóźnienia czy zmiany godziny odlotu – w tym przypadku przewoźnik 
                    całkowicie rezygnuje z danego połączenia. Może zaproponować alternatywny przelot lub zwrot 
                    kosztów biletu, ale w wielu przypadkach <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">przysługuje Ci również rekompensata finansowa</a>.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Euro className="w-8 h-8 text-gold-accent" />
                    Wysokość Rekompensaty za Anulowany Lot
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="content-prose">
                      Kwota odszkodowania zależy od długości trasy lotu:
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-aviation-blue mb-2">250 EUR</div>
                        <div className="text-sm text-muted-foreground">Do 1500 km</div>
                      </div>
                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-aviation-blue mb-2">400 EUR</div>
                        <div className="text-sm text-muted-foreground">1500-3500 km</div>
                      </div>
                      <div className="bg-aviation-light p-6 rounded-lg text-center">
                        <div className="text-3xl font-bold text-aviation-blue mb-2">600 EUR</div>
                        <div className="text-sm text-muted-foreground">Powyżej 3500 km</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Kiedy Masz Prawo do Rekompensaty?</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Warunki Otrzymania Pieniędzy
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="content-prose">
                        Rekompensata za anulowanie lotu przysługuje, gdy:
                      </p>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Lot został anulowany mniej niż 14 dni przed planowanym odlotem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Linia lotnicza nie zaproponowała odpowiedniej alternatywy</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Anulowanie nie było spowodowane nadzwyczajnymi okolicznościami</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Lot odbywał się z lotniska w UE lub przez przewoźnika z UE</span>
                        </li>
                      </ul>
                      <p className="content-prose pt-4">
                        Jeśli spełniasz te warunki, możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">złożyć wniosek o rekompensatę</a> i otrzymać 
                        pieniądze od linii lotniczej.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-amber-600" />
                        Kiedy Rekompensata NIE Przysługuje?
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Anulowanie spowodowane ekstremalnymi warunkami pogodowymi</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Strajki kontrolerów ruchu lotniczego</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Zagrożenia bezpieczeństwa (np. alarm bombowy)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                          <span>Dostałeś powiadomienie o anulowaniu ponad 14 dni wcześniej</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Jak Uzyskać Pieniądze za Anulowany Lot?</h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">1</div>
                        <CardTitle>Zbierz Dokumenty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Potwierdzenie rezerwacji</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Karta pokładowa (jeśli była wydana)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Potwierdzenie anulowania od linii lotniczej</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">2</div>
                        <CardTitle>Sprawdź Uprawnienia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Zweryfikuj, czy spełniasz warunki do otrzymania rekompensaty. 
                          Możesz <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić swoją sprawę online</a> w 
                          kilka minut i dowiedzieć się, ile pieniędzy Ci przysługuje.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">3</div>
                        <CardTitle>Rozpocznij Procedurę</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Możesz samodzielnie skontaktować się z linią lotniczą lub skorzystać z profesjonalnej 
                          pomocy. Wiele osób decyduje się <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">rozpocząć procedurę odszkodowania online</a>, 
                          gdzie specjaliści zajmują się całym procesem.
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
                          Po pozytywnym rozpatrzeniu sprawy, pieniądze wpłyną na Twoje konto. 
                          Wysokość rekompensaty to 250-600 EUR w zależności od długości lotu.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Często Zadawane Pytania</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Ile czasu mam na zgłoszenie reklamacji za anulowany lot?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        W Polsce masz do 3 lat od daty anulowania lotu na złożenie reklamacji. Jednak im 
                        szybciej zaczniesz procedurę, tym lepiej – dokumenty będą świeższe, a proces może 
                        przebiegać sprawniej.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę otrzymać rekompensatę, jeśli linia zaproponowała mi alternatywny lot?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Tak, w niektórych przypadkach. Jeśli alternatywny lot powoduje znaczne opóźnienie 
                        (ponad 2-4 godziny w zależności od dystansu) lub nie był zaproponowany wystarczająco 
                        wcześnie, nadal możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">uzyskać pieniądze od linii lotniczej</a>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy rekompensata dotyczy lotów czarterowych?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Tak, prawa pasażerów obowiązują również w przypadku lotów czarterowych. Jeśli Twój 
                        lot czarterowy został anulowany, masz takie same uprawnienia do rekompensaty jak 
                        w przypadku lotów regularnych.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli kupiłem bilet u pośrednika (np. biuro podróży)?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        To nie ma znaczenia – rekompensacja za anulowanie lotu przysługuje od linii lotniczej, 
                        niezależnie od tego, gdzie kupiłeś bilet. Możesz <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">złożyć wniosek o zwrot</a> bezpośrednio 
                        wobec przewoźnika.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <Clock className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold">Nie Trać Czasu</h3>
                    <p className="content-prose">
                      Jeśli Twój lot został anulowany, nie czekaj. Sprawdź swoje uprawnienia i rozpocznij 
                      procedurę odzyskania pieniędzy. Proces jest prosty i możesz otrzymać 250-600 EUR rekompensaty.
                    </p>
                    <Button size="lg" className="aviation-gradient text-white">
                      <a href="https://claimwinger.com/pl/odwolany-lot" target="_blank" rel="noopener">
                        Sprawdź, ile Ci się należy
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Zobacz Również</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/lot-przesuniety">
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader>
                        <CardTitle className="text-lg">Lot Przesunięty</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Zmiana godziny odlotu? Sprawdź swoje prawa
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/odszkodowanie-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader>
                        <CardTitle className="text-lg">Odszkodowanie za Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Poznaj swoje prawa pasażera i wysokość rekompensaty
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
                <Link href="/lot-przesuniety" className="hover:text-primary transition-colors">Lot Przesunięty</Link>
                <Link href="/odszkodowanie-za-lot" className="hover:text-primary transition-colors">Odszkodowanie</Link>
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