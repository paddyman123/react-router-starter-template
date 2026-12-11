import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-bristol"];
export function meta() { return areaMeta(area); }
export default function WorktopsBristol() { return <AreaPage area={area} />; }
