import pt from "../data/pt.json";
import en from "../data/en.json";

export type Lang = "pt" | "en";
export type PageKey = "home" | "about" | "vingtsun" | "genealogy" | "family" | "centers" | "contact";

export type Center = {
  id: string;
  name: string;
  shortName: string;
  footer?: boolean;
  subtitle?: string;
  place: string;
  about: string[];
  button: "visit" | "online" | "contact";
  photo?: string;
  photoAlt?: string;
  address?: string | string[];
  mapQuery?: string;
  family?: { name: string; chinese: string };
  director?: string;
  directorLabel?: string;
  email?: string;
  phone?: string;
  link?: { label: string; url: string };
};

export type Master = {
  name: string;
  kungFuName: string;
  chinese: string;
  group: string;
  leads?: boolean;
  link?: { title: string; url: string };
};

export const content = { pt, en };
// Title of a center: short name plus location. The online unit has no location to add.
// Non-breaking spaces keep "Rio de Janeiro" on one line.
export const fullName = (c: Center) => (c.button === "online" ? c.name : `${c.name}, ${c.place.replace(/(?<!,) /g, "\u00a0")}`);
export const centersOf = (lang: Lang) => content[lang].centers as Center[];

export const mastersOf = (lang: Lang) => content[lang].family[0].masters.people as Master[];

export const paths: Record<Lang, Record<PageKey, string>> = {
  pt: {
    home: "/",
    about: "/sobre-mestre-julio-camacho/",
    vingtsun: "/ving-tsun/",
    genealogy: "/a-genealogia/",
    family: "/familia-moy-jo-lei-ou/",
    centers: "/os-centros/",
    contact: "/faca-contato/",
  },
  en: {
    home: "/en/",
    about: "/en/about-julio-camacho/",
    vingtsun: "/en/the-ving-tsun/",
    genealogy: "/en/genealogy/",
    family: "/en/moy-jo-lei-ou-family/",
    centers: "/en/centers/",
    contact: "/en/contact/",
  },
};

// General number, for when there is no center or the center has no phone.
export const whatsapp = "351937643301";
// The phone of a center is also its WhatsApp, in the button and in the form.
export const centerWhatsapp = (c: Center) => c.phone?.replace(/\D/g, "") || whatsapp;
// Line of a center in the footer: "Méier, Rio de Janeiro", "Porto, Norte, Portugal".
export const footerPlace = (c: Center) => `${c.shortName}, ${c.place.replace(/, (Brasil|Brazil)$/, "")}`;
export const social = {
  Instagram: "https://www.instagram.com/institutojuliocamacho",
  Facebook: "https://www.facebook.com/institutojuliocamacho",
};

export const ui = {
  pt: {
    locale: "pt-BR",
    role: "Mestre Sênior de Ving Tsun",
    nav: { about: "Julio Camacho", vingtsun: "Ving Tsun", genealogy: "Genealogia", family: "Família", centers: "Centros", contact: "Contato" },
    menu: "Menu",
    skip: "Ir para o conteúdo",
    switchTo: "English",
    kungFuName: "Moy Jo Lei Ou",
    kungFuMeaning: "“Aquele que honra os ancestrais.” Uma das interpretações do Nome Kung Fu de Julio Camacho.",
    visit: "Agende uma visita",
    online: "Agende uma consulta online",
    getInTouch: "Entre em contato",
    readBio: "Conheça a trajetória",
    lineage: "A genealogia da Linhagem Moy Yat",
    lineageAll: "Ver a genealogia completa",
    leads: (name: string, already = false) => `${already ? "Liderada" : "A ser liderada"} pelo Mestre ${name}`,
    generation: (n: number) => `${n}ª geração`,
    join: "Faça parte da Família Moy Jo Lei Ou",
    joinText: "Torne-se um artista marcial hoje.",
    contactTitle: "Venha conhecer o Ving Tsun Kung Fu!",
    contactIntro: "Escolha uma unidade e escreva sua mensagem. Ela abre pronta no WhatsApp, e você confere antes de enviar.",
    fName: "Seu nome",
    fUnit: "Unidade de interesse",
    fMsg: "Sua mensagem",
    fSend: "Abrir no WhatsApp",
    hello: (n: string, u: string) => `Olá! Meu nome é ${n}. Tenho interesse em: ${u}.`,
    helloUnit: (u: string) => `Olá! Gostaria de agendar uma visita. Unidade: ${u}.`,
    helloOnline: (u: string) => `Olá! Gostaria de agendar uma consulta online. Unidade: ${u}.`,
    helloInfo: (u: string) => `Olá! Gostaria de mais informações. Unidade: ${u}.`,
    direct: "Contato direto",
    address: "Endereço",
    family: "Família",
    phone: "Telefone",
    email: "Email",
    map: "Ver no mapa",
    footerCenters: "Centros de Transmissão",
    centersIndex: "Centros nesta página",
    centersTitle: "Centros de Transmissão da Família Moy Jo Lei Ou",
    vtTitle: "A arte marcial para a luta do dia a dia",
    notFound: "Página não encontrada",
    notFoundText: "O endereço pode ter mudado com o novo site.",
    backHome: "Voltar ao início",
    rights: "Todos os direitos reservados.",
    descriptions: {
      home: "Julio Camacho, Moy Jo Lei Ou, Mestre Sênior de Ving Tsun da 11ª geração e líder do Clã Moy Jo Lei Ou.",
      about: "A trajetória de Julio Camacho no Ving Tsun, da infância no Rio de Janeiro à titulação como Mestre Sênior.",
      vingtsun: "O Sistema Ving Tsun e os programas Fundamental, Experiencial e Tradicional do Clã Moy Jo Lei Ou.",
      genealogy: "As onze gerações da Linhagem Moy Yat, de Yim Ving Tsun a Julio Camacho.",
      family: "A história da Família Moy Jo Lei Ou, fundada em 15 de março de 2003.",
      centers: "Centros de transmissão do Ving Tsun no Rio de Janeiro, no Porto, em Sarasota e online.",
      contact: "Fale com a Família Moy Jo Lei Ou e agende uma visita.",
    },
    captions: {
      portrait: "Retrato de Julio Camacho",
      childhood: "Julio Camacho na infância",
      ny: "Julio Camacho praticando na antiga sede em Nova York",
      dayton: "1998, no Museu do Ving Tsun, em Dayton",
      im: "Ip Man e Moy Yat",
      mi: "Moy Yat e Leo Imamura",
      ic: "Leo Imamura e Julio Camacho",
      ceremony: "Cerimônia de 15 de março de 2003",
      china: "Julio Camacho em viagem à China",
      fifty: "Comemoração dos 50 anos de Julio Camacho",
      fiftyFive: "Comemoração dos 55 anos de Julio Camacho",
      fiftyFiveCake: "Julio Camacho, Leo Imamura e convidados aplaudem diante do bolo na comemoração dos 55 anos de Julio Camacho",
      fiftyFiveGroup: "Clã Moy Jo Lei Ou e convidados na comemoração dos 55 anos de Julio Camacho",
      group: "Membros da Família Moy Jo Lei Ou reunidos",
      practice: "Prática de Ving Tsun",
      ipman: "Ip Man no boneco de madeira",
      moyyat: "Patriarca Moy Yat",
      smile: "Julio Camacho",
      seal: (n: string) => `Carimbo do nome de ${n}`,
      photo: (n: string) => `Retrato de ${n}`,
    },
  },
  en: {
    locale: "en",
    role: "Ving Tsun Senior Master",
    nav: { about: "Julio Camacho", vingtsun: "Ving Tsun", genealogy: "Genealogy", family: "Family", centers: "Centers", contact: "Contact" },
    menu: "Menu",
    skip: "Skip to content",
    switchTo: "Português",
    kungFuName: "Moy Jo Lei Ou",
    kungFuMeaning: "“The one that honors the ancestors.” One of the interpretations of Julio Camacho’s Kung Fu Name.",
    visit: "Schedule a visit",
    online: "Schedule an online consultation",
    getInTouch: "Get in touch",
    readBio: "Read his story",
    lineage: "The genealogy of the Moy Yat Lineage",
    lineageAll: "See the full genealogy",
    leads: (name: string, already = false) => `${already ? "Led" : "To be led"} by Master ${name}`,
    generation: (n: number) => `${n}${["th", "st", "nd", "rd"][n] ?? "th"} generation`,
    join: "Be a part of the Moy Jo Lei Ou Family",
    joinText: "Become a martial artist today.",
    contactTitle: "Come meet Ving Tsun Kung Fu!",
    contactIntro: "Choose a unit and write your message. It opens ready in WhatsApp, and you check it before sending.",
    fName: "Your name",
    fUnit: "Unit of interest",
    fMsg: "Your message",
    fSend: "Open in WhatsApp",
    hello: (n: string, u: string) => `Hello! My name is ${n}. I am interested in: ${u}.`,
    helloUnit: (u: string) => `Hello! I would like to schedule a visit. Unit: ${u}.`,
    helloOnline: (u: string) => `Hello! I would like to schedule an online consultation. Unit: ${u}.`,
    helloInfo: (u: string) => `Hello! I would like more information. Unit: ${u}.`,
    direct: "Direct contact",
    address: "Address",
    family: "Family",
    phone: "Phone",
    email: "Email",
    map: "View on map",
    footerCenters: "Transmission Centers",
    centersIndex: "Centers on this page",
    centersTitle: "Transmission Centers of the Moy Jo Lei Ou Family",
    vtTitle: "The martial art for the everyday fight",
    notFound: "Page not found",
    notFoundText: "The address may have changed with the new site.",
    backHome: "Back to home",
    rights: "All rights reserved.",
    descriptions: {
      home: "Julio Camacho, Moy Jo Lei Ou, 11th generation Ving Tsun Senior Master and leader of the Moy Jo Lei Ou Clan.",
      about: "Julio Camacho’s path in Ving Tsun, from his childhood in Rio de Janeiro to becoming a Senior Master.",
      vingtsun: "The Ving Tsun System and the Fundamental, Experiential and Traditional programs of the Moy Jo Lei Ou Clan.",
      genealogy: "The eleven generations of the Moy Yat Lineage, from Yim Ving Tsun to Julio Camacho.",
      family: "The history of the Moy Jo Lei Ou Family, founded on March 15, 2003.",
      centers: "Ving Tsun transmission centers in Rio de Janeiro, Porto, Sarasota and online.",
      contact: "Talk to the Moy Jo Lei Ou Family and schedule a visit.",
    },
    captions: {
      portrait: "Portrait of Julio Camacho",
      childhood: "Julio Camacho as a child",
      ny: "Julio Camacho practicing at the former New York headquarters",
      dayton: "1998, at the Ving Tsun Museum in Dayton",
      im: "Ip Man and Moy Yat",
      mi: "Moy Yat and Leo Imamura",
      ic: "Leo Imamura and Julio Camacho",
      ceremony: "Ceremony of March 15, 2003",
      china: "Julio Camacho on a trip to China",
      fifty: "Celebration of Julio Camacho’s 50th birthday",
      fiftyFive: "Celebration of Julio Camacho’s 55th birthday",
      fiftyFiveCake: "Julio Camacho, Leo Imamura and guests applaud in front of the cake at the celebration of Julio Camacho’s 55th birthday",
      fiftyFiveGroup: "Moy Jo Lei Ou Clan and guests at the celebration of Julio Camacho’s 55th birthday",
      group: "Members of the Moy Jo Lei Ou Family gathered",
      practice: "Ving Tsun practice",
      ipman: "Ip Man at the wooden dummy",
      moyyat: "Patriarch Moy Yat",
      smile: "Julio Camacho",
      seal: (n: string) => `Stamp of the name ${n}`,
      photo: (n: string) => `Portrait of ${n}`,
    },
  },
};

const photoFiles = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.jpg", { eager: true });
const sealFiles = import.meta.glob<{ default: ImageMetadata }>("../assets/seals/*.webp", { eager: true });

export function photo(name: string): ImageMetadata {
  const file = photoFiles[`../assets/photos/${name}.jpg`];
  if (!file) throw new Error(`Missing photo: ${name}`);
  return file.default;
}
export const seal = (n: number) => sealFiles[`../assets/seals/${n}.webp`]?.default;
export const generationPhotos: Record<number, string> = { 8: "ip-man", 9: "moy-yat", 10: "leo-imamura", 11: "portrait-formal" };
export const waLink = (text: string, number: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const telLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
