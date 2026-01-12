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
import { Plane, Euro, Shield, Clock, FileText, CheckCircle2, AlertCircle, ChevronDown, Calendar } from "lucide-react";
import Link from "next/link";

export default function LotPrzesuniety() {
  const organizationSchema = createOrganizationSchema();
  
  const articleSchema = createArticleSchema({
    headline: "Lot Przesunięty - Zmiana Godziny Odlotu | Rekompensata",
    description: "Linia lotnicza przesunęła Twój lot lub zmieniła godzinę odlotu? Sprawdź, czy należy Ci się rekompensata 250-600 EUR za lot przełożony lub zmieniony.",
    url: "https://rekompensatalot.info/lot-przesuniety",
    datePublished: "2026-01-07",
    dateModified: "2026-01-07"
  });

  const faqSchema = createFAQSchema([
    {
      question: "Czy linia lotnicza może przesuwać lot bez mojej zgody?",
      answer: "Tak, przewoźnik ma prawo do zmiany godziny odlotu z przyczyn operacyjnych. Jednak jeśli zmiana jest znacząca i wprowadzona późno, przysługuje Ci rekompensata finansowa."
    },
    {
      question: "Ile dokładnie godzin przesunięcia daje prawo do rekompensaty?",
      answer: "Kluczowe jest ostateczne opóźnienie przybycia do celu. Jeśli lot przesunięty powoduje, że docierasz 3 lub więcej godzin później niż pierwotnie planowano, możesz złożyć wniosek o rekompensatę."
    },
    {
      question: "Czy rekompensata dotyczy też lotów przełożonych na inny dzień?",
      answer: "Tak, jeśli lot przełożony na inny dzień powoduje znaczące opóźnienie w dotarciu do celu, masz takie samo prawo do rekompensaty. Zmiana daty przelotu często oznacza jeszcze większe niedogodności i tym bardziej uprawnia do otrzymania pieniędzy."
    }
  ]);

  return (
    <>
      <SEO
        title="Lot Przesunięty - Zmiana Godziny Odlotu | Rekompensata | RekompensataLot.info"
        description="Linia lotnicza przesunęła Twój lot lub zmieniła godzinę odlotu? Sprawdź, czy należy Ci się rekompensata 250-600 EUR za lot przełożony lub zmieniony."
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
                Lot Przesunięty? <br />
                Zmiana Godziny Odlotu?
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Kiedy przewoźnik przesuwa lot, zmienia godzinę odlotu lub przekłada przelot, 
                możesz mieć prawo do rekompensaty finansowej. Dowiedz się, kiedy należą Ci się pieniądze.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              
              <div>
                <h2 className="section-heading">Co to Znaczy Lot Przesunięty?</h2>
                <div className="content-prose space-y-4">
                  <p>
                    Lot przesunięty (lot przełożony, lot zmieniony) to sytuacja, gdy linia lotnicza zmienia 
                    pierwotną godzinę odlotu na inną. To może być przesunięcie o kilka godzin lub nawet całą dobę. 
                    Zmiana godziny odlotu może dotyczyć również daty przelotu.
                  </p>
                  <p>
                    Gdy przewoźnik przesuwa lot lub zmienia termin przelotu bez Twojej zgody, masz określone 
                    prawa jako pasażer. W wielu przypadkach taka zmiana uprawnia Cię do <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">otrzymania rekompensaty finansowej od linii lotniczej</a>.
                  </p>
                </div>
              </div>

              <Card className="border-2 border-aviation-blue/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Calendar className="w-8 h-8 text-gold-accent" />
                    Typy Zmian i Przesunięć
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-aviation-light p-6 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-2">Przesunięcie o kilka godzin</h3>
                        <p className="text-sm text-muted-foreground">
                          Lot zaplanowany na 10:00 przeniesiony na 15:00 tego samego dnia
                        </p>
                      </div>
                      <div className="bg-aviation-light p-6 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-2">Zmiana dnia odlotu</h3>
                        <p className="text-sm text-muted-foreground">
                          Przelot z poniedziałku przełożony na wtorek lub inny dzień
                        </p>
                      </div>
                      <div className="bg-aviation-light p-6 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-2">Przesunięcie na wcześniejszą godzinę</h3>
                        <p className="text-sm text-muted-foreground">
                          Lot z 18:00 zmieniony na 12:00, co może być równie problematyczne
                        </p>
                      </div>
                      <div className="bg-aviation-light p-6 rounded-lg">
                        <h3 className="font-bold text-aviation-blue mb-2">Całkowita zmiana rozkładu</h3>
                        <p className="text-sm text-muted-foreground">
                          Znacząca zmiana terminu przelotu, np. o kilka dni
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Kiedy Przysługuje Ci Rekompensata?</h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Warunki Otrzymania Pieniędzy za Przesunięty Lot
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="content-prose">
                        Rekompensata za lot przesunięty lub zmianę godziny odlotu przysługuje, gdy:
                      </p>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zmiana była wprowadzona mniej niż 14 dni przed planowanym odlotem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Lot przesunięty powoduje znaczące opóźnienie przybycia (3+ godziny)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Nie zostałeś odpowiednio wcześniej poinformowany o zmianie</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-aviation-blue mt-1 flex-shrink-0" />
                          <span>Zmiana nie była spowodowana nadzwyczajnymi okolicznościami</span>
                        </li>
                      </ul>
                      <p className="content-prose pt-4">
                        Jeśli spełniasz te warunki, możesz <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">uzyskać pieniądze od linii lotniczej</a> – 
                        od 250 do 600 EUR w zależności od długości trasy.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-gold-accent/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Euro className="w-6 h-6 text-gold-accent" />
                        Wysokość Odszkodowania
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center p-4">
                          <div className="text-3xl font-bold text-aviation-blue mb-2">250 EUR</div>
                          <div className="text-sm text-muted-foreground">Trasy do 1500 km</div>
                          <div className="text-xs text-muted-foreground mt-1">(np. Warszawa-Amsterdam)</div>
                        </div>
                        <div className="text-center p-4">
                          <div className="text-3xl font-bold text-aviation-blue mb-2">400 EUR</div>
                          <div className="text-sm text-muted-foreground">Trasy 1500-3500 km</div>
                          <div className="text-xs text-muted-foreground mt-1">(np. Warszawa-Lizbona)</div>
                        </div>
                        <div className="text-center p-4">
                          <div className="text-3xl font-bold text-aviation-blue mb-2">600 EUR</div>
                          <div className="text-sm text-muted-foreground">Powyżej 3500 km</div>
                          <div className="text-xs text-muted-foreground mt-1">(np. Warszawa-Dubai)</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Jak Postąpić, Gdy Lot Został Przesunięty?</h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">1</div>
                        <CardTitle>Sprawdź Szczegóły Zmiany</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Dokładnie sprawdź, o ile godzin przesunięto lot, kiedy otrzymałeś informację 
                          o zmianie i jaki jest nowy termin przelotu. Te informacje będą potrzebne przy 
                          ubieganiu się o rekompensatę.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">2</div>
                        <CardTitle>Zachowaj Dokumentację</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Zapisz wszystkie e-maile i SMS-y z informacją o przesunięciu lotu. Zachowaj 
                          pierwotne potwierdzenie rezerwacji z oryginalną godziną odlotu oraz nowe potwierdzenie 
                          ze zmienioną godziną.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">3</div>
                        <CardTitle>Zweryfikuj Uprawnienia</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Sprawdź, czy zmiana godziny odlotu daje Ci prawo do rekompensaty. 
                          Możesz <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">sprawdzić swoją sprawę online</a> i 
                          dowiedzieć się w kilka minut, ile pieniędzy możesz otrzymać.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full aviation-gradient text-white flex items-center justify-center text-xl font-bold mb-4">4</div>
                        <CardTitle>Rozpocznij Procedurę Zwrotu</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">
                          Złóż reklamację do linii lotniczej lub skorzystaj z profesjonalnej pomocy. 
                          Wiele osób decyduje się <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">rozpocząć procedurę odszkodowania przez internet</a>, 
                          gdzie specjaliści zajmują się całą sprawą.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Przykłady Sytuacji</h2>
                <div className="space-y-4">
                  <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        Przypadek 1: Rekompensata PRZYSŁUGUJE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Zarezerwowałeś lot z Warszawy do Barcelony na 10 maja o godzinie 14:00. 
                        5 maja (5 dni przed lotem) linia lotnicza informuje Cię, że lot został przesunięty 
                        na 15:00 następnego dnia (11 maja). Dotrzesz do celu ponad 24 godziny później niż 
                        planowałeś. <strong>W tej sytuacji możesz otrzymać 400 EUR rekompensaty.</strong>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600" />
                        Przypadek 2: Rekompensata NIE przysługuje
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Kupiłeś bilet na lot za 6 miesięcy. 4 miesiące przed odlotem przewoźnik informuje 
                        Cię o zmianie godziny odlotu z 10:00 na 14:00. Choć zmiana jest niewygodna, 
                        zostałeś poinformowany ponad 14 dni wcześniej. <strong>W tym przypadku rekompensata 
                        nie przysługuje</strong>, chociaż możesz rozważyć zmianę rezerwacji lub zwrot biletu.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        Przypadek 3: Rekompensata PRZYSŁUGUJE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Lot z Krakowa do Londynu zaplanowany na 15:00. 10 dni przed odlotem linia przesunęła 
                        lot na 23:00 tego samego dnia. Dotrzesz do miejsca docelowego o 8 godzin później. 
                        Zmiana jest na tyle znacząca, że <strong>możesz ubiegać się o 250 EUR rekompensaty</strong> 
                        za lot przesunięty.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h2 className="section-heading">Często Zadawane Pytania</h2>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy linia lotnicza może przesuwać lot bez mojej zgody?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Tak, przewoźnik ma prawo do zmiany godziny odlotu z przyczyn operacyjnych. 
                        Jednak jeśli zmiana jest znacząca i wprowadzona późno, przysługuje Ci rekompensata 
                        finansowa. Możesz także odmówić lotu i żądać pełnego zwrotu kosztów biletu.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Ile dokładnie godzin przesunięcia daje prawo do rekompensaty?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Kluczowe jest ostateczne opóźnienie przybycia do celu. Jeśli lot przesunięty powoduje, 
                        że docierasz 3 lub więcej godzin później niż pierwotnie planowano, możesz 
                        <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold ml-1">złożyć wniosek o rekompensatę</a>.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Co jeśli lot zmieniony na wcześniejszą godzinę jest dla mnie niemożliwy?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Jeśli linia przesuwa lot na wcześniejszą godzinę i nie możesz dotrzeć na lotnisko, 
                        masz prawo odmówić tego lotu. Przewoźnik powinien zaproponować Ci alternatywny przelot 
                        lub zwrot pieniędzy. W przypadku znaczących zmian możesz także ubiegać się o rekompensatę.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Czy rekompensata dotyczy też lotów przełożonych na inny dzień?</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">
                        Tak, jeśli lot przełożony na inny dzień powoduje znaczące opóźnienie w dotarciu do celu, 
                        masz takie samo prawo do rekompensaty. Zmiana daty przelotu często oznacza jeszcze większe 
                        niedogodności i tym bardziej uprawnia do <a href="https://claimwinger.com" target="_blank" rel="noopener" className="text-aviation-blue hover:underline font-semibold">otrzymania pieniędzy od linii lotniczej</a>.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-aviation-light border-0">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <Clock className="w-12 h-12 text-aviation-blue mx-auto" />
                    <h3 className="text-2xl font-bold">Nie Rezygnuj ze Swoich Praw</h3>
                    <p className="content-prose">
                      Lot przesunięty, zmiana godziny odlotu lub przelot przełożony – w każdej z tych sytuacji 
                      możesz mieć prawo do rekompensaty. Sprawdź swoje uprawnienia i rozpocznij procedurę 
                      odzyskania pieniędzy.
                    </p>
                    <Button size="lg" className="aviation-gradient text-white">
                      <a href="https://claimwinger.com/pl/opozniony-lot" target="_blank" rel="noopener">
                        Sprawdź swoją sprawę teraz
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div>
                <h2 className="section-heading">Zobacz Również</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  <Link href="/anulowany-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader>
                        <CardTitle className="text-lg">Anulowany Lot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Co zrobić, gdy linia anulowała lot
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
                          Kompletny przewodnik po prawach pasażera
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                  <Link href="/rekompensata-za-lot">
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader>
                        <CardTitle className="text-lg">Rekompensata za Przelot</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Jak otrzymać pieniądze od przewoźnika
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