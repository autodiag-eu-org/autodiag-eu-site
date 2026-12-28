"use client";

import { useState, useCallback, useMemo, Suspense } from "react";
import DTCSearch from "@/components/codes/DTCSearch";
import DTCFilters from "@/components/codes/DTCFilters";
import DTCCard from "@/components/codes/DTCCard";
import type { DTCCode } from "@/lib/dtc";
import { getLocalised, getLocalisedArray } from "@/lib/dtc";
import { UI, uiLang } from "@/lib/ui-text";

interface DTCEncyclopediaClientProps {
  initialCodes: DTCCode[];
  locale?: string;
}

function DTCEncyclopediaContent({ initialCodes, locale = "fr" }: DTCEncyclopediaClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("tous");
  const lang = uiLang(locale);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleFilter = useCallback((category: string) => {
    setActiveCategory(category);
  }, []);

  const filteredCodes = useMemo(() => {
    let codes = initialCodes;

    if (activeCategory !== "tous") {
      codes = codes.filter(
        (dtc) => dtc.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      // Recherche dans la langue du visiteur, sans tenir compte des accents
      const plain = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const q = plain(searchQuery.trim());
      codes = codes.filter((dtc) =>
        [dtc.code, getLocalised(dtc.name, locale), getLocalised(dtc.description, locale), ...getLocalisedArray(dtc.symptoms, locale)]
          .some((x) => plain(x).includes(q))
      );
    }

    return codes;
  }, [initialCodes, searchQuery, activeCategory, locale]);

  return (
    <>
      <div className="mb-6">
        {/* Seule la recherche lit l'adresse : la liste des codes reste dans la page préparée d'avance (liens lus par Google). */}
        <Suspense>
          <DTCSearch
            onSearch={handleSearch}
            resultCount={filteredCodes.length}
            totalCount={initialCodes.length}
          />
        </Suspense>
      </div>

      <div className="mb-8">
        <DTCFilters activeCategory={activeCategory} onFilter={handleFilter} />
      </div>

      {filteredCodes.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-secondary">
            {UI.noCode[lang]}
          </p>
          <p className="mt-2 text-sm text-secondary/70">
            {UI.noCodeHint[lang]}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCodes.map((dtc, index) => (
            <DTCCard key={dtc.code} dtc={dtc} index={index} locale={locale} />
          ))}
        </div>
      )}
    </>
  );
}

export default function DTCEncyclopediaClient({
  initialCodes,
  locale = "fr",
}: DTCEncyclopediaClientProps) {
  return (
    <Suspense>
      <DTCEncyclopediaContent initialCodes={initialCodes} locale={locale} />
    </Suspense>
  );
}
