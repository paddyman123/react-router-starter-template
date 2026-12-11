import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-telford-shrewsbury"];
export function meta() { return areaMeta(area); }
export default function WorktopsTelfordShrewsbury() { return <AreaPage area={area} />; }
