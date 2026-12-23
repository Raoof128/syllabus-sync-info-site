import type { Metadata } from "next";

import { projectFacts } from "@/content/project-facts";
import { brandIcons } from "@/lib/brand";

const socialImage = { url: "/opengraph-image", width: 1200, height: 630 };

/**
 * Link-preview metadata for one page. Next.js replaces the root `openGraph`
 * and inherits the root `twitter` whole, so a page that sets only a title loses
 * the preview image and keeps the homepage's Twitter title.
 */
export function socialMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    openGraph: { title, description, url: path, type: "website", siteName: projectFacts.productName, images: [socialImage] },
    twitter: { card: "summary_large_image", title, description, images: [socialImage.url] },
  } satisfies Metadata;
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(projectFacts.informationSiteUrl),
  title: {
    default: "Syllabus Sync | Your Semester, Finally Organised",
    template: "%s | Syllabus Sync",
  },
  description:
    "Explore the independent Syllabus Sync student platform, Sylla's AI-assisted study experience and the connected Campus Navigation mobile companion.",
  applicationName: projectFacts.productName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: projectFacts.productName,
    title: "Syllabus Sync | Your Semester, Finally Organised",
    description:
      "Academic planning in Syllabus Sync, AI-assisted study through Sylla and campus wayfinding with Campus Navigation.",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syllabus Sync | Your Semester, Finally Organised",
    description:
      "Academic planning in Syllabus Sync, AI-assisted study through Sylla and campus wayfinding with Campus Navigation.",
    images: [socialImage.url],
  },
  robots: { index: true, follow: true },
};

const absolute = (pathname: string) =>
  new URL(pathname, projectFacts.informationSiteUrl).toString();

/**
 * Search engines expect an absolute, square-ish logo URL. The 512px app icon is
 * used because it is the logomark on an opaque brand backdrop, which renders
 * predictably in knowledge panels that do not handle transparency.
 */
/*
 * Stable identifiers. The same values are used on www.leoalavi.dev, so search
 * engines can tell that both sites describe the same people and products.
 */
const organisationId = `${projectFacts.mainApplicationUrl}/#organization`;
const platformId = `${projectFacts.mainApplicationUrl}/#app`;
const syllaId = "https://sylla.syllabus-sync.app/#app";
const campusNavigationId = `${projectFacts.informationSiteUrl}/#campus-navigation`;

const founders = [
  { id: "https://www.leoalavi.dev/#person", url: "https://www.leoalavi.dev", member: "Leo Alavi" },
  { id: `${projectFacts.informationSiteUrl}/#raouf-abedini`, member: "Mohammad Raouf Abedini", alternateName: "Raouf Abedini" },
].map(({ id, url, member, alternateName }) => {
  const person = projectFacts.team.find((entry) => entry.name === member)!;
  return {
    "@type": "Person",
    "@id": id,
    name: person.name,
    ...(alternateName ? { alternateName } : {}),
    ...(url ? { url } : {}),
    sameAs: [person.gitHub, person.linkedIn],
  };
});

const founderRefs = founders.map((founder) => ({ "@id": founder["@id"] }));

export const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organisationId,
  name: projectFacts.productName,
  url: projectFacts.mainApplicationUrl,
  logo: {
    "@type": "ImageObject",
    url: absolute(brandIcons.icon512.src),
    width: brandIcons.icon512.size,
    height: brandIcons.icon512.size,
  },
  description: projectFacts.shortDescription,
  sameAs: [
    projectFacts.informationSiteUrl,
    "https://www.linkedin.com/company/syllabuss-sync/",
    "https://github.com/leoalavi/syllabus-sync",
  ],
  founder: founders,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${projectFacts.informationSiteUrl}/#website`,
  name: projectFacts.productName,
  url: projectFacts.informationSiteUrl,
  description: projectFacts.shortDescription,
  inLanguage: "en-AU",
  publisher: { "@id": organisationId },
  about: { "@id": platformId },
};

const application = (entry: Record<string, unknown>): Record<string, unknown> => ({
  "@type": "SoftwareApplication",
  applicationCategory: "EducationalApplication",
  creator: founderRefs,
  publisher: { "@id": organisationId },
  ...entry,
});

export const applicationsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    application({
      "@id": platformId,
      name: projectFacts.productName,
      url: projectFacts.mainApplicationUrl,
      operatingSystem: "Web",
      description: "Independent student platform for academic planning and university-life management.",
    }),
    application({
      "@id": syllaId,
      name: "Sylla",
      url: "https://sylla.syllabus-sync.app",
      operatingSystem: "Web",
      description: "The AI-assisted study layer of the Syllabus Sync ecosystem.",
      isPartOf: { "@id": platformId },
    }),
    application({
      "@id": campusNavigationId,
      name: "Campus Navigation",
      operatingSystem: "iOS, Android",
      description: "Mobile campus wayfinding companion for the Syllabus Sync ecosystem.",
      sameAs: "https://github.com/leoalavi/campus-navigation",
      isPartOf: { "@id": platformId },
    }),
  ],
};
