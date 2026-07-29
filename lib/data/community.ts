import {
  MessageCircle,
  Contact2,
  Terminal,
  Trophy,
  BookOpenCheck,
  Send,
  type LucideIcon,
} from "lucide-react";

export type CommunityChannel = {
  platform: string;
  description: string;
  icon: LucideIcon;
  href: string;
};

// TODO: replace href placeholders with real community links before launch.
export const communityChannels: CommunityChannel[] = [
  { platform: "Discord", description: "Chat with peers and mentors in real time.", icon: MessageCircle, href: "#" },
  { platform: "WhatsApp", description: "Get quick updates and workshop reminders.", icon: Send, href: "#" },
  { platform: "LinkedIn", description: "Connect with alumni and hiring partners.", icon: Contact2, href: "#" },
  { platform: "GitHub", description: "Collaborate on open-source and capstone repos.", icon: Terminal, href: "#" },
  { platform: "Hackathons", description: "Compete and build in regular themed hackathons.", icon: Trophy, href: "#" },
  { platform: "Study Groups", description: "Join peer-led groups to learn together.", icon: BookOpenCheck, href: "#" },
];
