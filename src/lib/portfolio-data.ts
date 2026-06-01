import art1 from "@/assets/art-1.jpg";
import art2 from "@/assets/art-2.jpg";
import art3 from "@/assets/art-3.jpg";
import art4 from "@/assets/art-4.jpg";
import art5 from "@/assets/art-5.jpg";
import art6 from "@/assets/art-6.jpg";

export type Category = "Glass Art" | "Sculptures" | "Metal Works" | "Installations" | "Commissions";

export interface Project {
  id: string;
  title: string;
  category: Category;
  client: string;
  date: string;
  description: string;
  image: string;
}

export const projects: Project[] = [
  { id: "p1", title: "Aurora Vessel", category: "Glass Art", client: "Private Collector", date: "Mar 2026", description: "A hand-blown sculptural vase with marbled color play inspired by equatorial skies.", image: art1 },
  { id: "p2", title: "The Walker", category: "Sculptures", client: "Sankara Hotel", date: "Feb 2026", description: "Bronze figurative sculpture for a hotel lobby installation.", image: art2 },
  { id: "p3", title: "Hibiscus Wall", category: "Metal Works", client: "Karen Residence", date: "Jan 2026", description: "Hand-forged wrought iron with copper-leaf florals.", image: art3 },
  { id: "p4", title: "Ancestor", category: "Sculptures", client: "Nairobi National Museum", date: "Dec 2025", description: "Mahogany carving in the East African storytelling tradition.", image: art4 },
  { id: "p5", title: "Pillar of Origin", category: "Installations", client: "Westlands Office Park", date: "Nov 2025", description: "Hand-carved Kisii stone monolith for a corporate atrium.", image: art5 },
  { id: "p6", title: "Suspended Light", category: "Installations", client: "Hemingways Karen", date: "Oct 2025", description: "Mixed media glass and metal hanging installation across two stories.", image: art6 },
  { id: "p7", title: "Riverstone Bowl", category: "Glass Art", client: "Private Collector", date: "Sep 2025", description: "Cast glass bowl with embedded bronze details.", image: art1 },
  { id: "p8", title: "Threshold", category: "Commissions", client: "Velocity Architects", date: "Aug 2025", description: "Custom metal entryway sculpture for a private residence.", image: art3 },
  { id: "p9", title: "Spirit Forms", category: "Sculptures", client: "Gallery Watatu", date: "Jul 2025", description: "Series of three carved wood figures exhibited in Nairobi.", image: art4 },
];