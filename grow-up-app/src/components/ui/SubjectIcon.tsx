import {
  Calculator,
  PenLine,
  BookOpen,
  Languages,
  Landmark,
  Globe2,
  Atom,
  FlaskConical,
  Dna,
  Monitor,
  Scale,
  Heart,
  BarChart3,
  Telescope,
  Ruler,
  Music,
  Palette,
  Dumbbell,
  Wrench,
  Brain,
  Lightbulb,
  Leaf,
  Flag,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

const subjectIconMap: Record<string, LucideIcon> = {
  math: Calculator,
  uzbek: PenLine,
  literature: BookOpen,
  english: Languages,
  russian: Languages,
  history: Landmark,
  geography: Globe2,
  physics: Atom,
  chemistry: FlaskConical,
  biology: Dna,
  informatics: Monitor,
  law: Scale,
  ethics: Heart,
  economics: BarChart3,
  astronomy: Telescope,
  drawing: Ruler,
  music: Music,
  art: Palette,
  pe: Dumbbell,
  technology: Wrench,
  psychology: Brain,
  philosophy: Lightbulb,
  ecology: Leaf,
  national_idea: Flag,
  military: ShieldCheck,
  medicine: Stethoscope,
  german: Languages,
};

interface SubjectIconProps {
  subjectId: string;
  size?: number;
  className?: string;
  color?: string;
}

export default function SubjectIcon({
  subjectId,
  size = 20,
  className = "",
  color,
}: SubjectIconProps) {
  const Icon = subjectIconMap[subjectId] || BookOpen;
  return <Icon size={size} className={className} style={color ? { color } : undefined} />;
}

export { subjectIconMap };
