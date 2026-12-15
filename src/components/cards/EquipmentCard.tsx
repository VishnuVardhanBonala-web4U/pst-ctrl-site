import type { ReactNode } from "react";
import Image from "next/image";
import Card from "@/components/ui/Card";
import type { Equipment, EquipmentDrawing } from "@/data/equipment";
import type { Language } from "@/translations/languages";

type EquipmentCardProps = {
  equipment: Equipment;
  language: Language;
};

// Simple flat drawings, all inside a box 200 wide and 160 tall.
const drawings: Record<EquipmentDrawing, ReactNode> = {
  "pump-sprayer": (
    <>
      {/* hose and spray wand */}
      <path d="M70 118 C34 118 34 148 62 146" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-sky-400" />
      <path d="M126 80 C150 70 150 40 168 26" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-accent-500" />
      <rect x="150" y="38" width="9" height="18" rx="3" transform="rotate(32 154 47)" className="fill-red-500" />
      <circle cx="170" cy="24" r="5" className="fill-zinc-700" />
      {/* tank */}
      <rect x="68" y="54" width="64" height="84" rx="16" className="fill-accent-400" />
      <rect x="76" y="62" width="8" height="64" rx="4" className="fill-white/50" />
      <rect x="64" y="124" width="72" height="18" rx="7" className="fill-sky-500" />
      <rect x="80" y="86" width="40" height="24" rx="4" className="fill-brand-700" />
      {/* pump on top */}
      <rect x="84" y="46" width="32" height="10" rx="4" className="fill-accent-600" />
      <rect x="97" y="30" width="6" height="18" className="fill-zinc-500" />
      <rect x="76" y="22" width="48" height="10" rx="5" className="fill-sky-500" />
    </>
  ),
  "fogging-machine": (
    <>
      {/* fog coming out of the barrel */}
      <g className="fill-sky-200/70">
        <circle cx="180" cy="62" r="9" />
        <circle cx="192" cy="48" r="7" />
        <circle cx="190" cy="76" r="8" />
      </g>
      {/* barrel with mesh */}
      <rect x="136" y="52" width="40" height="24" rx="6" className="fill-zinc-400" />
      <path d="M144 52 V76 M152 52 V76 M160 52 V76 M168 52 V76 M136 64 H176" className="stroke-zinc-600" strokeWidth="2" />
      {/* body and handle */}
      <rect x="40" y="44" width="100" height="46" rx="10" className="fill-zinc-500" />
      <rect x="52" y="54" width="34" height="12" rx="4" className="fill-brand-300" />
      <circle cx="108" cy="67" r="9" className="fill-zinc-700" />
      <path d="M58 44 C58 22 110 22 110 44" fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-zinc-700" />
      {/* medicine tank */}
      <rect x="56" y="88" width="72" height="52" rx="10" className="fill-accent-400" />
      <rect x="64" y="96" width="8" height="34" rx="4" className="fill-white/50" />
      <rect x="86" y="84" width="14" height="8" rx="3" className="fill-zinc-700" />
    </>
  ),
  "pipe-roll": (
    <>
      {/* a coil of pipe seen from the front */}
      <circle cx="90" cy="82" r="62" className="fill-zinc-800" />
      <circle cx="90" cy="82" r="50" fill="none" strokeWidth="2" className="stroke-zinc-600" />
      <circle cx="90" cy="82" r="40" fill="none" strokeWidth="3" strokeDasharray="10 8" className="stroke-brand-500" />
      <circle cx="90" cy="82" r="30" fill="none" strokeWidth="2" className="stroke-zinc-600" />
      <circle cx="90" cy="82" r="20" className="fill-sky-50" />
      {/* loose end of the pipe and a brass joint */}
      <path d="M140 110 C158 112 168 124 184 124" fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-zinc-800" />
      <path d="M140 110 C158 112 168 124 184 124" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 8" className="stroke-brand-500" />
      <rect x="168" y="112" width="18" height="24" rx="4" className="fill-accent-500" />
    </>
  ),
  "bait-station": (
    <>
      <rect x="46" y="64" width="108" height="66" rx="10" className="fill-zinc-700" />
      <rect x="40" y="52" width="120" height="16" rx="6" className="fill-zinc-600" />
      <circle cx="86" cy="104" r="15" className="fill-zinc-950" />
      <rect x="116" y="92" width="22" height="26" rx="4" className="fill-accent-400" />
      <circle cx="127" cy="102" r="3.5" className="fill-zinc-800" />
      <rect x="125" y="104" width="4" height="9" rx="2" className="fill-zinc-800" />
      <rect x="54" y="132" width="92" height="6" rx="3" className="fill-zinc-800/40" />
    </>
  ),
};

/** Card for one tool we use: a photo (or a drawing when there is no photo), its name and a short line about it. */
export default function EquipmentCard({ equipment, language }: EquipmentCardProps) {
  return (
    <Card className="flex h-full flex-col p-0">
      {equipment.imagePath ? (
        <div className="relative h-44 overflow-hidden rounded-t-2xl bg-white">
          <Image
            src={equipment.imagePath}
            alt={equipment.name[language]}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      ) : (
        <div className="rounded-t-2xl bg-linear-to-br from-brand-50 to-brand-100 px-6 pt-6">
          <svg viewBox="0 0 200 160" role="img" aria-label={equipment.name[language]} className="mx-auto block h-40 w-full max-w-60">
            <ellipse cx="100" cy="148" rx="70" ry="7" className="fill-brand-900/10" />
            {equipment.drawing && drawings[equipment.drawing]}
          </svg>
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-zinc-900">{equipment.name[language]}</h3>
        <p className="mt-2 text-zinc-600">{equipment.description[language]}</p>
      </div>
    </Card>
  );
}
