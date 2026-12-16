import type { Route } from "./+types/project";
import { projectMeta, ProjectArticle, MissingProject } from "../components/projects";
import { getProject, shareImageFor } from "../data/projects";

export function meta({ params }: Route.MetaArgs) {
 const item = getProject(params.slug);
 if (!item) return [{ title: "Project | StoneMatch" }];
 return projectMeta(item);
}

export function loader({ params }: Route.LoaderArgs) {
 const item = getProject(params.slug);
 if (!item) throw new Response("Not found", { status: 404 });
 return { shareImage: shareImageFor(item) };
}

export default function ProjectRoute({ params }: Route.ComponentProps) {
 const item = getProject(params.slug);
 if (!item) return <MissingProject />;
 return <ProjectArticle item={item} />;
}
