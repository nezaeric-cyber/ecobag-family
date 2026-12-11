// ------------------------------------------------------------------
//  HINDURA HANO / CHANGE YOUR SHOP HERE. This is the only file to edit.
// ------------------------------------------------------------------
window.SHOP = {
  // The name of your business.
  name: "Ecobag Family",

  // Your WhatsApp number with 250 and no spaces, for example "2507XXXXXXXX".
  // While it is empty, the website cannot send orders.
  whatsapp: "250791209808",

  // Where customers can find you, for example "Kigali, Kimironko". Empty = not shown.
  place: "Gikondo-Kicukiro, KK 563 St, Kigali",

  // Phone numbers and emails shown at the bottom of the page. Empty list = not shown.
  phones: ["250791209808", "250788672872"],
  emails: ["epahrwanda@gmail.com", "kanezachevalier@gmail.com"],

  // The manager. name: for example "Jean Uwimana". Empty = only the job is shown.
  manager: {
    name: "KANEZA Chevalier Jackson", photo: "photos/manager.jpg",
    rw: "Umuyobozi wa Ecobag Family",
    en: "Manager of Ecobag Family"
  },

  // Photos of your work. A photo with wide: true takes two places on computers.
  gallery: [
    { photo: "photos/work-collect.jpg", rw: "Udupaki tw’amata twakusanyijwe", en: "Collected milk cartons" },
    { photo: "photos/work-sew.jpg", rw: "Kudoda impande z’igikapu", en: "Sewing the edges of a bag" },
    { photo: "photos/work-finished.jpg", rw: "Ibikapu byarangiye", en: "Finished bags" },
    { photo: "photos/work-carton-bag.jpg", rw: "Igikapu kigaragaza inyuma y’udupaki", en: "A bag showing the printed side of the cartons" },
    { photo: "photos/work-showing.jpg", wide: true, rw: "Twerekana ibikapu byacu", en: "Showing our bags to visitors" }
  ],

  // price: a number in RWF, for example 3500. null = the website shows "Ask the price".
  // photo: for example "photos/bag.jpg" (put the picture in a folder named photos).
  //        Empty = the website shows a drawing.
  products: [
    {
      id: "bag", drawing: "bag", price: null, photo: "photos/bag-real.jpg",
      rw: { name: "Igikapu cyo guhahiramo",
            text: "Kiboshye mu dupaki tw’amata twakoreshejwe. Ushobora kukijyana ku isoko inshuro nyinshi." },
      en: { name: "Grocery bag",
            text: "Woven from used Tetra Pak milk cartons. Take it to the market again and again." }
    },
    {
      id: "silver", drawing: "bag", price: null, photo: "photos/bag-silver.jpg",
      rw: { name: "Igikapu cya feza gifite igitenge",
            text: "Gikozwe mu dupaki tw’amata, uruhande rwa feza ruri inyuma, impande zidozeho igitenge." },
      en: { name: "Silver bag with kitenge edges",
            text: "Made from milk cartons with the silver side out, its edges sewn with kitenge fabric." }
    },
    {
      id: "kitenge", drawing: "bag", price: null, photo: "photos/bag-kitenge.jpg",
      rw: { name: "Igikapu gifite aho bafata h’igitenge",
            text: "Impande za feza, inkombe n’aho bafata bidozwe mu gitenge cy’amabara menshi." },
      en: { name: "Bag with kitenge handles",
            text: "Silver sides, with edges and handles sewn from colourful kitenge fabric." }
    },
    {
      id: "basket", drawing: "basket", price: null, photo: "",
      rw: { name: "Agaseke gapfundikirwa",
            text: "Agaseke k’umuco nyarwanda gafite umupfundikizo, kaboshywe n’intoki." },
      en: { name: "Basket with lid",
            text: "The Rwandan agaseke, with its pointed lid, woven by hand." }
    },
    {
      id: "tray", drawing: "tray", price: null, photo: "",
      rw: { name: "Icyibo cyo gutaka",
            text: "Kimanike ku rukuta cyangwa ugishyire ku meza." },
      en: { name: "Decorative basket",
            text: "Hang it on a wall or set it on the table." }
    },
    {
      id: "other", drawing: "craft", price: null, photo: "",
      rw: { name: "Ubundi bukorikori",
            text: "Hari ikindi wifuza? Kitubwire mu butumwa bwa WhatsApp." },
      en: { name: "Another craft",
            text: "Looking for something else? Tell us in your WhatsApp message." }
    }
  ]
};
