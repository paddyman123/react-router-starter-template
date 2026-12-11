import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-oxford"];
export function meta() { return areaMeta(area); }
export default function WorktopsOxford() { return <AreaPage area={area} />; }
