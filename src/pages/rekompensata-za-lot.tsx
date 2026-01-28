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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown, TrendingUp, FileCheck } from "lucide-react";
import Link from "next/link";

export default function RekompensataZaLot() {
  const organizationSchema = createOrganizationSchema();
  const articleSchema = createArticleSchema({
    headline: "Rekompensata za Lot – Kompleksowy Przewodnik 2026",
    description: "Wszystko o rekompensacie za zakłócenia lotów. Poznaj swoje prawa, kwoty odszkodowań i procedurę dochodzenia roszczeń.",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07",
    url: "https://rekompensatalot.info/rekompensata-za-lot"
  });
  const faqSchema = createFAQSchema([
    {
      question: "Czym jest rekompensata za lot?",
      answer: "Rekompensata za lot to odszkodowanie finansowe, które przysługuje pasażerom w przypadku anulowania lotu, znacznych zmian rozkładu lub odmowy przyjęcia na pokład. Wysokość rekompensaty wynosi od 250 do 600 EUR."
    },
    {
      question: "Jak długo mogę ubiegać się o rekompensatę?",
      answer: "W Polsce masz 3 lata od daty zdarzenia na złożenie reklamacji i dochodzenie odszkodowania. Termin ten może się różnić w zależności od kraju, w którym skladasz wniosek."
    }
  ]);

  return (
    <>
      <SEO 
        title="Rekompensata za Lot – Odszkodowanie 250-600 EUR | RekompensataLot.info"
        description="Kompleksowy przewodnik po rekompensatach lotniczych. Sprawdź, kiedy przysługuje Ci odszkodowanie za zakłócenia lotów i jak je uzyskać."
        url="https://rekompensatalot.info/rekompensata-za-lot"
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
                      <Link href="/bledy-w-reklamacji-lotu" className="w-full cursor-pointer">
                        Błędy w Reklamacji Lotu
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
                Rekompensata za Przelot – <br />
                Prosty Przewodnik
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Dowiedz się wszystkiego o rekompensacie za lot: kiedy Ci przysługuje, ile możesz otrzymać 
                i jak skutecznie uzyskać pieniądze od przewoźnika lotniczego.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Co to Jest Rekompensata za Lot?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Rekompensata za lot (zwana też odszkodowaniem lotniczym) to pieniężna rekompensata, 
                    którą przewoźnik lotniczy musi wypłacić pasażerom w przypadku problemów z przelotami. 
                    Jest to forma zadośćuczynienia za niedogodności spowodowane przez linię lotniczą.
                  </p>
                  <p>
                    Wysokość rekompensaty wynosi od 250 do 600 EUR i zależy od długości lotu. Prawo do 
                    otrzymania tych pieniędzy wynika z Rozporządzenia UE 261/2004, które chroni prawa 
                    pasażerów lotniczych w Europie.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <TrendingUp className="w-8 h-8 text-gold-accent" />
                    Kiedy Możesz Otrzymać Rekompensatę?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="content-prose">
                      Rekompensata za przelot przysługuje w trzech głównych sytuacjach:
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-aviation-light p-5 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-3">Anulowany Lot</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Gdy przewoźnik odwołał lot bez odpowiedniego wyprzedzenia lub nie zaproponował 
                          odpowiedniej alternatywy
                        </p>
                        <Link href="/anulowany-lot" className="text-aviation-blue hover:underline text-sm font-semibold">
                          Czytaj więcej →
                        </Link>
                      </div>

                      <div className="bg-aviation-light p-5 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-3">Lot Przesunięty</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Gdy zmiana godziny odlotu lub przełożenie lotu spowodowało znaczne 
                          opóźnienie w dotarciu do celu
                        </p>
                        <Link href="/lot-przesuniety" className="text-aviation-blue hover:underline text-sm font-semibold">
                          Czytaj więcej →
                        </Link>
                      </div>

                      <div className="bg-aviation-light p-5 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-3">Odmowa Wejścia na Pokład</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Gdy pomimo ważnego biletu nie wpuszczono Cię na pokład z powodu 
                          overbookingu (nadsprzedaży miejsc)
                        </p>
                      </div>
                    </div>

                    <p className="content-prose pt-4">
                      Aby <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić, czy przysługuje Ci zwrot</a>, 
                      możesz skorzystać z bezpłatnego kalkulatora online, który zweryfikuje Twoją sytuację.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Wysokość Rekompensaty za Przelot</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    Kwota pieniędzy, którą możesz otrzymać, zależy wyłącznie od odległości lotu. 
                    Cena biletu, klasa podróży czy linia lotnicza nie mają znaczenia. Oto dokładne 
                    stawki określone prawem europejskim:
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center border-2">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">250 €</div>
                        <CardTitle className="text-xl">Loty Krótkie</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-sm font-semibold">Do 1500 km</p>
                          <div className="text-xs text-muted-foreground space-y-1">
                            <p>• Warszawa → Londyn</p>
                            <p>• Kraków → Berlin</p>
                            <p>• Gdańsk → Kopenhaga</p>
                            <p>• Poznań → Amsterdam</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2 border-gold-accent/50">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">400 €</div>
                        <CardTitle className="text-xl">Loty Średnie</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-sm font-semibold">1500-3500 km</p>
                          <div className="text-xs text-muted-foreground space-y-1">
                            <p>• Warszawa → Barcelona</p>
                            <p>• Kraków → Lizbona</p>
                            <p>• Gdańsk → Ateny</p>
                            <p>• Poznań → Madryt</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="text-center border-2">
                      <CardHeader>
                        <div className="text-5xl font-bold text-aviation-blue mb-2">600 €</div>
                        <CardTitle className="text-xl">Loty Długie</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-sm font-semibold">Powyżej 3500 km</p>
                          <div className="text-xs text-muted-foreground space-y-1">
                            <p>• Warszawa → Nowy Jork</p>
                            <p>• Kraków → Dubai</p>
                            <p>• Gdańsk → Bangkok</p>
                            <p>• Poznań → Los Angeles</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Jak Uzyskać Pieniądze – Krok po Kroku</h2>
                <div className="space-y-6">
                  <p className="content-prose">
                    Proces otrzymania rekompensaty za lot składa się z kilku prostych kroków. 
                    Możesz działać samodzielnie lub skorzystać z pomocy specjalistów.
                  </p>

                  <div className="space-y-4">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold flex-shrink-0">1</div>
                          <CardTitle className="text-xl">Zbierz Niezbędne Dokumenty</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm mb-3">
                          Przygotuj dokumentację dotyczącą Twojego lotu:
                        </p>
                        <ul className="space-y-2 text-sm">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Potwierdzenie rezerwacji z numerem lotu i datą</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Karta pokładowa (jeśli ją otrzymałeś)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Wszelkie komunikaty od linii lotniczej (e-maile, SMS-y)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-aviation-blue mt-1 flex-shrink-0" />
                            <span>Dokumentacja dodatkowych kosztów (jeśli poniosłeś)</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold flex-shrink-0">2</div>
                          <CardTitle className="text-xl">Zweryfikuj Swoje Uprawnienia</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Sprawdź, czy Twoja sytuacja kwalifikuje się do rekompensaty. 
                          Możesz to zrobić online w kilka minut – wystarczy podać podstawowe 
                          informacje o locie. <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Sprawdź swoją sprawę</a> i 
                          dowiedz się, ile dokładnie pieniędzy możesz otrzymać od przewoźnika.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold flex-shrink-0">3</div>
                          <CardTitle className="text-xl">Rozpocznij Procedurę Rekompensaty</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm mb-3">
                          Masz dwie opcje:
                        </p>
                        <div className="space-y-3 text-sm">
                          <div className="bg-aviation-light p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Opcja A: Samodzielnie</h4>
                            <p className="text-muted-foreground">
                              Skontaktuj się bezpośrednio z linią lotniczą, złóż reklamację i 
                              negocjuj samodzielnie. Zajmuje więcej czasu i wymaga cierpliwości.
                            </p>
                          </div>
                          <div className="bg-aviation-light p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Opcja B: Z pomocą specjalistów (polecane)</h4>
                            <p className="text-muted-foreground">
                              <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">Rozpocznij procedurę odszkodowania</a> z 
                              pomocą firm specjalizujących się w rekompensatach lotniczych. 
                              Płacisz prowizję tylko w przypadku sukcesu (zwykle 25-35% kwoty).
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full aviation-gradient text-white flex items-center justify-center font-bold flex-shrink-0">4</div>
                          <CardTitle className="text-xl">Otrzymaj Pieniądze na Konto</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Po pozytywnym rozpatrzeniu sprawy rekompensata zostanie przelana na 
                          Twoje konto bankowe. Czas oczekiwania wynosi zazwyczaj od kilku tygodni 
                          do kilku miesięcy, w zależności od współpracy linii lotniczej.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <Card className="border-2 border-gold-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <FileCheck className="w-8 h-8 text-gold-accent" />
                    Najważniejsze Fakty o Rekompensacie za Lot
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                      <span><strong>Kwota niezależna od ceny biletu:</strong> Czy zapłaciłeś 100 zł czy 2000 zł – rekompensata wynosi tyle samo (zależy tylko od dystansu)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                      <span><strong>Masz 3 lata na złożenie wniosku:</strong> Nawet za lot sprzed roku możesz otrzymać pieniądze</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                      <span><strong>Dotyczy wszystkich typów biletów:</strong> Promocyjne, regularne, służbowe – nie ma znaczenia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                      <span><strong>Prawo UE chroni Twoje interesy:</strong> Rozporządzenie 261/2004 nakłada obowiązki na wszystkie linie lotnicze</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                      <span><strong>Możesz działać bez ryzyka finansowego:</strong> Firmy specjalistyczne działają na zasadzie "no win, no fee"</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Najczęstsze Pytania o Rekompensatę</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy rekompensata to samo co zwrot kosztów biletu?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        NIE. To dwie różne rzeczy. Zwrot kosztów biletu to oddanie Ci pieniędzy 
                        za niewykorzystany bilet. Rekompensata to dodatkowe pieniądze (250-600 EUR) 
                        jako zadośćuczynienie za niedogodności. W niektórych przypadkach przysługuje 
                        Ci jedno, drugie lub obydwa naraz.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli linia lotnicza odmawia wypłaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Przewoźnicy często próbują unikać wypłat, powołując się na różne wymówki. 
                        Nie daj się zniechęcić pierwszą odmową. Jeśli działasz przez specjalistyczną 
                        firmę, oni zajmą się negocjacjami i w razie potrzeby sprawą sądową. 
                        Statystyki pokazują, że <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">większość spraw kończy się sukcesem</a>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy mogę otrzymać rekompensatę za lot służbowy opłacony przez pracodawcę?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK! Prawo do rekompensaty przysługuje pasażerowi (Tobie), nie osobie, która 
                        kupiła bilet. Jeśli to Ty leciałeś, to Ty możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">uzyskać pieniądze od linii lotniczej</a>, 
                        nawet jeśli bilet opłacił pracodawca lub ktoś inny.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy dzieci też mają prawo do rekompensaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        TAK. Każdy pasażer z własnym miejscem siedzącym ma prawo do rekompensaty, 
                        niezależnie od wieku. Jeśli leciałeś z dzieckiem, które miało własny bilet, 
                        możesz otrzymać rekompensatę także za nie (w imieniu dziecka).
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Ile czasu zajmuje cała procedura?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        To zależy od linii lotniczej. Niektóre przewoźniki wypłacają rekompensatę 
                        w ciągu 4-8 tygodni. Inne przeciągają proces i sprawa może trwać kilka miesięcy, 
                        szczególnie jeśli trafia do sądu. Dlatego warto <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">skorzystać z pomocy 
                        specjalistów</a>, którzy znają najskuteczniejsze metody.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <Clock className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold">Gotowy, Aby Otrzymać Swoją Rekompensatę?</h3>
                    <p className="content-prose">
                      Weryfikacja zajmuje tylko kilka minut. Sprawdź, czy przysługuje Ci zwrot 
                      i ile dokładnie możesz otrzymać. Proces jest prosty, a sukces bardzo prawdopodobny.
                    </p>
                    <Button size="lg" className="aviation-gradient text-white">
                      <a href="https://claimwinger.com" target="_blank" rel="noopener">
                        Sprawdź, ile możesz otrzymać
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Zobacz Także</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/anulowany-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full border-2 hover:border-aviation-blue/50">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Szczegółowy przewodnik po rekompensacie za anulowanie przelotu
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
                          Co zrobić, gdy linia zmieniła godzinę odlotu lub przełożyła lot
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
                          Kompletny przewodnik po prawach pasażera i procedurach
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