import type { Route } from "./+types/installation";
import { installationMeta, InstallationArticle, MissingInstallation } from "../components/installations";
import { getInstallation, shareImageFor } from "../data/installations";

export function meta({ params }: Route.MetaArgs) {
 const item = getInstallation(params.slug);
 if (!item) return [{ title: "Installation | StoneMatch" }];
 return installationMeta(item);
}

export function loader({ params }: Route.LoaderArgs) {
 const item = getInstallation(params.slug);
 if (!item) throw new Response("Not found", { status: 404 });
 return { shareImage: shareImageFor(item) };
}

export default function InstallationRoute({ params }: Route.ComponentProps) {
 const item = getInstallation(params.slug);
 if (!item) return <MissingInstallation />;
 return <InstallationArticle item={item} />;
}
