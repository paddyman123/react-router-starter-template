import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-wolverhampton-dudley"];
export function meta() { return areaMeta(area); }
export default function WorktopsWolverhamptonDudley() { return <AreaPage area={area} />; }
