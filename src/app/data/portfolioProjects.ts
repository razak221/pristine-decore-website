import imgMeghraj from "../../assets/meghraj-1.png";
import imgParagon from "../../assets/paragon-1.png";
import imgSafehouse from "../../assets/safehouse-1.png";
import imgSocialPanga from "../../assets/socialpanga-1.png";
import imgReltio from "../../assets/reltio-1.png";
import imgCleartax from "../../assets/cleartax-1.png";
import imgMeghraj2 from "../../assets/meghraj-2.png";
import imgMeghraj3 from "../../assets/meghraj-3.png";
import imgParagon2 from "../../assets/paragon-2.png";
import imgParagon3 from "../../assets/paragon-3.png";
import imgSafehouse2 from "../../assets/safehouse-2.png";
import imgPptMeghraj from "../../assets/ppt_images/image6.png";
import imgPptParagonKgRoad from "../../assets/ppt_images/image11.png";
import imgPptParagonKammanahalli from "../../assets/ppt_images/image15.png";
import imgPptSafeHouse from "../../assets/ppt_images/image22.png";
import imgPptSocialPanga from "../../assets/ppt_images/image30.png";
import imgPptReltio from "../../assets/ppt_images/image31.png";
import imgPptCleartax from "../../assets/ppt_images/image38.png";
import imgPptAtide from "../../assets/ppt_images/image39.png";
import img3 from "../../assets/ppt_images/image3.png";
import img4 from "../../assets/ppt_images/image4.png";
import img5 from "../../assets/ppt_images/image5.png";
import img7 from "../../assets/ppt_images/image7.png";
import img8 from "../../assets/ppt_images/image8.png";
import img9 from "../../assets/ppt_images/image9.png";
import img10 from "../../assets/ppt_images/image10.png";
import img12 from "../../assets/ppt_images/image12.png";
import img13 from "../../assets/ppt_images/image13.png";
import img14 from "../../assets/ppt_images/image14.png";
import img16 from "../../assets/ppt_images/image16.png";
import img17 from "../../assets/ppt_images/image17.png";
import img18 from "../../assets/ppt_images/image18.png";
import img19 from "../../assets/ppt_images/image19.png";
import img20 from "../../assets/ppt_images/image20.png";
import img21 from "../../assets/ppt_images/image21.png";
import img23 from "../../assets/ppt_images/image23.png";
import img24 from "../../assets/ppt_images/image24.png";
import img25 from "../../assets/ppt_images/image25.png";
import img26 from "../../assets/ppt_images/image26.png";
import img27 from "../../assets/ppt_images/image27.png";
import img28 from "../../assets/ppt_images/image28.png";
import img29 from "../../assets/ppt_images/image29.png";
import img32 from "../../assets/ppt_images/image32.png";
import img33 from "../../assets/ppt_images/image33.png";
import img34 from "../../assets/ppt_images/image34.png";
import img35 from "../../assets/ppt_images/image35.png";
import img36 from "../../assets/ppt_images/image36.png";
import img37 from "../../assets/ppt_images/image37.png";
import img40 from "../../assets/ppt_images/image40.png";
import img41 from "../../assets/ppt_images/image41.png";
import img42 from "../../assets/ppt_images/image42.png";
import img43 from "../../assets/ppt_images/image43.png";

export const PORTFOLIO_CATEGORIES = [
  { id: "retail", label: "Retail Design" },
  { id: "office", label: "Office Interiors" },
  { id: "fb", label: "F&B / Hospitality" },
  { id: "residential", label: "Residential Interiors" },
  { id: "commercial", label: "Commercial Execution" },
  { id: "3d", label: "3D Rendering" },
] as const;

export interface BasePortfolioProject {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export const BASE_PORTFOLIO_PROJECTS: BasePortfolioProject[] = [
  // ── Meghraj Jewellers ──────────────────────────────────────────────────────
  { id: 1,  title: "Meghraj Jewellers",                  category: "retail",      image: imgMeghraj,               description: "2000 sqft premium retail space execution completed in 90 days." },
  { id: 2,  title: "Meghraj Jewellers – Interior",       category: "retail",      image: imgMeghraj2,              description: "Warm-lit display islands and signature curved showcases for fine jewellery." },
  { id: 3,  title: "Meghraj Jewellers – Display",        category: "retail",      image: imgMeghraj3,              description: "Custom-crafted jewellery counters with premium lighting and brass accents." },
  { id: 4,  title: "Meghraj Jewellers Showcase",         category: "retail",      image: imgPptMeghraj,            description: "Luxury jewellery retail floor with warm lighting, curated display islands, and a signature staircase." },
  { id: 5,  title: "Meghraj – Entrance Feature",         category: "retail",      image: img3,                     description: "Grand entrance design with bespoke signage and marble flooring." },
  { id: 6,  title: "Meghraj – Staircase Detail",         category: "retail",      image: img4,                     description: "Feature staircase with brass railings and ambient lighting." },
  { id: 7,  title: "Meghraj – Ceiling Concept",          category: "3d",          image: img5,                     description: "3D ceiling plan for premium jewellery retail – layered cove lighting." },

  // ── Paragon ────────────────────────────────────────────────────────────────
  { id: 8,  title: "Paragon KG Road",                    category: "retail",      image: imgParagon,               description: "700 sqft signature retail store delivered in 30 days." },
  { id: 9,  title: "Paragon KG Road – Floor Display",    category: "retail",      image: imgParagon2,              description: "High-density footwear layout with brand-led wayfinding." },
  { id: 10, title: "Paragon KG Road – Shelving",         category: "retail",      image: imgParagon3,              description: "Open shelf display system with bold brand colour blocking." },
  { id: 11, title: "Paragon KG Road Experience Store",   category: "retail",      image: imgPptParagonKgRoad,      description: "High-density footwear retail layout designed around brand-led wayfinding." },
  { id: 12, title: "Paragon Kammanahalli",               category: "retail",      image: imgPptParagonKammanahalli,description: "Compact 600 sqft retail format balancing display density and the brand's red-and-white visual language." },
  { id: 13, title: "Paragon – Brand Layout",             category: "retail",      image: img7,                     description: "Zoned retail floor plan focused on circulation and brand storytelling." },
  { id: 14, title: "Paragon – Shelving System",          category: "retail",      image: img8,                     description: "Custom slotted shelving in brand identity colours." },

  // ── Safe House ─────────────────────────────────────────────────────────────
  { id: 15, title: "Safe House Gastro Pub",              category: "fb",          image: imgSafehouse,             description: "3000 sqft gastro pub with an industrial theme completed in 90 days." },
  { id: 16, title: "Safe House – Bar Counter",           category: "fb",          image: imgSafehouse2,            description: "Reclaimed-wood bar counter with Edison bulb pendant lighting." },
  { id: 17, title: "Safe House Industrial Lounge",       category: "fb",          image: imgPptSafeHouse,          description: "Atmospheric gastro pub corridor featuring recycled cycle-rim lighting and raw industrial finishes." },
  { id: 18, title: "Safe House – Seating Zone",          category: "fb",          image: img9,                     description: "Industrial-chic seating area with exposed brick and metal furniture." },
  { id: 19, title: "Safe House – Entrance Concept",      category: "3d",          image: img10,                    description: "3D entrance concept render for the Safe House gastro pub." },

  // ── Social Panga ───────────────────────────────────────────────────────────
  { id: 20, title: "Social Panga Office",                category: "office",      image: imgSocialPanga,           description: "2580 sqft vibrant office design delivered in 60 days." },
  { id: 21, title: "Social Panga Collaboration Studio",  category: "office",      image: imgPptSocialPanga,        description: "Creative office workspace with playful graphics, glass meeting rooms, and open-desk planning." },
  { id: 22, title: "Social Panga – Breakout Area",       category: "office",      image: img12,                    description: "Colourful breakout zone with lounge seating and brand murals." },
  { id: 23, title: "Social Panga – Reception",           category: "office",      image: img13,                    description: "Bold branded reception with accent wall and LED feature." },

  // ── Reltio ─────────────────────────────────────────────────────────────────
  { id: 24, title: "Reltio Office",                      category: "office",      image: imgReltio,                description: "1300 sqft modern corporate office interior completed in 30 days." },
  { id: 25, title: "Reltio Breakout Lounge",             category: "office",      image: imgPptReltio,             description: "Branded breakout zone with hospitality-style seating, acoustic detailing, and biophilic walls." },
  { id: 26, title: "Reltio – Meeting Pod",               category: "office",      image: img14,                    description: "Glass-walled meeting pod with acoustic panels and integrated AV." },
  { id: 27, title: "Reltio – Workstation Layout",        category: "office",      image: img16,                    description: "Open-plan workstation design with ergonomic zones and soft lighting." },

  // ── Cleartax ───────────────────────────────────────────────────────────────
  { id: 28, title: "Cleartax Office",                    category: "office",      image: imgCleartax,              description: "1000 sqft dynamic workspace design delivered in 30 days." },
  { id: 29, title: "Cleartax Experience Hub",            category: "office",      image: imgPptCleartax,           description: "Clean corporate reception anchored by greenery, slatted ceilings, and flexible team-use zones." },
  { id: 30, title: "Cleartax – Green Wall Feature",      category: "office",      image: img17,                    description: "Biophilic green wall installation as a focal point of the office." },
  { id: 31, title: "Cleartax – Lounge",                  category: "office",      image: img18,                    description: "Relaxed lounge zone with modular seating and warm pendant lighting." },

  // ── ATIDE & Hospitality ────────────────────────────────────────────────────
  { id: 32, title: "ATIDE Hospitality Concept",          category: "fb",          image: imgPptAtide,              description: "Premium hospitality environment with dramatic ceiling lighting and intimate seating clusters." },
  { id: 33, title: "ATIDE – Dining Area",                category: "fb",          image: img19,                    description: "Intimate dining setup with pattern flooring and curated table arrangements." },
  { id: 34, title: "ATIDE – Bar Concept",                category: "fb",          image: img20,                    description: "Statement bar with backlit shelving and stone-clad counter." },
  { id: 35, title: "ATIDE – Private Lounge",             category: "fb",          image: img21,                    description: "Exclusive private lounge with bespoke upholstery and moody lighting." },

  // ── 3D Renders ─────────────────────────────────────────────────────────────
  { id: 36, title: "Retail 3D Render – Elevation",       category: "3d",          image: img23,                    description: "Detailed elevation render for a multi-brand retail fitout." },
  { id: 37, title: "Office 3D – Workspace Plan",         category: "3d",          image: img24,                    description: "Bird's-eye 3D render of an open-plan corporate workspace." },
  { id: 38, title: "F&B 3D – Restaurant Interior",       category: "3d",          image: img25,                    description: "Photorealistic 3D render of a fine-dining restaurant concept." },
  { id: 39, title: "3D – Ceiling & Lighting Plan",       category: "3d",          image: img26,                    description: "Detailed 3D lighting plan showing cove layers and feature pendants." },
  { id: 40, title: "3D – Retail Facade Concept",         category: "3d",          image: img27,                    description: "External facade and signage 3D concept for a premium retail brand." },

  // ── Commercial ─────────────────────────────────────────────────────────────
  { id: 41, title: "Commercial Execution – Airport Rd",  category: "commercial",  image: img28,                    description: "Large-format commercial fit-out along Airport Road, Bangalore." },
  { id: 42, title: "Commercial – Turnkey Delivery",      category: "commercial",  image: img29,                    description: "End-to-end turnkey project from raw shell to ready-to-operate space." },
  { id: 43, title: "Commercial – MEP Integration",       category: "commercial",  image: img32,                    description: "Coordinated MEP and interiors execution for a commercial complex." },
  { id: 44, title: "Commercial – Lobby Design",          category: "commercial",  image: img33,                    description: "Premium lobby with stone cladding, reception island, and feature ceiling." },
  { id: 45, title: "Commercial – Common Area",           category: "commercial",  image: img34,                    description: "Shared common area with seating alcoves, artwork, and wayfinding." },

  // ── Residential ────────────────────────────────────────────────────────────
  { id: 46, title: "Residential – Living Room",          category: "residential", image: img35,                    description: "Modern family living room with custom joinery and warm ambient lighting." },
  { id: 47, title: "Residential – Master Bedroom",       category: "residential", image: img36,                    description: "Serene master bedroom with upholstered headboard wall and indirect cove lighting." },
  { id: 48, title: "Residential – Kitchen Design",       category: "residential", image: img37,                    description: "Full modular kitchen with island, deep storage, and quartz countertops." },
  { id: 49, title: "Residential – Home Office",          category: "residential", image: img40,                    description: "Dedicated home office with built-in shelving and ergonomic workstation." },
  { id: 50, title: "Residential – Kids Room",            category: "residential", image: img41,                    description: "Playful and functional kids room with bunk bed and study nook." },
  { id: 51, title: "Residential – Balcony",              category: "residential", image: img42,                    description: "Outdoor balcony transformation with decking, planters, and café-style seating." },
  { id: 52, title: "Residential – Luxury Apartment",     category: "residential", image: img43,                    description: "Complete interior of a 3BHK luxury apartment in North Bangalore." },
];

function humanizeCategory(category: string) {
  return category
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getPortfolioCategoryLabel(category: string) {
  return PORTFOLIO_CATEGORIES.find((item) => item.id === category)?.label ?? humanizeCategory(category);
}

export function buildPortfolioFilters(categories: string[]) {
  const uniqueCategories = [...new Set(categories)];
  const knownCategories = PORTFOLIO_CATEGORIES.filter(({ id }) => uniqueCategories.includes(id));
  const unknownCategories = uniqueCategories
    .filter((category) => !PORTFOLIO_CATEGORIES.some(({ id }) => id === category))
    .map((category) => ({ id: category, label: humanizeCategory(category) }));

  return [{ id: "all", label: "All Projects" }, ...knownCategories, ...unknownCategories];
}
