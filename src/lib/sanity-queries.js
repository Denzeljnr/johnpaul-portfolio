import { cache } from "react";
import { client } from "@/sanity/client";

async function safe(query, params, fallback) {
  try {
    return await client.fetch(query, params);
  } catch (err) {
    console.warn("Sanity fetch failed:", err.message);
    return fallback;
  }
}

export const getAllProjects = () =>
  safe(
    `*[_type == "project" && defined(slug.current)] | order(order asc){
      title, "slug": slug.current, oneLiner, coverImage, tags, primaryOutcome, clientScope,
      links, loomVideo, "text": pt::text(body), _updatedAt
    }`,
    {},
    []
  );

// Errors are not caught here: a failed request must not look like a missing project.
export const getProjectBySlug = cache((slug) =>
  client.fetch(
    `*[_type == "project" && slug.current == $slug][0]{ ..., "videoFileUrl": videoFile.asset->url }`,
    { slug }
  )
);

export const getSiteSettings = () =>
  safe(
    `*[_type == "siteSettings"] | order(_updatedAt desc)[0]{ ..., resumeFile{ asset-> { url } } }`,
    {},
    null
  );
