import React from "react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Scale, FileText, Clock, CheckCircle, AlertCircle, Info } from "lucide-react";
import { JsonLd, createArticleSchema, createBreadcrumbSchema, createFAQSchema } from "@/components/JsonLd";
import Link from "next/link";

export default function JakDochodzicOdszkodowania() {
  const faqItems = [
    {
      question: "Jaki jest termin na złożenie reklamacji do linii lotniczej?",
      answer: "Nie ma bezpośredniego terminu w Rozporządzeniu 261/2004, ale zaleca się działanie w ciągu 2-3 lat zgodnie z krajowymi przepisami przedawnienia. W praktyce im szybciej złożysz wniosek, tym lepiej."
    },
    {
      question: "Czy muszę najpierw składać reklamację do linii lotniczej?",
      answer: "Tak, większość krajowych organów i sądów wymaga, abyś najpierw zwrócił się bezpośrednio do przewoźnika. To pierwszy krok w procesie dochodzenia rekompensaty."
    },
    {
      question: "Co zrobić jeśli linia lotnicza odmawia wypłaty odszkodowania?",
      answer: "Możesz złożyć skargę do krajowego organu ochrony praw pasażerów (w Polsce: ULC) lub skorzystać z pomocy profesjonalnej firmy odszkodowawczej, która przejmie sprawę."
    },
    {
      question: "Czy potrzebuję prawnika aby dochodzić rekompensaty?",
      answer: "Nie jest to konieczne dla roszczeń do 600 EUR. Możesz działać samodzielnie lub skorzystać z firm działających na zasadzie success fee, które nie pobierają opłat z góry."
    },
    {
      question: "Ile czasu zajmuje cały proces dochodzenia odszkodowania?",
      answer: "Przy współpracy linii lotniczej: 2-8 tygodni. Przy odmowie i konieczności interwencji ULC: 3-6 miesięcy. W przypadku postępowania sądowego: 6-18 miesięcy."
    },
    {
      question: "Czy mogę dochodzić odszkodowania za lot sprzed kilku lat?",
      answer: "Tak, w Polsce termin przedawnienia wynosi 3 lata od daty lotu. W innych krajach UE może być różny (od 1 roku do 6 lat)."
    }
  ];

  return (
    <>
      <SEO
        title="Jak Dochodzić Odszkodowania za Lot - Procedura Krok po Kroku | RekompensataLot.pl"
        description="Kompletny przewodnik prawny: jak skutecznie dochodzić rekompensaty za zakłócony lot, jakie dokumenty przygotować, jak składać reklamację i co robić w przypadku odmowy linii lotniczej."
        url="https://rekompensatalot.pl/jak-dochodzic-odszkodowania"
      />
      <JsonLd data={createArticleSchema({
        headline: "Jak Dochodzić Odszkodowania za Lot - Procedura Prawna Krok po Kroku",
        description: "Szczegółowy przewodnik po procedurze dochodzenia rekompensaty za zakłócony lot lotniczy zgodnie z Rozporządzeniem EU 261/2004",
        datePublished: "2026-01-23",
        dateModified: "2026-01-23",
        url: "https://rekompensatalot.pl/jak-dochodzic-odszkodowania"
      })} />
      <JsonLd data={createBreadcrumbSchema([
        { name: "Strona główna", url: "https://rekompensatalot.pl" },
        { name: "Jak Dochodzić Odszkodowania", url: "https://rekompensatalot.pl/jak-dochodzic-odszkodowania" }
      ])} />
      <JsonLd data={createFAQSchema(faqItems)} />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-purple-600/5" />
          <div className="max-w-4xl mx-auto relative">
            <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
              <Scale className="w-3 h-3 mr-1" />
              Przewodnik Prawny
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent leading-tight">
              Jak Dochodzić Odszkodowania za Lot
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Kompletny przewodnik po procedurze prawnej dochodzenia rekompensaty za zakłócony lot. 
              Dowiedz się, jak krok po kroku przejść przez proces reklamacji i skutecznie uzyskać pieniądze od linii lotniczej.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Sprawdź Swoją Sprawę
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Kluczowe Informacje */}
        <section className="py-12 px-4 bg-blue-50 dark:bg-slate-900/50">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 bg-white dark:bg-slate-800 border-l-4 border-blue-600">
                <Clock className="w-10 h-10 text-blue-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Termin Przedawnienia</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  W Polsce: 3 lata od daty lotu. W innych krajach UE: od 1 do 6 lat.
                </p>
              </Card>
              <Card className="p-6 bg-white dark:bg-slate-800 border-l-4 border-green-600">
                <FileText className="w-10 h-10 text-green-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Podstawa Prawna</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Rozporządzenie WE 261/2004 + Konwencja Montrealska + prawo krajowe.
                </p>
              </Card>
              <Card className="p-6 bg-white dark:bg-slate-800 border-l-4 border-purple-600">
                <Scale className="w-10 h-10 text-purple-600 mb-3" />
                <h3 className="font-bold text-lg mb-2">Kwota Rekompensaty</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  250-600 EUR w zależności od dystansu lotu i czasu zakłócenia.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Procedura Krok po Kroku */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Procedura Dochodzenia Odszkodowania
            </h2>

            <div className="space-y-8">
              {/* Krok 1 */}
              <Card className="p-8 border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">Zbierz Dokumentację</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      Pierwszym krokiem jest zebranie wszystkich dokumentów potwierdzających zakłócenie lotu 
                      i Twoje roszczenie. Kompletna dokumentacja znacząco zwiększa szanse na sukces.
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        Niezbędne Dokumenty:
                      </h4>
                      <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Karta pokładowa</strong> (boarding pass) - elektroniczna lub papierowa</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Potwierdzenie rezerwacji</strong> z numerem PNR i szczegółami lotu</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Dowód zakłócenia</strong> - zaświadczenie od linii lotniczej, SMS, e-mail</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Zdjęcia tablic informacyjnych</strong> na lotnisku z opóźnieniem/anulowaniem</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Korespondencja</strong> z linią lotniczą (e-maile, czaty, rozmowy)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Paragony</strong> za dodatkowe koszty (jeśli dotyczy - hotel, posiłki, transport)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Krok 2 */}
              <Card className="p-8 border-l-4 border-green-600 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">Złóż Reklamację do Linii Lotniczej</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      Zgodnie z przepisami UE, pierwszym krokiem formalnym jest złożenie pisemnej reklamacji 
                      bezpośrednio do przewoźnika lotniczego. To wymóg proceduralny przed dalszymi działaniami.
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg mb-4">
                      <h4 className="font-semibold mb-3">Jak Przygotować Reklamację:</h4>
                      <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Forma pisemna:</strong> e-mail lub formularz online (zachowaj potwierdzenie wysłania)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Dane pasażera:</strong> imię, nazwisko, adres e-mail, telefon</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Szczegóły lotu:</strong> numer lotu, data, trasa, numer rezerwacji (PNR)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Opis sytuacji:</strong> co się stało, o której godzinie, jak długo czekałeś</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Podstawa prawna:</strong> powołanie się na Rozporządzenie 261/2004</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Żądanie:</strong> konkretna kwota rekompensaty (250/400/600 EUR)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Dane bankowe:</strong> numer rachunku IBAN do przelewu</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-blue-600 min-w-[20px]">•</span>
                          <span><strong>Załączniki:</strong> kopie dokumentów w PDF</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded">
                      <p className="text-sm text-amber-800 dark:text-amber-200 flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span><strong>Ważne:</strong> Większość linii lotniczych ma specjalny formularz reklamacyjny na stronie internetowej. 
                        Użyj go zamiast zwykłego e-maila - będzie to szybsze i bardziej skuteczne.</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Krok 3 */}
              <Card className="p-8 border-l-4 border-purple-600 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">Czekaj na Odpowiedź (2-8 Tygodni)</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                      Linie lotnicze mają obowiązek rozpatrzyć reklamację, choć przepisy nie określają 
                      dokładnego terminu. W praktyce odpowiedź przychodzi w ciągu 2-8 tygodni.
                    </p>
                    <div className="space-y-4">
                      <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-lg border border-green-200 dark:border-green-800">
                        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Scenariusz A: Pozytywna Odpowiedź
                        </h4>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                          Linia lotnicza akceptuje reklamację i zobowiązuje się do wypłaty odszkodowania.
                        </p>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1 ml-4">
                          <li>• Otrzymasz potwierdzenie e-mailem</li>
                          <li>• Pieniądze wpłyną w ciągu 7-30 dni na podane konto</li>
                          <li>• Sprawa zakończona pomyślnie ✓</li>
                        </ul>
                      </div>

                      <div className="bg-red-50 dark:bg-red-900/20 p-5 rounded-lg border border-red-200 dark:border-red-800">
                        <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5" />
                          Scenariusz B: Odmowa lub Brak Odpowiedzi
                        </h4>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                          Linia lotnicza odmawia wypłaty lub nie odpowiada w rozsądnym terminie.
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          <strong>Przejdź do Kroku 4</strong> - dalsze działania prawne są konieczne.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Krok 4 */}
              <Card className="p-8 border-l-4 border-red-600 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">Dalsze Kroki Po Odmowie</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                      Jeśli linia lotnicza odmówiła wypłaty lub nie odpowiedziała, masz kilka opcji 
                      dochodzenia swoich praw. Wybierz najbardziej odpowiednią dla Twojej sytuacji.
                    </p>

                    <div className="space-y-6">
                      {/* Opcja 1 */}
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                        <h4 className="font-bold text-lg mb-3 text-blue-900 dark:text-blue-100">
                          Opcja 1: Firma Odszkodowawcza (Najszybsze i Najłatwiejsze)
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm">
                          Profesjonalne firmy przejmują całą sprawę i działają w Twoim imieniu. 
                          Pobierają prowizję tylko w przypadku sukcesu (success fee 20-35%).
                        </p>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Brak kosztów z góry - płacisz tylko po wygranej</span>
                          </p>
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Pełna obsługa prawna i proceduralna</span>
                          </p>
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Wysoka skuteczność (80-90% wygranych spraw)</span>
                          </p>
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Ty nie musisz nic robić - firma załatwia wszystko</span>
                          </p>
                        </div>
                        <div className="mt-4">
                          <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
                            <Button className="bg-blue-600 hover:bg-blue-700 w-full">
                              Rozpocznij Procedurę Odszkodowania
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Opcja 2 */}
                      <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-lg mb-3">
                          Opcja 2: Skarga do Urzędu Lotnictwa Cywilnego (ULC)
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm">
                          W Polsce możesz złożyć skargę do krajowego organu nadzoru - Urzędu Lotnictwa Cywilnego.
                          ULC może interweniować w sprawie, ale nie ma uprawnień do wymuszenia wypłaty.
                        </p>
                        <div className="space-y-2 text-sm mb-4">
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Bezpłatna procedura administracyjna</span>
                          </p>
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>ULC kontaktuje się z linią lotniczą i prosi o wyjaśnienia</span>
                          </p>
                          <p className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                            <AlertCircle className="w-4 h-4" />
                            <span>Długi czas oczekiwania (3-6 miesięcy)</span>
                          </p>
                          <p className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                            <AlertCircle className="w-4 h-4" />
                            <span>ULC nie może wymusić wypłaty - tylko rekomenduje</span>
                          </p>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <strong>Adres:</strong> Urząd Lotnictwa Cywilnego, ul. Marcina Flisa 2, 02-247 Warszawa<br />
                          <strong>E-mail:</strong> odprawy@ulc.gov.pl
                        </p>
                      </div>

                      {/* Opcja 3 */}
                      <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold text-lg mb-3">
                          Opcja 3: Postępowanie Sądowe (Ostateczność)
                        </h4>
                        <p className="text-slate-700 dark:text-slate-300 mb-4 text-sm">
                          Możesz pozwać linię lotniczą do sądu cywilnego. To najbardziej czasochłonna 
                          i skomplikowana opcja, ale daje wiążący wyrok egzekucyjny.
                        </p>
                        <div className="space-y-2 text-sm">
                          <p className="flex items-center gap-2 text-green-700 dark:text-green-300">
                            <CheckCircle className="w-4 h-4" />
                            <span>Wiążący wyrok sądowy z możliwością egzekucji komorniczej</span>
                          </p>
                          <p className="flex items-center gap-2 text-red-700 dark:text-red-300">
                            <AlertCircle className="w-4 h-4" />
                            <span>Opłaty sądowe (do 600 EUR: ok. 30 EUR, powyżej: 5% wartości)</span>
                          </p>
                          <p className="flex items-center gap-2 text-red-700 dark:text-red-300">
                            <AlertCircle className="w-4 h-4" />
                            <span>Długi czas trwania (6-18 miesięcy)</span>
                          </p>
                          <p className="flex items-center gap-2 text-red-700 dark:text-red-300">
                            <AlertCircle className="w-4 h-4" />
                            <span>Konieczność samodzielnego przygotowania pozwu lub prawnika</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Typowe Powody Odmowy */}
        <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Typowe Powody Odmowy i Jak Się Bronić
            </h2>
            <div className="space-y-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg mb-3 text-red-600">
                  Odmowa 1: "Nadzwyczajne Okoliczności"
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                  Linia lotnicza twierdzi, że zakłócenie było spowodowane przez nadzwyczajne okoliczności 
                  (pogoda, strajki, zagrożenie bezpieczeństwa) i nie musi płacić odszkodowania.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2 text-green-800 dark:text-green-200">Jak Się Bronić:</h4>
                  <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                    <li>• Zażądaj pisemnego dowodu nadzwyczajnych okoliczności</li>
                    <li>• Sprawdź, czy inne loty tego samego przewoźnika odleciały normalnie</li>
                    <li>• Linia lotnicza musi udowodnić, że podjęła "wszelkie rozsądne środki"</li>
                    <li>• Problemy techniczne NIE są nadzwyczajnymi okolicznościami</li>
                  </ul>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg mb-3 text-red-600">
                  Odmowa 2: "Zostałeś Powiadomiony 14 Dni Wcześniej"
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                  Przewoźnik twierdzi, że poinformował Cię o anulowaniu lotu wystarczająco wcześnie.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2 text-green-800 dark:text-green-200">Jak Się Bronić:</h4>
                  <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                    <li>• Sprawdź dokładną datę i godzinę powiadomienia (e-mail, SMS)</li>
                    <li>• Jeśli było to mniej niż 14 dni - przysługuje Ci odszkodowanie</li>
                    <li>• Powiadomienie musi być indywidualne, nie ogólne na stronie</li>
                    <li>• Zachowaj wszystkie e-maile i SMS-y jako dowód</li>
                  </ul>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-lg mb-3 text-red-600">
                  Odmowa 3: "Otrzymałeś Już Rekompensatę w Innej Formie"
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                  Linia twierdzi, że vouchery, posiłki lub hotel są wystarczającą rekompensatą.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-sm mb-2 text-green-800 dark:text-green-200">Jak Się Bronić:</h4>
                  <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                    <li>• Opieka (jedzenie, hotel) to OBOWIĄZEK, nie rekompensata</li>
                    <li>• Pieniężne odszkodowanie 250-600 EUR to osobne prawo</li>
                    <li>• Vouchery nie zastępują rekompensaty finansowej</li>
                    <li>• Masz prawo do obu: opieki + pieniędzy</li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4">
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

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Nie Czekaj - Sprawdź Swoją Sprawę Już Dziś
            </h2>
            <p className="text-lg mb-8 text-blue-50">
              Profesjonalna obsługa, brak kosztów z góry, płacisz tylko po wygranej. 
              Sprawdź w 2 minuty, ile możesz otrzymać.
            </p>
            <Link href="https://claimwinger.com/pl" target="_blank" rel="noopener">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl text-lg px-8 py-6">
                <CheckCircle className="w-6 h-6 mr-2" />
                Złóż Wniosek o Rekompensatę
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
                  Niezależny portal informacyjny o prawach pasażerów lotniczych i procedurach dochodzenia odszkodowań.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Przydatne Linki</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/anulowany-lot" className="hover:text-white transition-colors">Anulowany Lot</Link></li>
                  <li><Link href="/lot-przesuniety" className="hover:text-white transition-colors">Lot Przesunięty</Link></li>
                  <li><Link href="/odszkodowanie-za-lot" className="hover:text-white transition-colors">Odszkodowanie za Lot</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Informacje Prawne</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://claimwinger.com/pl" target="_blank" rel="noopener" className="hover:text-white transition-colors">ClaimWinger.com</a></li>
                  <li className="text-slate-500">Rozporządzenie WE 261/2004</li>
                  <li className="text-slate-500">Konwencja Montrealska</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
              <p>&copy; 2026 RekompensataLot.pl - Wszystkie prawa zastrzeżone.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}