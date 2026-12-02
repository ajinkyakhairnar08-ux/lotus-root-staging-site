import {
  ArrowsClockwise, Article, Blueprint, Bridge, Buildings, Calculator, CalendarCheck, Car, ChartLineUp,
  ChatCircleText, CheckCircle, ClipboardText, Clock, CloudRain, CompassTool, Crane, Cube, CurrencyGbp,
  Database, Drop, Factory, Fan, FireExtinguisher, Flame, GasPump, GraduationCap, Handshake, HardHat, Headset,
  Hospital, House, Intersect, Leaf, Lightbulb, Lightning, LinkSimple, MagnifyingGlass, MapPin, Medal,
  PaintBrush, PencilRuler, Pipe, PipeWrench, Plug, Rocket, Ruler, Scan, ShieldCheck, ShoppingCart, Siren,
  SolarPanel, Stack, Storefront, Target, TreeStructure, TrendUp, UsersThree, Wind, Wrench,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

// Card icons are chosen from the card's own title, so the picture says what the card is about.
// Rules run from the most specific to the most general.
const RULES: [RegExp, Icon][] = [
  [/clash/i, Intersect],
  [/scan|point cloud|survey/i, Scan],
  [/cad to bim|conversion$|transformation/i, ArrowsClockwise],
  [/famil/i, Stack],
  [/4d|5d|take-?off|quantity/i, Calculator],
  [/execution plan|information management/i, ClipboardText],
  [/digital twin/i, Database],
  [/fire stopping|penetration/i, ShieldCheck],
  [/sprinkler|riser systems|dry risers/i, FireExtinguisher],
  [/detection and alarm|fire alarm|security/i, Siren],
  [/smoke/i, Wind],
  [/fire/i, Flame],
  [/plant room/i, Fan],
  [/ceiling void|hvac|mechanical/i, Wind],
  [/rainwater|siphonic/i, CloudRain],
  [/gas|pump/i, GasPump],
  [/drainage|waste/i, Pipe],
  [/water/i, Drop],
  [/plumbing|public health/i, PipeWrench],
  [/renewable|\bev\b/i, SolarPanel],
  [/lighting/i, Lightbulb],
  [/containment|cable/i, Plug],
  [/electric|power/i, Lightning],
  [/shop drawing|prefabricat|fabrication/i, Ruler],
  [/mep/i, TreeStructure],
  [/refurbish|fit-?out/i, PaintBrush],
  [/planning application/i, Article],
  [/concept|space planning/i, PencilRuler],
  [/drawing|drafting|technical design/i, Blueprint],
  [/residential/i, House],
  [/commercial/i, Buildings],
  [/healthcare/i, Hospital],
  [/industrial|manufactur/i, Factory],
  [/educat/i, GraduationCap],
  [/retail|small business|local brand|startups? and/i, Storefront],
  [/ecommerce/i, ShoppingCart],
  [/automotive/i, Car],
  [/infrastructure|urban/i, Bridge],
  [/sustainab/i, Leaf],
  [/interior|product design/i, CompassTool],
  [/business profile|citation|location|local/i, MapPin],
  [/audit|competitor|keyword|search/i, MagnifyingGlass],
  [/technical/i, Wrench],
  [/authority|off-page/i, LinkSimple],
  [/content|copywriting|on-page/i, Article],
  [/review|reputation/i, ChatCircleText],
  [/report|data-driven|transparent/i, ChartLineUp],
  [/startup|scalable/i, Rocket],
  [/ranking|traffic|growth|visibility|leads/i, TrendUp],
  [/accura|tailored|personalised|strateg/i, Target],
  [/rework/i, CheckCircle],
  [/cost|afford|pricing/i, CurrencyGbp],
  [/turnaround|faster|quick|efficien|delivery/i, Clock],
  [/support|account manager/i, Headset],
  [/collaborat|trust|coordinat/i, Handshake],
  [/experience|specialist|expert|professional/i, UsersThree],
  [/standard|proven|results/i, Medal],
  [/architect|structur|construction/i, Crane],
  [/\bcad\b|design/i, CompassTool],
  [/bim|model|3d/i, Cube],
];

// used when no rule matches, or the matching icon is already taken in the same grid
const SPARE: Icon[] = [HardHat, Cube, CalendarCheck, Buildings, CompassTool, Stack, CheckCircle, Blueprint];

/** One icon per card title, never repeating within a grid. */
export function cardIcons(titles: string[]): Icon[] {
  const used = new Set<Icon>();
  return titles.map((title) => {
    const pick = RULES.find(([re, icon]) => re.test(title) && !used.has(icon))?.[1] ?? SPARE.find((i) => !used.has(i)) ?? Cube;
    used.add(pick);
    return pick;
  });
}
