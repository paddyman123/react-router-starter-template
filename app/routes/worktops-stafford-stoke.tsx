import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-stafford-stoke"];
export function meta() { return areaMeta(area); }
export default function WorktopsStaffordStoke() { return <AreaPage area={area} />; }
