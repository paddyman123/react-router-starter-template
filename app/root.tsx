import { useEffect } from "react";
import { getEnquiryAttribution } from "./lib/enquiry-attribution";
import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useMatches,
} from "react-router";
import { RouteMobileEnquiryBar } from "./components/enquiry-actions";

import type { Route } from "./+types/root";
import "./app.css";
import "./wizard.css";
import "./launch-fixes.css";
import "./navigation.css";
import "./conversion.css";

export const links: Route.LinksFunction = () => [
	{ rel: "preload", href: "/fonts/inter-latin.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
];

const GOOGLE_MEASUREMENT_ID = "G-044RPZF5DC";
const googleTagScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_MEASUREMENT_ID}');
`;

// Fires form_start once on the first interaction, including taps that happen before hydration.
const formStartScript = `
(function(){
  var GA="${GOOGLE_MEASUREMENT_ID}";
  function viewId(){
    var state=window.__smFormView||(window.__smFormView={path:location.pathname,id:1});
    if(state.path!==location.pathname){state.path=location.pathname;state.id+=1;}
    return state.id;
  }
  function fire(event){
    var node=event.target&&event.target.nodeType===1?event.target:event.target&&event.target.parentElement;
    if(!node||!node.closest)return;
    var form=node.closest("[data-enquiry-form]");
    if(!form)return;
    var id=form.getAttribute("data-enquiry-form");
    if(!id||typeof window.gtag!=="function")return;
    var key=viewId()+"|"+id;
    window.__smFormStarted=window.__smFormStarted||{};
    if(window.__smFormStarted[key])return;
    window.__smFormStarted[key]=true;
    try{window.gtag("event","form_start",{send_to:GA,form_id:id});}
    catch(e){delete window.__smFormStarted[key];}
  }
  ["focusin","pointerdown","keydown","input"].forEach(function(type){
    document.addEventListener(type,fire,true);
  });
})();
`;

const defaultShareImage = {
	url: "https://stonematch.co.uk/og-image.jpg",
	alt: "Stone kitchen worktops in a real kitchen",
	width: 1200,
	height: 630,
	type: "image/jpeg",
};

type ShareImage = { url: string; alt: string; width: number; height: number; type: string };

function isShareImage(value: unknown): value is ShareImage {
	if (!value || typeof value !== "object") return false;
	const image = value as ShareImage;
	return typeof image.url === "string" && typeof image.alt === "string" && typeof image.width === "number" && typeof image.height === "number" && typeof image.type === "string";
}

function ShareMeta() {
	const matches = useMatches();
	let image = defaultShareImage;
	for (let index = matches.length - 1; index >= 0; index -= 1) {
		const data = matches[index]?.data;
		if (data && typeof data === "object" && "shareImage" in data && isShareImage(data.shareImage)) {
			image = data.shareImage;
			break;
		}
	}
	return <>
		<meta property="og:image" content={image.url} />
		<meta property="og:image:secure_url" content={image.url} />
		<meta property="og:image:type" content={image.type} />
		<meta property="og:image:width" content={String(image.width)} />
		<meta property="og:image:height" content={String(image.height)} />
		<meta property="og:image:alt" content={image.alt} />
		<meta name="twitter:image" content={image.url} />
		<meta name="twitter:image:alt" content={image.alt} />
	</>;
}

const META_PIXEL_ID = "1621180156718387";
const metaPixelScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`;
const structuredData={
	"@context":"https://schema.org",
	"@graph":[
		{"@type":"Organization","@id":"https://stonematch.co.uk/#organization","name":"StoneMatch","legalName":"Deakin Surfaces Limited","url":"https://stonematch.co.uk/","email":"enquiries@stonematch.co.uk","sameAs":["https://www.instagram.com/stonematchuk/"],"areaServed":[{"@type":"AdministrativeArea","name":"West Midlands, England"},{"@type":"AdministrativeArea","name":"Birmingham"},{"@type":"AdministrativeArea","name":"Worcestershire"},{"@type":"AdministrativeArea","name":"Warwickshire"},{"@type":"AdministrativeArea","name":"Staffordshire"},{"@type":"AdministrativeArea","name":"Shropshire"},{"@type":"AdministrativeArea","name":"Leicestershire"},{"@type":"AdministrativeArea","name":"Nottinghamshire"},{"@type":"AdministrativeArea","name":"Derbyshire"},{"@type":"AdministrativeArea","name":"Oxfordshire"},{"@type":"AdministrativeArea","name":"Gloucestershire"},{"@type":"AdministrativeArea","name":"Bristol"}],"knowsAbout":["Quartz worktops","Porcelain worktops","Granite worktops","Marble worktops","Kitchen worktop specification","Worktop fabrication","Worktop quote comparison"]},
		{"@type":"WebSite","@id":"https://stonematch.co.uk/#website","url":"https://stonematch.co.uk/","name":"StoneMatch","publisher":{"@id":"https://stonematch.co.uk/#organization"},"inLanguage":"en-GB","description":"Independent worktop guidance helping homeowners compare materials, specifications, quotes and suitable fabrication routes."}
	]
};

export function Layout({ children }: { children: React.ReactNode }) {
	return <html lang="en"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="theme-color" content="#111111"/><link rel="apple-touch-icon" href="/apple-touch-icon.png"/><meta property="og:site_name" content="StoneMatch"/><meta property="og:type" content="website"/><meta property="og:locale" content="en_GB"/><meta name="twitter:card" content="summary_large_image"/><ShareMeta/><Meta/><Links/><script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_MEASUREMENT_ID}`}/><script dangerouslySetInnerHTML={{__html:googleTagScript}}/><script dangerouslySetInnerHTML={{__html:formStartScript}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><script dangerouslySetInnerHTML={{__html:metaPixelScript}}/><noscript><img height="1" width="1" style={{display:"none"}} src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} alt=""/></noscript></head><body>{children}<ScrollRestoration/><Scripts/></body></html>;
}
export default function App(){useEffect(()=>{getEnquiryAttribution()},[]);return <><Outlet/><RouteMobileEnquiryBar/></>}
export function ErrorBoundary({error}:Route.ErrorBoundaryProps){let message="Oops!",details="An unexpected error occurred.",stack:string|undefined;if(isRouteErrorResponse(error)){message=error.status===404?"404":"Error";details=error.status===404?"The requested page could not be found.":error.statusText||details}else if(import.meta.env.DEV&&error&&error instanceof Error){details=error.message;stack=error.stack}return <main><section className="page-hero"><div className="shell narrow"><p className="eyebrow">StoneMatch</p><h1>{message}</h1><p className="lead">{details}</p><a className="button gold" href="/">Back to StoneMatch →</a>{stack&&<pre className="w-full p-4 overflow-x-auto"><code>{stack}</code></pre>}</div></section></main>}
