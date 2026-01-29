import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const menuStructure = {
    anulowanie: {
      title: "Anulowanie",
      items: [
        { href: "/anulowany-lot", label: "Anulowany Lot" },
        { href: "/anulowanie-lotu", label: "Anulowanie Lotu" },
        { href: "/lot-anulowany", label: "Lot Anulowany" }
      ]
    },
    przesuniecie: {
      title: "Przesunięcie",
      items: [
        { href: "/lot-przesuniety", label: "Lot Przesunięty" },
        { href: "/zmiana-godziny-odlotu", label: "Zmiana Godziny Odlotu" },
        { href: "/lot-przelozony", label: "Lot Przełożony" }
      ]
    },
    odszkodowania: {
      title: "Odszkodowania",
      items: [
        { href: "/odszkodowanie-za-lot", label: "Odszkodowanie za Lot" },
        { href: "/rekompensata-za-lot", label: "Rekompensata za Lot" },
        { href: "/zwrot-za-lot", label: "Zwrot za Lot" },
        { href: "/paraliz-lotniska-amsterdam", label: "Paraliż Amsterdam" },
        { href: "/dlaczego-linie-odrzucaja-wnioski", label: "Dlaczego Linie Odrzucają" },
        { href: "/jak-wydac-odszkodowanie", label: "Jak Wydać Odszkodowanie" },
        { href: "/jak-dochodzic-odszkodowania", label: "Jak Dochodzić Odszkodowania" },
        { href: "/terminy-przedawnienia-roszczen", label: "Terminy przedawnienia" },
        { href: "/bledy-w-reklamacji-lotu", label: "Błędy w Reklamacji" },
        { href: "/samodzielnie-czy-z-prawnikiem", label: "Samodzielnie czy z prawnikiem" },
        { href: "/lot-z-przesiadka-efekt-domina", label: "Lot z przesiadką" }
      ]
    },
    firmy: {
      title: "Firmy",
      items: [
        { href: "/firmy-odszkodowawcze", label: "Firmy Odszkodowawcze" },
        { href: "/porownanie-firm-odszkodowawczych", label: "Porównanie Firm" }
      ]
    }
  };

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-card border-b border-border shadow-lg z-50 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="container py-4">
            <ul className="space-y-2">
              {Object.entries(menuStructure).map(([key, section]) => (
                <li key={key} className="border-b border-border/50 pb-2">
                  <button
                    onClick={() => toggleSection(key)}
                    className="flex items-center justify-between w-full py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {section.title}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        expandedSections.includes(key) ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  
                  {expandedSections.includes(key) && (
                    <ul className="mt-2 space-y-2 pl-4">
                      {section.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}