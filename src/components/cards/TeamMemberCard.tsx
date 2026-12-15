import Card from "@/components/ui/Card";
import type { TeamMember } from "@/data/team-members";
import type { Language } from "@/translations/languages";

type TeamMemberCardProps = {
  teamMember: TeamMember;
  language: Language;
};

const MAXIMUM_INITIALS = 2;

/** "Suresh Kumar" becomes "SK". Shown in a circle until real photos are added. */
function getInitials(fullName: string): string {
  return fullName
    .split(" ")
    .map((namePart) => namePart[0])
    .join("")
    .slice(0, MAXIMUM_INITIALS);
}

/** Card for one team member: initials in a circle, name and role. */
export default function TeamMemberCard({ teamMember, language }: TeamMemberCardProps) {
  return (
    <Card className="text-center">
      <div
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-2xl font-bold text-brand-800"
        aria-hidden="true"
      >
        {getInitials(teamMember.name)}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-zinc-900">{teamMember.name}</h3>
      <p className="mt-1 text-zinc-600">{teamMember.role[language]}</p>
    </Card>
  );
}
