import { AreaPage, areaMeta } from "../components/area-page";
import { coverageBySlug } from "../data/coverage-areas";

const area = coverageBySlug["worktops-birmingham"];
export function meta() { return areaMeta(area); }
export default function WorktopsBirmingham() { return <AreaPage area={area} />; }
