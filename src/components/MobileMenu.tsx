import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { href: "/anulowany-lot", label: "Anulowany Lot" },
    { href: "/lot-przesuniety", label: "Lot Przesunięty" },
    { href: "/odszkodowanie-za-lot", label: "Odszkodowanie" },
    { href: "/jak-wydac-odszkodowanie", label: "Jak Wydać Odszkodowanie" },
    { href: "/firmy-odszkodowawcze", label: "Firmy Odszkodowawcze" },
    { href: "/porownanie-firm-odszkodowawczych", label: "Porównanie Firm" }
  ];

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
        <div className="absolute top-16 left-0 right-0 bg-card border-b border-border shadow-lg z-50">
          <nav className="container py-4">
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}