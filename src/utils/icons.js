import {
  Award, ShieldCheck, GraduationCap, Star, ScanSearch, PencilRuler, Clapperboard,
  TrendingUp, Bot, Search, RefreshCw, Lock, CircleX, FileText, CircleHelp,
  Users, CalendarDays, MessagesSquare, ChartLine, Sprout, Megaphone, UserRoundCheck,
  Share2, Globe, Camera, CirclePlay, Video, Briefcase, Lightbulb, Banknote, Handshake, BadgeCheck
} from 'lucide-vue-next'

const icons = {
  award: Award, shield: ShieldCheck, graduation: GraduationCap, star: Star,
  'scan-search': ScanSearch, 'pencil-ruler': PencilRuler, clapperboard: Clapperboard,
  'trending-up': TrendingUp, bot: Bot, search: Search, refresh: RefreshCw,
  lock: Lock, 'x-circle': CircleX, 'file-text': FileText,
  users: Users, calendar: CalendarDays, messages: MessagesSquare, chart: ChartLine,
  sprout: Sprout, megaphone: Megaphone, 'user-check': UserRoundCheck,
  share: Share2, globe: Globe, camera: Camera, 'circle-play': CirclePlay,
  video: Video, briefcase: Briefcase,lightbulb: Lightbulb, banknote: Banknote, 
  handshake: Handshake, 'badge-check': BadgeCheck,
}

export const resolveIcon = (name) => icons[name] ?? CircleHelp