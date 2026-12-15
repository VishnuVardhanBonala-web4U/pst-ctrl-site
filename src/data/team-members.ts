import type { TranslatedText } from "@/translations/languages";

export type TeamMember = {
  id: string;
  name: string;
  role: TranslatedText;
};

/** The real team (names and roles). Photos are not added yet: the cards show the initials in a circle. */
export const teamMembers: TeamMember[] = [
  {
    id: "b-vishnu-vardhan",
    name: "B. Vishnu Vardhan",
    role: {
      en: "Operations Manager",
      hi: "ऑपरेशंस मैनेजर",
      te: "ఆపరేషన్స్ మేనేజర్",
    },
  },
  {
    id: "p-merravali",
    name: "P. Merravali (Chinna)",
    role: {
      en: "Lead Technician",
      hi: "मुख्य तकनीशियन",
      te: "ప్రధాన టెక్నీషియన్",
    },
  },
  {
    id: "s-pradeep-kumar",
    name: "S. Pradeep Kumar",
    role: {
      en: "Technician",
      hi: "तकनीशियन",
      te: "టెక్నీషియన్",
    },
  },
];
