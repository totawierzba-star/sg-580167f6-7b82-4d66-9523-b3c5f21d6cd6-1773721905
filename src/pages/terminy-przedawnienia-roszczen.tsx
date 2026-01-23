import React from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Clock, Calendar, AlertTriangle, CheckCircle, Info, Scale } from "lucide-react";
import { JsonLd, createArticleSchema, createBreadcrumbSchema, createFAQSchema } from "@/components/JsonLd";
import Link from "next/link";

export default function TerminyPrzedawnieniaRoszczen() {
  const faqItems = [
    {
      question: "Czy mogę dochodzić odszkodowania za lot sprzed 2 lat?",
      answer: "Tak, w Polsce termin przedawnienia wynosi 3 lata od daty lotu. Lot sprzed 2 lat jest wciąż w terminie. Jednak im szybciej złożysz wniosek, tym lepiej - linie lotnicze chętniej wypłacają świeże roszczenia."
    },
    {
      question: "Od kiedy liczy się termin przedawnienia?",
      answer: "Termin przedawnienia zaczyna biec od daty planowanego przylotu, nie od daty złożenia reklamacji. Jeśli Twój lot był 15 stycznia 2023, to termin upływa 15 stycznia 2026."
    },
    {
      question: "Co się stanie jeśli złożę wniosek dzień po terminie przedawnienia?",
      answer: "Linia lotnicza może odmówić rozpatrzenia roszczenia powołując się na przedawnienie. Sąd również odrzuci takie roszczenie. Dlatego ważne jest działanie w terminie."
    },
    {
      question: "Czy złożenie reklamacji przerywa termin przedawnienia?",
      answer: "W Polsce złożenie reklamacji samo w sobie nie przerywa biegu przedawnienia. Przerywa go dopiero wezwanie do zapłaty, uznanie roszczenia przez dłużnika lub wniesienie pozwu do sądu."
    },
    {
      question: "Jaki termin przedawnienia obowiązuje dla lotów z Polski do UK po Brexicie?",
      answer: "Dla lotów z Polski do UK (lub odwrotnie) nadal obowiązuje Rozporządzenie 261/2004 i polskie terminy przedawnienia (3 lata), jeśli lot wykonuje przewoźnik unijny lub start nastąpił z terytorium UE."
    },
    {
      question: "Czy firma odszkodowawcza może pomóc jeśli termin prawie upłynął?",
      answer: "Tak, profesjonalne firmy mogą szybko złożyć wniosek i w razie potrzeby natychmiast skierować sprawę do sądu, aby przerwać bieg przedawnienia. To często ostatnia szansa na odzyskanie pieniędzy."
    }
  ];

  const countryTerms = [
    { country: "Polska", term: "3 lata", law: "Kodeks cywilny art. 118" },
    { country: "Niemcy", term: "3 lata", law: "BGB § 195" },
    { country: "Francja", term: "5 lat", law: "Code civil art. 2224" },
    { country: "Hiszpania", term: "5 lat", law: "Código Civil art. 1964" },
    { country: "Włochy", term: "2 lata", law: "Codice Civile art. 2951" },
    { country: "Wielka Brytania", term: "6 lat", law: "Limitation Act 1980" },
    { country: "Holandia", term: "2 lata", law: "Burgerlijk Wetboek art. 3:310" },
    { country: "Belgia", term: "1 rok", law: "Code civil art. 2272" },
    { country: "Austria", term: "3 lata", law: "ABGB § 1486" },
    { country: "Szwecja", term: "3 lata", law: "Preskriptionslagen" }
  ];

  return (
    <>
      <SEO
        title="Terminy Przedawnienia Roszczeń Lotniczych - Ile Masz Czasu? | RekompensataLot.pl"
        description="Szczegółowy przewodnik po terminach przedawnienia roszczeń o odszkodowanie za zakłócone loty. Dowiedz się, ile masz czasu na złożenie wniosku w poszczególnych krajach UE i co się stanie po upływie terminu."
        url="https://rekompensatalot.pl/terminy-przedawnienia-roszczen"
      />
      <JsonLd data={createArticleSchema({
        headline: "Terminy Przedawnienia Roszczeń Lotniczych - Kompletny Przewodnik Prawny",
        description: "Wszystko o terminach przedawnienia roszczeń o rekompensatę za zakłócone loty lotnicze w krajach UE",
        datePublished: "2026-01-23",
        dateModified: "2026-01-23",
        url: "https://rekompensatalot.pl/terminy-przedawnienia-roszczen"
      })} />
      <JsonLd data={createBreadcrumbSchema([
        { name: "Strona główna", url: "https://rekompensatalot.pl" },
        { name: "Terminy Przedawnienia", url: "https://rekompensatalot.pl/terminy-przedawnienia-roszczen" }
      ])} />
      <JsonLd data={createFAQSchema(faqItems)} />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* Hero */}
        <section className="relative py-16 md:py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-orange-600/5" />
          <div className="max-w-4xl mx-auto relative">
            <Badge className="mb-4 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">
              <Clock className="w-3 h-3 mr-1" />
              Terminy Prawne
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent leading-tight">
              Terminy Przedawnienia Roszczeń Lotniczych
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Ile czasu masz na złożenie wniosku o odszkodowanie za zakłócony lot? Poznaj terminy 
              przedawnienia w krajach UE, dowiedz się co przerywa bieg terminu i jak zabezpieczyć swoje roszczenie.
            </p>
            <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white shadow-lg">
                <Calendar className="w-5 h-5 mr-2" />
                Sprawdź Swoją Sprawę Teraz
              </Button>
            </Link>
          </div>
        </section>

        {/* Alert */}
        <section className="py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-amber-900 dark:text-amber-100 mb-2">
                    Nie Zwlekaj z Dochodzeniem Odszkodowania!
                  </h3>
                  <p className="text-amber-800 dark:text-amber-200 text-sm leading-relaxed">
                    Choć masz teoretycznie kilka lat na złożenie wniosku, linie lotnicze znacznie chętniej 
                    wypłacają odszkodowania za świeże roszczenia. Im więcej czasu minie, tym trudniej 
                    będzie udowodnić swoją sprawę i zdobyć dokumentację. <strong>Działaj jak najszybciej!</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Polska - Główny Termin */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                <Clock className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-4xl font-bold mb-4">Terminy w Polsce</h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Dla lotów z Polski lub do Polski (jeśli przewoźnik unijny) obowiązują polskie przepisy o przedawnieniu
              </p>
            </div>

            <Card className="p-8 mb-8 border-l-4 border-blue-600">
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-4">3 Lata Terminu Przedawnienia</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-lg">
                    Zgodnie z art. 118 Kodeksu cywilnego, roszczenia majątkowe (w tym odszkodowanie za lot) 
                    przedawniają się z upływem <strong className="text-blue-600">3 lat</strong> od dnia, w którym 
                    roszczenie stało się wymagalne.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Od Kiedy Liczy Się Termin?
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300 mb-4">
                      Termin rozpoczyna bieg od <strong>daty planowanego przylotu do miejsca docelowego</strong>, 
                      nie od daty startu czy złożenia reklamacji.
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-600">
                      <p className="text-sm font-mono text-slate-700 dark:text-slate-300">
                        <strong>Przykład:</strong><br />
                        Planowany przylot: <span className="text-blue-600 font-bold">15 stycznia 2023, 18:00</span><br />
                        Termin przedawnienia upływa: <span className="text-red-600 font-bold">15 stycznia 2026, 23:59</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-l-4 border-green-600">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Co Przerywa Bieg Przedawnienia?
                </h4>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Wezwanie do zapłaty</strong> - formalne pismo wzywające do wypłaty (nie zwykła reklamacja)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Uznanie roszczenia</strong> przez linię lotniczą (nawet częściowe)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Wniesienie pozwu</strong> do sądu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold min-w-[20px]">•</span>
                    <span><strong>W_equalTo postępowania mediacyjnego</strong> (za zgodą obu stron)</span>
                  </li>
                </ul>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 italic">
                  Po przerwaniu biegu przedawnienia termin zaczyna biec od nowa (kolejne 3 lata)
                </p>
              </Card>

              <Card className="p-6 border-l-4 border-red-600">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  Co NIE Przerywa Biegu?
                </h4>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Zwykła reklamacja</strong> złożona do linii lotniczej (bez wezwania do zapłaty)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold min-w-[20px]">•</span>
                    <span><strong>E-maile</strong> z pytaniami o status sprawy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Korespondencja</strong> niebędąca formalnym wezwaniem</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Skarga do ULC</strong> (organ nie ma kompetencji do przerywania przedawnienia)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold min-w-[20px]">•</span>
                    <span><strong>Negocjacje</strong> z linią lotniczą bez formalnego uznania roszczenia</span>
                  </li>
                </ul>
                <p className="text-xs text-red-700 dark:text-red-300 mt-4 italic font-semibold">
                  ⚠️ Bieg przedawnienia toczy się dalej!
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Terminy w Innych Krajach */}
        <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Terminy Przedawnienia w Krajach UE
            </h2>
            <p className="text-center text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto">
              Każdy kraj UE ma własne przepisy o przedawnieniu roszczeń. Wybór właściwego prawa może 
              być kluczowy dla sukcesu Twojej sprawy. Zazwyczaj stosuje się prawo kraju sądu, do którego wniesiono sprawę.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {countryTerms.map((item, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow bg-white dark:bg-slate-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Scale className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="font-bold text-lg">{item.country}</h3>
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-bold text-blue-600">{item.term}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.law}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Które Prawo Ma Zastosowanie?
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Zasadniczo stosuje się prawo kraju, w którym wniesiono pozew. Pasażer z Polski, który leci 
                z Warszawy do Paryża i dochodzi odszkodowania w polskim sądzie, będzie podlegał polskiemu 
                terminowi 3 lat. Gdyby pozwał w sądzie francuskim, zastosowanie miałby francuski termin 5 lat.
              </p>
            </div>
          </div>
        </section>

        {/* Praktyczne Scenariusze */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Praktyczne Scenariusze i Rozwiązania
            </h2>

            <div className="space-y-8">
              <Card className="p-8 border-l-4 border-amber-600">
                <h3 className="text-xl font-bold mb-4 text-amber-800 dark:text-amber-200">
                  Scenariusz 1: Do Terminu Zostało Kilka Miesięcy
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Twój lot był 2 lata i 8 miesięcy temu. Do przedawnienia zostały 4 miesiące.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Zalecane Działanie:</h4>
                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>1. <strong>Natychmiast skorzystaj z firmy odszkodowawczej</strong> - mają doświadczenie w szybkim działaniu</li>
                    <li>2. Profesjonaliści złożą wniosek i w razie potrzeby skierują sprawę do sądu</li>
                    <li>3. To Twoja ostatnia szansa - nie zwlekaj ani dnia</li>
                  </ol>
                  <div className="mt-4">
                    <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
                      <Button className="bg-green-600 hover:bg-green-700 w-full">
                        Rozpocznij Procedurę Pilnie
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>

              <Card className="p-8 border-l-4 border-blue-600">
                <h3 className="text-xl font-bold mb-4 text-blue-800 dark:text-blue-200">
                  Scenariusz 2: Termin Już Minął - Czy Coś Można Zrobić?
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Twój lot był ponad 3 lata temu i dopiero teraz dowiedziałeś się o prawie do odszkodowania.
                </p>
                <div className="bg-red-50 dark:bg-red-900/20 p-5 rounded-lg">
                  <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">❌ Niestety:</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">
                    Po upływie terminu przedawnienia linia lotnicza może skutecznie odmówić wypłaty odszkodowania, 
                    powołując się na przedawnienie. Sąd również odrzuci takie roszczenie.
                  </p>
                  <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">⚠️ Możliwe Wyjątki:</h4>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• Jeśli wcześniej złożyłeś formalne wezwanie do zapłaty - termin mógł się przerwać</li>
                    <li>• Jeśli linia lotnicza uznała roszczenie (pisemnie) - termin biegnie od nowa</li>
                    <li>• W niektórych przypadkach możliwe inne podstawy prawne (np. Konwencja Montrealska)</li>
                  </ul>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 italic">
                    Skonsultuj się z prawnikiem - w rzadkich przypadkach możliwe jest przywrócenie terminu
                  </p>
                </div>
              </Card>

              <Card className="p-8 border-l-4 border-green-600">
                <h3 className="text-xl font-bold mb-4 text-green-800 dark:text-green-200">
                  Scenariusz 3: Świeże Roszczenie (Do 1 Roku)
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Twój lot był kilka miesięcy temu. Masz dużo czasu na działanie.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Najlepsza Sytuacja:</h4>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• Masz wszystkie dokumenty świeże i dostępne</li>
                    <li>• Linie lotnicze chętniej wypłacają świeże roszczenia</li>
                    <li>• Proces będzie szybszy i prostszy</li>
                    <li>• Możesz spokojnie wybrać najlepszą opcję dochodzenia odszkodowania</li>
                  </ul>
                  <p className="text-sm text-green-800 dark:text-green-200 mt-4 font-semibold">
                    💡 Mimo wszystko nie zwlekaj - złóż wniosek w najbliższym czasie!
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Najczęściej Zadawane Pytania
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-white dark:bg-slate-800">
                  <AccordionTrigger className="text-left hover:no-underline py-4">
                    <span className="font-semibold">{item.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 dark:text-slate-300 pb-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-red-600 to-orange-600 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <Clock className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Nie Ryzykuj Utraty Odszkodowania
            </h2>
            <p className="text-lg mb-8 text-red-50">
              Czas biegnie nieubłaganie. Im dłużej czekasz, tym trudniej będzie odzyskać pieniądze. 
              Sprawdź swoją sprawę teraz - to trwa tylko 2 minuty.
            </p>
            <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
              <Button size="lg" className="bg-white text-red-600 hover:bg-red-50 shadow-xl text-lg px-8 py-6">
                <CheckCircle className="w-6 h-6 mr-2" />
                Złóż Wniosek Zanim Będzie Za Późno
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-white mb-4">RekompensataLot.pl</h3>
                <p className="text-sm text-slate-400">
                  Niezależny portal prawny o odszkodowaniach lotniczych i procedurach dochodzenia roszczeń.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Procedury Prawne</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/jak-dochodzic-odszkodowania" className="hover:text-white transition-colors">Jak Dochodzić Odszkodowania</Link></li>
                  <li><Link href="/anulowany-lot" className="hover:text-white transition-colors">Anulowany Lot</Link></li>
                  <li><Link href="/odszkodowanie-za-lot" className="hover:text-white transition-colors">Odszkodowanie za Lot</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Zasoby</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="hover:text-white transition-colors">ClaimWinger</a></li>
                  <li className="text-slate-500">Rozporządzenie 261/2004</li>
                  <li className="text-slate-500">Kodeks Cywilny</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
              <p>&copy; 2026 RekompensataLot.pl - Informacje prawne dla pasażerów lotniczych.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}