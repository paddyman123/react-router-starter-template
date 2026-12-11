import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-leicester"];
export function meta() { return areaMeta(area); }
export default function WorktopsLeicester() { return <AreaPage area={area} />; }
