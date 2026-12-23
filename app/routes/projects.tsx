import { hubMeta, ProjectsHub } from "../components/projects";
import { hubShareImage } from "../data/projects";

export function meta() {
 return hubMeta();
}

export function loader() {
 return { shareImage: hubShareImage() };
}

export default function ProjectsRoute() {
 return <ProjectsHub />;
}
