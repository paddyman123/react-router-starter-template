import { hubMeta, hubShareImage, InstallationsHub } from "../components/installations";

export function meta() {
 return hubMeta();
}

export function loader() {
 return { shareImage: hubShareImage() };
}

export default function RecentInstallationsRoute() {
 return <InstallationsHub />;
}
