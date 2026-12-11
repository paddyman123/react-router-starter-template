import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-cheltenham-gloucester"];
export function meta() { return areaMeta(area); }
export default function WorktopsCheltenhamGloucester() { return <AreaPage area={area} />; }
