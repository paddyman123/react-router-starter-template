import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-nottingham-derby"];
export function meta() { return areaMeta(area); }
export default function WorktopsNottinghamDerby() { return <AreaPage area={area} />; }
