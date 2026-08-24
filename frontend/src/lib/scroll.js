export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -72 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

export const RESTAURANT = {
  name: "The Paris",
  fullName: "The Paris Multicuisine Family Restaurant And Cafe",
  phone: "+91 99967 23666",
  phoneHref: "tel:+919996723666",
  whatsapp: "https://wa.me/919996723666",
  address: "441/1, Ground Floor, Dev Colony, Rohtak, Haryana 124001",
  directions:
    "https://www.google.com/maps/search/?api=1&query=The+Paris+Multicuisine+Family+Restaurant+Dev+Colony+Rohtak",
};
