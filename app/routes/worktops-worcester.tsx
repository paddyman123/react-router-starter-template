import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-worcester"];
export function meta() { return areaMeta(area); }
export default function WorktopsWorcester() { return <AreaPage area={area} />; }
