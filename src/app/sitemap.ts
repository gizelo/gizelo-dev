import type { MetadataRoute } from "next";
import { caseStudies, ownApps } from "@/constants";
import { absoluteUrl, appPath, appsPath, caseStudyOgImage, caseStudyPath, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl(), images: [absoluteUrl(site.ogImage)] },
    ...caseStudies.map(({ slug }) => ({
      url: absoluteUrl(caseStudyPath(slug)),
      images: [absoluteUrl(caseStudyOgImage(slug))],
    })),
    { url: absoluteUrl(appsPath) },
    ...ownApps.flatMap(({ slug }) => [
      { url: absoluteUrl(appPath(slug)) },
      { url: absoluteUrl(`${appPath(slug)}/privacy`) },
    ]),
    { url: absoluteUrl("/impressum") },
    { url: absoluteUrl("/privacy") },
  ];
}
