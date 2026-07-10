import {
  Flame,
  BookOpen,
  Trophy,
  Star,
  Target,
  Award,
  type LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "🔥": Flame,
  "📚": BookOpen,
  "🏆": Trophy,
  "⭐": Star,
  "🎯": Target,
  "🥇": Award
};

const colorMap: Record<string, string> = {
  "🔥": "text-red-500",
  "📚": "text-blue-500",
  "🏆": "text-yellow-500",
  "⭐": "text-amber-500",
  "🎯": "text-purple-500",
  "🥇": "text-amber-600"
};

interface AchievementIconProps {
  iconStr: string;
  size?: number;
  className?: string;
}

export default function AchievementIcon({
  iconStr,
  size = 32,
  className = ""
}: AchievementIconProps) {
  const IconComponent = iconMap[iconStr] || Star;
  const colorClass = colorMap[iconStr] || "text-amber-500";
  return <IconComponent size={size} className={`${colorClass} ${className}`} />;
}
