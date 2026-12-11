import {
  Percent,
  CalendarHeart,
  CalendarRange,
  Clock,
  TrendingUp,
  Briefcase,
  Tag,
  Receipt,
  BarChart3,
  Scale,
  Calculator
} from 'lucide-react';

const ICON_MAP = {
  Percent,
  CalendarHeart,
  CalendarRange,
  Clock,
  TrendingUp,
  Briefcase,
  Tag,
  Receipt,
  BarChart3,
  Scale
};

export default function IconResolver({ name, size = 20, className = '' }) {
  const IconComponent = ICON_MAP[name] || Calculator;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}
