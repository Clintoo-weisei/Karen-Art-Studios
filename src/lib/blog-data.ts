import art1 from "@/assets/art-1.jpg";
import art2 from "@/assets/art-2.jpg";
import art3 from "@/assets/art-3.jpg";
import art4 from "@/assets/art-4.jpg";
import studio from "@/assets/studio.jpg";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  content: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "art-of-glass-blowing",
    title: "The Art of Glass Blowing: From Sand to Sculpture",
    excerpt: "A journey through the ancient craft of transforming molten silica into luminous works of art.",
    category: "Glass Art",
    date: "May 24, 2026",
    readTime: "6 min",
    image: art1,
    author: "Amina Otieno",
    content: [
      "Glass blowing has fascinated humanity for over two millennia. At Karen Mixed Arts Studios, we keep this ancient practice alive while pushing its boundaries into contemporary form.",
      "Every piece begins at the furnace, where silica sand, soda ash and lime are heated to 1,200°C. The molten glass — called a 'gather' — is shaped with breath, gravity, and steel tools we forged ourselves.",
      "What makes our approach distinct is the marriage of traditional Murano-inspired techniques with motifs drawn from East African landscapes: acacia silhouettes, hibiscus reds, sky-after-rain blues.",
      "If you'd like to experience the magic of the hot shop, our weekend introductory workshops are a perfect place to begin.",
    ],
  },
  {
    slug: "behind-the-sculpture-process",
    title: "Behind the Sculpture: Our Carving Process",
    excerpt: "Follow a single block of mahogany through six weeks of carving, finishing and storytelling.",
    category: "Sculptures",
    date: "May 12, 2026",
    readTime: "8 min",
    image: art4,
    author: "Joseph Kariuki",
    content: [
      "A sculpture is finished long before the first cut. We begin with weeks of sketching, clay maquettes and conversations with the client about meaning and proportion.",
      "Selection of the material is sacred work. Mahogany, ebony, olivewood and Kisii stone each speak with their own grain and density.",
      "From rough carving with chisels and mallets we progress to gouges, rasps, and finally hand-burnishing with leather. The patina is built slowly with natural oils.",
      "The reveal is always the same — a quiet moment between artist and material that no photograph can quite capture.",
    ],
  },
  {
    slug: "modern-metal-art-trends",
    title: "Modern Metal Art: Trends Shaping 2026",
    excerpt: "Patina copper, brushed brass and architectural steel are redefining how we think about interior art.",
    category: "Metal Works",
    date: "April 30, 2026",
    readTime: "5 min",
    image: art3,
    author: "Studio Editorial",
    content: [
      "Metal art is having a renaissance. Designers are increasingly commissioning bespoke metalwork as the focal point of interiors — not as decoration, but as architecture.",
      "Three movements stand out this year: living patinas, mixed-metal fabrication, and outdoor-rated sculptural lighting.",
      "Our studio invests heavily in plasma cutting, TIG welding and traditional hammering — letting each project lean on the right tool rather than forcing it through one workflow.",
    ],
  },
  {
    slug: "studio-workshop-highlights",
    title: "Studio Workshop Highlights: Spring 2026",
    excerpt: "Faces, firsts, and finished pieces from a season of learning at the studio.",
    category: "Workshops",
    date: "April 18, 2026",
    readTime: "4 min",
    image: studio,
    author: "Studio Editorial",
    content: [
      "Spring brought 84 students through our doors across glass, sculpture and metal disciplines.",
      "Highlights included a corporate team-build for a Nairobi tech firm, a parent-child weekend that filled in 11 minutes, and the launch of our new advanced metal sculpting track.",
      "Reserve early for autumn — most cohorts are capped at 8 students.",
    ],
  },
  {
    slug: "how-handmade-art-changes-spaces",
    title: "How Handmade Art Transforms a Space",
    excerpt: "Why a single commissioned piece can do more for a room than a wall of mass-produced décor.",
    category: "Inspiration",
    date: "April 4, 2026",
    readTime: "5 min",
    image: art2,
    author: "Karen Mwangi",
    content: [
      "A handmade object brings something into a space that no mass-produced piece can: the memory of the maker's hand.",
      "Clients often tell us their commissioned work becomes the first thing visitors mention — not for its size, but for the story they sense in it.",
      "If you're considering a commission, start small. A single thoughtful piece will outshine a wall of catalogue art every time.",
    ],
  },
];