import {
  HeartHandshake,
  Smile,
  Brain,
  MessageCircle,
  Sun,
  Shield,
  BookOpen,
  Sparkles,
  BrainIcon,
  Trophy,
  Wind,
  Waves,
  TreePalm,
} from "lucide-react";

export interface Emotion {
  value: string;
  label: string;
  color: string; // لو لسه عايز تحتفظ بكلاس tailwind
  colorHex: string; // اللون اللي هنعمل بيه الـ gradient فعلياً
  emoji: string;
}

export const emotions: Emotion[] = [
  {
    value: "0",
    label: "سيئ",
    color: "from-primary/30",
    colorHex: "rgba(139,92,246,0.6)",
    emoji: "😕",
  },
  {
    value: "25",
    label: "عادي",
    color: "from-blue-500/50",
    colorHex: "rgba(59,130,246,0.6)",
    emoji: "😐",
  },
  {
    value: "50",
    label: "سلام",
    color: "from-green-500/50",
    colorHex: "rgba(16,185,129,0.6)",
    emoji: "😌",
  },
  {
    value: "75",
    label: "سعيد",
    color: "from-purple-500/50",
    colorHex: "rgba(139,92,246,0.6)",
    emoji: "🤩",
  },
  {
    value: "100",
    label: "متحمس",
    color: "from-pink-500/50",
    colorHex: "rgba(236,72,153,0.6)",
    emoji: "😲",
  },
];

export interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  delay: number;
}

export const features: Feature[] = [
  {
    icon: HeartHandshake,
    title: "دعم عاطفي",
    description:
      "تقدر تتكلم مع الذكاء الاصطناعي في أي وقت تشعر فيه بالوحدة أو الحزن. هيسمعك ويديك كلمات دعم وطمأنينة تساعدك تتجاوز اللحظة.",
    color: "from-pink-500/20",
    delay: 0,
  },
  {
    icon: Smile,
    title: "تحسين المزاج",
    description:
      "هيساعدك تخرج من الحالة السلبية من خلال تمارين استرخاء، اقتراحات بسيطة، وأنشطة صغيرة تعيد لك طاقتك الإيجابية بسرعة.",
    color: "from-green-500/20",
    delay: 0.2,
  },
  {
    icon: Brain,
    title: "تطوير الذات",
    description:
      "بيوفرلك نصائح عملية وأفكار جديدة تساعدك تشتغل على نفسك وتكتسب وعي أكتر بنفسك وبحياتك اليومية عشان توصل لنسخة أفضل منك.",
    color: "from-blue-500/20",
    delay: 0.4,
  },
  {
    icon: MessageCircle,
    title: "سرية تامة",
    description:
      "كل محادثاتك بتكون محمية وسرية بنسبة 100٪. محدش يقدر يوصل لمحتوى كلامك، وخصوصيتك هي أولويتنا دايمًا.",
    color: "from-purple-500/20",
    delay: 0.6,
  },
  {
    icon: Sun,
    title: "سهولة الاستخدام",
    description:
      "واجهة بسيطة وسهلة الاستخدام بتخليك تبدأ المحادثة فورًا من غير أي تعقيد. مصممة تناسب كل الأعمار والتجارب.",
    color: "from-yellow-500/20",
    delay: 0.8,
  },
  {
    icon: Shield,
    title: "أمان كامل",
    description:
      "روح بيستخدم أحدث تقنيات الحماية لضمان أمان بياناتك الشخصية ومحادثاتك، عشان تكون مطمئن إن كل حاجة في أيد أمينة.",
    color: "from-red-500/20",
    delay: 1,
  },
  {
    icon: BookOpen,
    title: "تعلم مستمر",
    description:
      "كل يوم هتلاقي مقالات قصيرة ونصائح عملية تقدر تتعلم منها وتطبقها فورًا في حياتك اليومية لتحسين صحتك النفسية.",
    color: "from-indigo-500/20",
    delay: 1.2,
  },
  {
    icon: Sparkles,
    title: "تجربة ملهمة",
    description:
      "روح مش بس مساعد، لكنه كمان مصدر إلهام يخليك تبص للحياة بطريقة مختلفة وتلاقي معنى جديد في تفاصيل يومك.",
    color: "from-teal-500/20",
    delay: 1.4,
  },
];

export interface WellnessStat {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  description: string;
}

export const wellnessStats: WellnessStat[] = [
  {
    title: "متوسط المزاج اليومي",
    value: "لا يوجد بيانات",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    icon: Brain,
    description: "متوسط تقييم مزاجك اليومي خلال الأسبوع الماضي.",
  },
  {
    title: "نسبة الإتمام",
    value: "100%",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    icon: Trophy,
    description: "نسبة المهام اليومية التي أكملتها هذا الأسبوع.",
  },
  {
    title: "الوعي اللحظي",
    value: "100%",
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    icon: Brain,
    description: "نسبة المهام اليومية التي أكملتها هذا الأسبوع.",
  },
  {
    title: "جلسات الدعم",
    value: "3",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    icon: HeartHandshake,
    description: "عدد جلسات الدعم العاطفي التي شاركت بها هذا الأسبوع.",
  },
];

export const games = [
  {
    id: "breathing",
    title: "تمرين التنفس",
    description: "تمرين بسيط لمساعدتك على الاسترخاء وتقليل التوتر.",
    icon: Wind,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    duration: "5 دقائق",
  },

  {
    id: "waves",
    title: "امواج المحيط",
    description: "استمع إلى أصوات الأمواج لتهدئة عقلك.",
    icon: Waves,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    duration: "8 دقائق",
  },

  {
    id: "forest",
    title: "لعبة الغابة",
    description: "نشاط بسيط لتدوين الأشياء التي تشعر بالامتنان تجاهها.",
    icon: TreePalm,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    duration: "4 دقائق",
  },
];

export const simpleEmotions = [
  { value: 0, description: "سيئ", emoji: "😕" },
  { value: 25, description: "محبط", emoji: "😟" },
  { value: 50, description: "محايد", emoji: "😐" },
  { value: 75, description: "جيد", emoji: "🙂" },
  { value: 100, description: "سعيد", emoji: "😄" },
];
