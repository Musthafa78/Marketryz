/* Add locales by adding dictionaries with the same keys and passing the locale to t(). */
const en = { home: "Home", services: "Services", solutions: "Solutions", industries: "Industries", technologies: "Technologies", insights: "Insights", company: "Company", careers: "Careers", contact: "Contact", talk: "Talk to an Expert", explore: "Explore Our Services", search: "Search" };
export const dictionaries = { en };
export const t = (k: keyof typeof en, locale: keyof typeof dictionaries = "en") => dictionaries[locale][k];
