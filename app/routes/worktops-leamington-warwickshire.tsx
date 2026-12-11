import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-leamington-warwickshire"];
export function meta() { return areaMeta(area); }
export default function WorktopsLeamingtonWarwickshire() { return <AreaPage area={area} />; }
