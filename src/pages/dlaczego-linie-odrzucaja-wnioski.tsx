import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createFAQSchema, createOrganizationSchema } from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle, XCircle, FileText, Scale, Users, ArrowRight, Info } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DlaczegoLinieOdrzucajaWnioski() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const articleSchema = createArticleSchema({
    headline: "Linia lotnicza odrzuciła wniosek o odszkodowanie - co dalej?",
    description: "Dowiedz się, dlaczego linie lotnicze odrzucają wnioski o odszkodowanie i co możesz zrobić, gdy odmowa jest bezpodstawna. Praktyczny przewodnik prawny.",
    datePublished: "2026-01-18T00:00:00Z",
    dateModified: "2026-01-18T00:00:00Z",
    url: "https://rekompensatalot.pl/dlaczego-linie-odrzucaja-wnioski",
    author: {
      "@type": "Organization",
      name: "Zespół Prawny RekompensataLot.info",
      url: "https://rekompensatalot.pl"
    }
  });

  const faqSchema = createFAQSchema([
    {
      question: "Czy linia lotnicza może odrzucić mój wniosek o odszkodowanie?",
      answer: "Tak, linia lotnicza może odrzucić wniosek, ale musi podać konkretne uzasadnienie prawne. Najczęstsze powody to powoływanie się na nadzwyczajne okoliczności, twierdzenie o wcześniejszym powiadomieniu pasażera lub kwestionowanie faktów dotyczących zaistniałej sytuacji."
    },
    {
      question: "Co zrobić, gdy linia odrzuciła mój wniosek?",
      answer: "Po otrzymaniu odmowy należy dokładnie przeanalizować uzasadnienie, zebrać dodatkową dokumentację (bilety, boarding passes, potwierdzenia) i skonsultować sprawę ze specjalistami. W wielu przypadkach odmowa jest bezpodstawna i można skutecznie dochodzić swoich praw."
    },
    {
      question: "Ile czasu mam na reakcję po odrzuceniu wniosku?",
      answer: "Roszczenia o odszkodowanie z tytułu anulowania lub przesunięcia lotu przedawniają się zgodnie z prawem krajowym - w Polsce zazwyczaj po 3 latach od zdarzenia. Nawet po odmowie ze strony linii, nadal możesz dochodzić swoich praw w tym okresie."
    }
  ]);

  const organizationSchema = createOrganizationSchema();

  return (
    <>
      <SEO
        title="Linia odrzuciła wniosek o odszkodowanie - co dalej?"
        description="Dowiedz się, dlaczego linie lotnicze odrzucają wnioski o odszkodowanie i co możesz zrobić, gdy odmowa jest bezpodstawna. Praktyczny przewodnik prawny."
        url="https://rekompensatalot.pl/dlaczego-linie-odrzucaja-wnioski"
      />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={organizationSchema} />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-red-600 via-orange-600 to-amber-700 text-white overflow-hidden">
          {/* Parallax Background Elements */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
              willChange: "transform"
            }}
          >
            <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-orange-300 rounded-full blur-3xl"></div>
          </div>

          {/* Wave Divider */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-slate-50 dark:text-slate-950"/>
            </svg>
          </div>

          <div className="relative z-10 container mx-auto px-4 py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Badge variant="secondary" className="mb-6 text-sm px-4 py-2 bg-white/20 backdrop-blur-sm border-white/30">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Poradnik prawny
                </Badge>
              </motion.div>

              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              >
                Linia odrzuciła wniosek?
                <br />
                <span className="text-yellow-200">Sprawdź co dalej</span>
              </motion.h1>

              <motion.p 
                className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
              >
                Odmowa nie oznacza końca Twoich praw. Dowiedz się, kiedy linia nie ma racji i jak skutecznie dochodzić odszkodowania.
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link href="#przyczyny">
                    <Button 
                      size="lg" 
                      className="bg-white text-red-700 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all min-w-[200px] group"
                    >
                      Przeczytaj poradnik
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <article className="container mx-auto px-4 py-16 max-w-4xl">
          {/* Intro */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed">
              Otrzymałeś odmowę wypłaty odszkodowania od linii lotniczej? Nie jesteś sam. Statystyki pokazują, że linie lotnicze odrzucają nawet do <strong>70% pierwszych wniosków</strong> o rekompensatę, licząc na to, że pasażerowie zrezygnują z dalszego dochodzenia swoich praw.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              W tym artykule wyjaśnimy, dlaczego tak się dzieje, kiedy odmowa jest bezpodstawna i co możesz zrobić, aby skutecznie uzyskać należne Ci <Link href="/odszkodowanie-za-lot" className="text-red-600 hover:text-red-700 font-medium">odszkodowanie za lot</Link>.
            </p>
          </div>

          {/* Section: Najczęstsze powody odmowy */}
          <section id="przyczyny" className="mb-16 scroll-mt-20">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 flex items-center">
              <FileText className="w-8 h-8 mr-3 text-red-600" />
              Najczęstsze powody odrzucenia wniosku
            </h2>

            <div className="grid gap-6">
              <Card className="p-6 border-l-4 border-red-500 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-lg">
                    <XCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      1. Powoływanie się na nadzwyczajne okoliczności
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      To najczęstsza wymówka linii lotniczych. Twierdzą, że <Link href="/anulowany-lot" className="text-red-600 hover:text-red-700 font-medium">anulowanie lotu</Link> lub jego przesunięcie było spowodowane zdarzeniem poza ich kontrolą - jak złe warunki pogodowe, strajki służb lotniskowych czy problemy techniczne.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Problem:</strong> Linie często nadużywają tego argumentu, nie przedstawiając żadnych dowodów. Zwykła usterka techniczna lub opóźnienie poprzedniego rejsu NIE są nadzwyczajnymi okolicznościami.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-orange-500 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-lg">
                    <XCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      2. Twierdzenie o wcześniejszym powiadomieniu
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Linia może odmówić wypłaty twierdząc, że poinformowała Cię o <Link href="/zmiana-godziny-odlotu" className="text-red-600 hover:text-red-700 font-medium">zmianie godziny odlotu</Link> więcej niż 14 dni przed planowanym lotem.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Problem:</strong> Często linie nie mogą udowodnić, że faktycznie wysłały powiadomienie lub że trafiło ono do pasażera. E-mail w folderze spam czy SMS na nieaktualny numer to NIE jest skuteczne powiadomienie.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-amber-500 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-lg">
                    <XCircle className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      3. Kwestionowanie faktów
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Linia może twierdzić, że opóźnienie było krótsze niż 3 godziny, że zaoferowano Ci lot zastępczy, który odrzuciłeś, lub że nie stawiłeś się na odprawę.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Problem:</strong> Takie twierdzenia często są nieprawdziwe. Dlatego kluczowe jest zachowanie wszystkich dokumentów - kart pokładowych, potwierdzeń rezerwacji, zdjęć tablic informacyjnych na lotnisku.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-yellow-500 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-lg">
                    <XCircle className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      4. Ogólnikowe odpowiedzi bez uzasadnienia
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Niektóre linie wysyłają standardowe szablony z ogólnym stwierdzeniem: „Twój wniosek został rozpatrzony negatywnie" bez podania konkretnych powodów prawnych.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Problem:</strong> Taka odmowa jest bezprawna. Linia lotnicza jest zobowiązana do przedstawienia szczegółowego uzasadnienia prawnego swojej decyzji.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* Section: Kiedy odmowa jest bezpodstawna */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 flex items-center">
              <Scale className="w-8 h-8 mr-3 text-red-600" />
              Kiedy odmowa jest bezpodstawna?
            </h2>

            <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-red-900 dark:text-red-100 mb-4 flex items-center">
                <Info className="w-6 h-6 mr-2" />
                Powinieneś zakwestionować odmowę, gdy:
              </h3>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Linia nie przedstawiła żadnych konkretnych dowodów na nadzwyczajne okoliczności</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Nie otrzymałeś żadnego powiadomienia o zmianie lotu lub otrzymałeś je na mniej niż 14 dni przed odlotem</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Twój <Link href="/lot-przesuniety" className="text-red-600 hover:text-red-700 font-medium">lot przesunięty</Link> był spowodowany problemami technicznymi - to odpowiedzialność przewoźnika</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Opóźnienie wynikało z kolejnych opóźnień („efekt domina") - to problem zarządzania linii</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Otrzymałeś tylko ogólnikową odpowiedź bez szczegółowego uzasadnienia prawnego</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Linia twierdzi, że zaoferowała alternatywny przelot, którego nigdy nie otrzymałeś</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Masz dokumentację (boarding passes, zdjęcia, e-maile), która przeczy tłumaczeniom linii</span>
                </li>
              </ul>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-slate-700 dark:text-slate-300">
                Według badań przeprowadzonych przez europejskie organizacje konsumenckie, nawet <strong>60% odrzuconych wniosków</strong> ostatecznie kończy się wypłatą odszkodowania po interwencji prawnika lub specjalisty. To pokazuje skalę bezpodstawnych odmów ze strony linii lotniczych.
              </p>
            </div>
          </section>

          {/* Section: Co możesz zrobić */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8 flex items-center">
              <Users className="w-8 h-8 mr-3 text-red-600" />
              Co możesz zrobić po otrzymaniu odmowy?
            </h2>

            <div className="space-y-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Dokładnie przeanalizuj uzasadnienie
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300">
                      Przeczytaj uważnie odpowiedź linii. Czy podali konkretne powody? Czy przedstawili jakiekolwiek dowody? Czy odmowa odnosi się do przepisów Rozporządzenia (WE) 261/2004?
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Zbierz całą dokumentację
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Zgromadź wszystkie dowody: bilety lotnicze, karty pokładowe, potwierdzenia rezerwacji, e-maile od linii, zdjęcia tablic informacyjnych na lotnisku, rachunki za dodatkowe wydatki (hotel, taxi, posiłki).
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Wskazówka:</strong> Im więcej dokumentów, tym silniejsza Twoja pozycja negocjacyjna.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Wyślij ponowny, szczegółowy wniosek
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Napisz formalną odpowiedź na odmowę, punkt po punkcie odnosząc się do argumentów linii. Dołącz wszelkie dowody i powołaj się na konkretne przepisy prawa UE.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Przykład:</strong> „W odpowiedzi na Państwa pismo z dnia X informuję, że nie zgadzam się z odmową wypłaty odszkodowania. Zgodnie z art. 5 ust. 3 Rozporządzenia (WE) 261/2004..."
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow border-2 border-red-200 dark:border-red-800">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-red-600">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Skorzystaj z pomocy specjalistów
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-4">
                      Jeśli linia nadal odmawia lub nie odpowiada, warto skorzystać z pomocy firm specjalizujących się w dochodzeniu odszkodowań lotniczych. Profesjonaliści znają wszystkie kruczki prawne i mają doświadczenie w negocjacjach z liniami.
                    </p>
                    <a 
                      href="https://claimwinger.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button className="bg-red-600 hover:bg-red-700 text-white">
                        Sprawdź swoją sprawę za darmo
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </a>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-3">
                      <strong>Zaleta:</strong> Większość firm działa na zasadzie „no win, no fee" - płacisz tylko gdy udaje się wygrać sprawę.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">5</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Zgłoś sprawę do organu rozjemczego
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      W Polsce działa Urząd Lotnictwa Cywilnego (ULC), który rozpatruje skargi pasażerów. Możesz również skorzystać z platformy ODR (Online Dispute Resolution) Unii Europejskiej.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Ważne:</strong> Takie procedury są bezpłatne, ale mogą trwać kilka miesięcy.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg flex-shrink-0">
                    <span className="text-2xl font-bold text-blue-600">6</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                      Droga sądowa (ostateczność)
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 mb-3">
                      Jeśli wszystkie wcześniejsze kroki zawiodą, możesz wytoczyć powództwo sądowe. W sprawach do 20 000 zł możesz to zrobić przez elektroniczne postępowanie upominawcze (EPU), które jest szybkie i tanie.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      <strong>Statystyki:</strong> Pasażerowie wygrywają ponad 80% spraw sądowych przeciwko liniom lotniczym w sprawach o <Link href="/rekompensata-za-lot" className="text-red-600 hover:text-red-700 font-medium">rekompensaty za loty</Link>.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* Important Note */}
          <div className="bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500 p-6 mb-16 rounded-r-lg">
            <h3 className="text-xl font-bold text-amber-900 dark:text-amber-100 mb-3 flex items-center">
              <AlertCircle className="w-6 h-6 mr-2" />
              Pamiętaj o terminie przedawnienia
            </h3>
            <p className="text-slate-700 dark:text-slate-300">
              W Polsce roszczenia o <Link href="/zwrot-za-lot" className="text-red-600 hover:text-red-700 font-medium">zwrot za lot</Link> przedawniają się po <strong>3 latach</strong> od daty zaistnienia zdarzenia. Nie zwlekaj zbyt długo z podjęciem działań - im wcześniej zaczniesz, tym większa szansa na sukces.
            </p>
          </div>

          {/* FAQ Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8">
              Najczęściej zadawane pytania
            </h2>
            
            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                  Czy linia lotnicza może odrzucić mój wniosek o odszkodowanie?
                </h3>
                <p className="text-slate-700 dark:text-slate-300">
                  Tak, linia lotnicza może odrzucić wniosek, ale musi podać konkretne uzasadnienie prawne. Najczęstsze powody to powoływanie się na nadzwyczajne okoliczności, twierdzenie o wcześniejszym powiadomieniu pasażera lub kwestionowanie faktów dotyczących zaistniałej sytuacji.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                  Co zrobić, gdy linia odrzuciła mój wniosek?
                </h3>
                <p className="text-slate-700 dark:text-slate-300">
                  Po otrzymaniu odmowy należy dokładnie przeanalizować uzasadnienie, zebrać dodatkową dokumentację (bilety, boarding passes, potwierdzenia) i skonsultować sprawę ze specjalistami. W wielu przypadkach odmowa jest bezpodstawna i można skutecznie dochodzić swoich praw.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                  Ile czasu mam na reakcję po odrzuceniu wniosku?
                </h3>
                <p className="text-slate-700 dark:text-slate-300">
                  Roszczenia o odszkodowanie z tytułu anulowania lub przesunięcia lotu przedawniają się zgodnie z prawem krajowym - w Polsce zazwyczaj po 3 latach od zdarzenia. Nawet po odmowie ze strony linii, nadal możesz dochodzić swoich praw w tym okresie.
                </p>
              </Card>
            </div>
          </section>

          {/* Summary */}
          <section className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Podsumowanie
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700 dark:text-slate-300">
              <p>
                Odmowa wypłaty odszkodowania ze strony linii lotniczej to frustrujące doświadczenie, ale absolutnie nie oznacza końca Twoich praw. Statystyki są po Twojej stronie - większość odrzuconych wniosków kończy się wypłatą po odpowiedniej interwencji.
              </p>
              <p>
                Kluczem do sukcesu jest <strong>dokumentacja, upór i znajomość swoich praw</strong>. Nie daj się zniechęcić pierwszą odmową - linie lotnicze liczą właśnie na to, że pasażerowie zrezygnują. Pamiętaj, że masz 3 lata na dochodzenie swoich roszczeń, więc nie ma pośpiechu, ale i nie zwlekaj bez powodu.
              </p>
              <p>
                Jeśli czujesz, że sprawa Cię przerasta lub nie masz czasu na prowadzenie korespondencji z linią, skorzystaj z pomocy specjalistów. Działają oni na zasadzie „no win, no fee", więc nie ryzykujesz niczego, a zyskujesz profesjonalną reprezentację.
              </p>
            </div>
          </section>

          {/* Author */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8">
            <div className="flex items-center gap-4">
              <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full">
                <Users className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Artykuł przygotowany przez</p>
                <p className="font-bold text-lg text-slate-900 dark:text-slate-100">
                  Zespół Prawny RekompensataLot.info
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Specjaliści w prawie lotniczym i ochronie praw pasażerów
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Footer CTA */}
        <footer className="bg-gradient-to-br from-red-600 via-orange-600 to-amber-700 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Linia odrzuciła Twój wniosek?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Nie rezygnuj! Sprawdź bezpłatnie, czy masz prawo do odszkodowania.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/anulowanie-lotu">
                <Button size="lg" variant="secondary" className="min-w-[200px]">
                  Dowiedz się więcej
                </Button>
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}