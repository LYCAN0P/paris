const ITEMS = [
  "ROYAL AWADHI DUM BIRYANI",
  "SICHUAN WOK DELICACIES",
  "CHARRED TANDOORI KEBABS",
  "HAND-TOSSED NAPOLI PIZZAS",
  "ROHTAK FAMILY REUNIONS",
  "ARTISANAL COFFEES",
  "FRESH COASTAL CATCH",
  "CHEF SPECIAL PASTAS",
];

export const EditorialMarquee = () => (
  <div
    data-testid="editorial-marquee-container"
    className="marquee-wrap relative border-y gold-border bg-[#0e0c0a] py-6 overflow-hidden"
  >
    <div className="marquee-track">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
          {ITEMS.map((item, i) => (
            <span key={`${dup}-${i}`} className="flex items-center shrink-0">
              <span className="font-serif-display text-2xl sm:text-3xl italic text-[#A89F91] px-8">
                {item}
              </span>
              <span className="w-2 h-2 rotate-45 bg-[#E5A93C]/60 shrink-0" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
