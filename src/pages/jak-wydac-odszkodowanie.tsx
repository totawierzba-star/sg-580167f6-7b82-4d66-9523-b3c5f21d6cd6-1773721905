import React from "react";
import { SEO } from "@/components/SEO";
import { JsonLd, createArticleSchema, createOrganizationSchema, createFAQSchema } from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Plane, 
  Users, 
  Palmtree, 
  Camera, 
  Utensils, 
  ShoppingBag, 
  GraduationCap,
  Heart,
  Bike,
  Home,
  Sparkles,
  TrendingUp,
  Gift,
  Music,
  Dumbbell,
  Book
} from "lucide-react";

export default function JakWydacOdszkodowanie() {
  const articleSchema = createArticleSchema({
    headline: "Jak wydać odszkodowanie za lot? Inspirujące pomysły na rekompensatę",
    description: "Otrzymałeś zwrot za anulowany lub przesunięty lot? Poznaj najciekawsze pomysły na wykorzystanie rekompensaty od linii lotniczej - od spontanicznych podróży po inwestycje w hobby.",
    image: "https://rekompensatalot.pl/og-image.png",
    datePublished: "2026-01-18",
    dateModified: "2026-01-18",
    url: "https://rekompensatalot.pl/jak-wydac-odszkodowanie",
    author: {
      "@type": "Organization",
      name: "Zespół Redakcyjny RekompensataLot.info",
      url: "https://rekompensatalot.pl"
    }
  });

  const faqSchema = createFAQSchema([
    {
      question: "Ile wynosi przeciętna rekompensata za lot?",
      answer: "Wysokość odszkodowania zależy od dystansu lotu: 250 EUR dla lotów do 1500 km, 400 EUR dla lotów 1500-3500 km w UE lub do 3500 km poza UE, oraz 600 EUR dla lotów powyżej 3500 km poza UE."
    },
    {
      question: "Czy mogę otrzymać odszkodowanie za całą grupę?",
      answer: "Tak! Każdy pasażer ma prawo do indywidualnego odszkodowania. Grupa 4 osób na długim locie może otrzymać łącznie nawet 2400 EUR rekompensaty."
    },
    {
      question: "Na co najczęściej ludzie wydają odszkodowanie lotnicze?",
      answer: "Najpopularniejsze to spontaniczne wyjazdy weekendowe, upgrade sprzętu podróżnego, kursy i szkolenia, oraz odkładanie na większe wakacje. Wielu pasażerów traktuje rekompensatę jako 'nieoczekiwany bonus' na spełnienie małych marzeń."
    }
  ]);

  const organizationSchema = createOrganizationSchema();

  const exampleCases = [
    {
      icon: Users,
      color: "from-blue-500 to-cyan-500",
      iconColor: "text-blue-500",
      group: "Grupa 6 przyjaciół",
      route: "Warszawa → Nowy Jork",
      amount: "3600 EUR",
      idea: "Wynajęli domek w Tatrach na zimowy weekend ze spa i sauną. Zostało nawet na wspólną kolację w górskiej restauracji.",
      distance: "(600 EUR × 6 osób)"
    },
    {
      icon: Heart,
      color: "from-rose-500 to-pink-500",
      iconColor: "text-rose-500",
      group: "Rodzina 4 osobowa",
      route: "Kraków → Londyn",
      amount: "1000 EUR",
      idea: "Zorganizowali spontaniczną wycieczkę do Pragi na długi weekend. Odwiedzili zamki, degustowali czeską kuchnię i zostały pieniądze na pamiątki.",
      distance: "(250 EUR × 4 osoby)"
    },
    {
      icon: Palmtree,
      color: "from-amber-500 to-orange-500",
      iconColor: "text-amber-500",
      group: "Para podróżników",
      route: "Gdańsk → Barcelona",
      amount: "800 EUR",
      idea: "Upgrade na biznes class w następnym locie + nocleg w 5-gwiazdkowym hotelu zamiast hostelu. Zamienili dyskomfort w luksus.",
      distance: "(400 EUR × 2 osoby)"
    },
    {
      icon: Gift,
      color: "from-purple-500 to-violet-500",
      iconColor: "text-purple-500",
      group: "Solo traveler",
      route: "Wrocław → Tokio",
      amount: "600 EUR",
      idea: "Kupił profesjonalny aparat fotograficzny, o którym marzył od lat. Teraz dokumentuje wszystkie podróże w lepszej jakości.",
      distance: "(1 osoba)"
    }
  ];

  const inspirationCategories = [
    {
      icon: Plane,
      title: "Spontaniczne Podróże",
      color: "bg-gradient-to-br from-sky-500 to-blue-600",
      ideas: [
        "Weekend w europejskiej stolicy za 300-500 EUR",
        "Loty last-minute do ciepłych krajów",
        "Upgrade na lepszą klasę w kolejnym locie",
        "Dodatkowa wycieczka w trakcie wakacji",
        "Spontaniczny wyjazd poza sezon"
      ]
    },
    {
      icon: ShoppingBag,
      title: "Upgrade Podróżnego",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
      ideas: [
        "Nowa walizka kabinowa premium (200-400 EUR)",
        "Profesjonalny plecak fotograficzny",
        "Noise-cancelling słuchawki do samolotu",
        "Czytnik e-booków na długie loty",
        "Travel gadżety ułatwiające podróżowanie"
      ]
    },
    {
      icon: Camera,
      title: "Pasje i Hobby",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
      ideas: [
        "Profesjonalny sprzęt fotograficzny",
        "Kurs języka obcego online",
        "Karnety na siłownię lub zajęcia fitness",
        "Instrumenty muzyczne i akcesoria",
        "Sprzęt sportowy na aktywny wypoczynek"
      ]
    },
    {
      icon: Utensils,
      title: "Kulinarne Przeżycia",
      color: "bg-gradient-to-br from-amber-500 to-orange-600",
      ideas: [
        "Kolacja w restauracji z gwiazdką Michelin",
        "Degustacja win w winnicy",
        "Kurs gotowania egzotycznej kuchni",
        "Food tour po lokalnych smakach",
        "Zestaw premium kaw lub herbat ze świata"
      ]
    },
    {
      icon: GraduationCap,
      title: "Rozwój Osobisty",
      color: "bg-gradient-to-br from-emerald-500 to-teal-600",
      ideas: [
        "Kursy online na platformach edukacyjnych",
        "Warsztaty i szkolenia branżowe",
        "Certyfikaty zawodowe",
        "Książki i audiobooki",
        "Coaching lub mentoring"
      ]
    },
    {
      icon: Home,
      title: "Dom i Komfort",
      color: "bg-gradient-to-br from-cyan-500 to-blue-600",
      ideas: [
        "Upgrade mebli lub dekoracji",
        "Smart home gadżety",
        "Wysokiej jakości pościel i ręczniki",
        "Rośliny i akcesoria ogrodowe",
        "Sprzęt do home office"
      ]
    }
  ];

  const smartTips = [
    {
      icon: TrendingUp,
      title: "Inwestuj w doświadczenia",
      description: "Wspomnienia z podróży zostaną na zawsze, podczas gdy rzeczy się zużywają."
    },
    {
      icon: Sparkles,
      title: "Zrób coś wyjątkowego",
      description: "To nieoczekiwane pieniądze - pozwól sobie na coś, czego normalnie byś nie kupił."
    },
    {
      icon: Users,
      title: "Podziel się z bliskimi",
      description: "Wspólne przeżycia z rodziną lub przyjaciółmi mają podwójną wartość."
    },
    {
      icon: Book,
      title: "Zainwestuj w rozwój",
      description: "Kursy, książki i szkolenia to inwestycja, która procentuje przez lata."
    }
  ];

  return (
    <>
      <SEO 
        title="Jak wydać odszkodowanie za lot? Inspirujące pomysły | RekompensataLot.pl"
        description="Otrzymałeś zwrot za anulowany lub przesunięty lot? Poznaj najciekawsze pomysły na wykorzystanie rekompensaty od linii lotniczej - od spontanicznych podróży po inwestycje w hobby."
        image="https://rekompensatalot.pl/og-image.png"
        url="https://rekompensatalot.pl/jak-wydac-odszkodowanie"
      />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={organizationSchema} />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-20 lg:py-32"
        >
          {/* Animated Background Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30 px-4 py-2 text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  Inspiracje i Pomysły
                </Badge>
              </motion.div>

              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                Jak Wydać Odszkodowanie za Lot?
              </motion.h1>

              <motion.div
                className="inline-flex items-center gap-3 mb-6 text-2xl md:text-3xl font-bold bg-white/10 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.4,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <Gift className="w-8 h-8" />
                <span>250-600 EUR na realizację marzeń</span>
              </motion.div>

              <motion.p 
                className="text-lg md:text-xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                Otrzymałeś rekompensatę za <Link href="/anulowany-lot" className="underline hover:text-white font-semibold">anulowany</Link> lub <Link href="/lot-przesuniety" className="underline hover:text-white font-semibold">przesunięty lot</Link>? 
                To nieoczekiwany bonus! Zobacz najciekawsze pomysły na wykorzystanie pieniędzy od linii lotniczej.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
              >
                <Link href="#pomysly">
                  <Button 
                    size="lg" 
                    className="bg-white text-indigo-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 px-8 py-6 text-lg font-semibold"
                  >
                    Zobacz Inspiracje
                    <Sparkles className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/odszkodowanie-za-lot">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-600 shadow-xl transition-all duration-300 hover:scale-105 px-8 py-6 text-lg font-semibold"
                  >
                    Sprawdź Swoje Prawa
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Wave Divider */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg className="w-full h-16 md:h-24 fill-slate-50 dark:fill-gray-900" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
            </svg>
          </div>
        </motion.section>

        {/* Real Examples Section */}
        <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <Badge className="mb-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 px-4 py-2">
                  Prawdziwe Historie
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                  Jak Inni Wykorzystali Swoją Rekompensatę
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Inspirujące przykłady pasażerów, którzy zamienili nieprzyjemność w coś pozytywnego
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8">
                {exampleCases.map((example, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${example.color} shadow-lg`}>
                        <example.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {example.group}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {example.route}
                        </p>
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-md">
                          <span className="text-lg">{example.amount}</span>
                          <span className="text-xs opacity-90">{example.distance}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-800/50 rounded-xl p-4 border-l-4 border-indigo-500">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400">Co zrobili:</span> {example.idea}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white text-center shadow-xl"
              >
                <p className="text-lg md:text-xl font-semibold mb-2">
                  💡 Pamiętaj: Każdy pasażer ma prawo do indywidualnej rekompensaty
                </p>
                <p className="text-white/90">
                  Grupa 4 osób na długim locie = nawet <span className="font-bold text-2xl">2400 EUR</span> łącznie!
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Inspiration Categories */}
        <section id="pomysly" className="py-16 lg:py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <Badge className="mb-4 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 px-4 py-2">
                  Kategorie Inspiracji
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                  Pomysły na Każdy Gust
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Od podróży po rozwój osobisty - znajdź sposób na wykorzystanie swojego zwrotu
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inspirationCategories.map((category, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className={`${category.color} p-6 text-white`}>
                      <category.icon className="w-10 h-10 mb-3" />
                      <h3 className="text-xl font-bold">{category.title}</h3>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        {category.ideas.map((idea, ideaIndex) => (
                          <li key={ideaIndex} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                            <span className="text-indigo-500 mt-1 flex-shrink-0">✓</span>
                            <span>{idea}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Smart Tips */}
        <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <Badge className="mb-4 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 px-4 py-2">
                  Mądre Rady
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                  Jak Najlepiej Wykorzystać Rekompensatę
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8">
                {smartTips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-4 p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                        <tip.icon className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {tip.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {tip.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-indigo-950">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <Badge className="mb-4 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 px-4 py-2">
                  FAQ
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                  Najczęściej Zadawane Pytania
                </h2>
              </motion.div>

              <div className="space-y-6">
                {[
                  {
                    q: "Ile wynosi przeciętna rekompensata za lot?",
                    a: "Wysokość odszkodowania zależy od dystansu lotu: 250 EUR dla lotów do 1500 km, 400 EUR dla lotów 1500-3500 km w UE lub do 3500 km poza UE, oraz 600 EUR dla lotów powyżej 3500 km poza UE."
                  },
                  {
                    q: "Czy mogę otrzymać odszkodowanie za całą grupę?",
                    a: "Tak! Każdy pasażer ma prawo do indywidualnego odszkodowania. Grupa 4 osób na długim locie może otrzymać łącznie nawet 2400 EUR rekompensaty."
                  },
                  {
                    q: "Na co najczęściej ludzie wydają odszkodowanie lotnicze?",
                    a: "Najpopularniejsze to spontaniczne wyjazdy weekendowe, upgrade sprzętu podróżnego, kursy i szkolenia, oraz odkładanie na większe wakacje. Wielu pasażerów traktuje rekompensatę jako 'nieoczekiwany bonus' na spełnienie małych marzeń."
                  }
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-start gap-3">
                      <span className="text-indigo-500 flex-shrink-0">Q:</span>
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 pl-7">
                      {faq.a}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Sparkles className="w-16 h-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Jeszcze Nie Otrzymałeś Swojej Rekompensaty?
                </h2>
                <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                  Sprawdź czy przysługuje Ci <Link href="/odszkodowanie-za-lot" className="underline font-semibold hover:text-white">odszkodowanie za lot</Link> i rozpocznij realizację swoich planów
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/rekompensata-za-lot">
                    <Button 
                      size="lg" 
                      className="bg-white text-indigo-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 px-8 py-6 text-lg font-semibold"
                    >
                      Sprawdź Swoje Prawa
                      <TrendingUp className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/zwrot-za-lot">
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-600 shadow-xl transition-all duration-300 hover:scale-105 px-8 py-6 text-lg font-semibold"
                    >
                      Dowiedz Się Więcej
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Author & Footer */}
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Zespół Redakcyjny RekompensataLot.info
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Pasjonaci podróży i praw pasażerskich
                  </p>
                </div>
              </div>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                © 2026 RekompensataLot.pl - Niezależny portal informacyjny o prawach pasażerów lotniczych
              </p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}