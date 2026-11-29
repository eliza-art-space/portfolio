/**
 * Site-wide copy. Site-wide copy: name, headline and bio.
 */

export const site = {
  name: "Eliza Herman",
  role: "Production designer & artist",
  description:
    "Portfolio of Eliza Herman: set models, props, lighting, painting and mixed media for the stage.",
  // PLACEHOLDER: hero headline, two lines. Edit to Eliza's own voice.
  headline: ["Worlds for the stage,", "in card, paint & light."] as const,
  linkedin: "https://www.linkedin.com/in/eliza-herman-b961b1364/",
};

/** Bio shown at the top of the page. Segments with an `href` render as links. */
export type BioSegment = string | { text: string; href: string };

export const bio: BioSegment[] = [
  "I'm Eliza Herman, and I'm interested in production design, specifically scenic and lighting design. I have worked on many of my high school's theatre productions in the following roles: deck chief, head of props, set builder, run crew, spotlight operator and light board operator. I have also completed several summer programs that built on my art skills: the UCLA Design Innovation Scenic Summer Institute, the Andrew French Teen Photography Camp, and the Columbia University Pre-College Program in Digital Filmmaking. I have also volunteered as an art designer with ",
  { text: "Our Tern", href: "https://www.ourtern.com" },
  ". For the organization, I designed the Tern Decoy and collaborated with ",
  { text: "Hoboken Girl", href: "https://www.hobokengirl.com" },
  ", an online information platform, to support the Hoboken Tern Parade, a citywide event supporting bird conservation. I also designed, planned and produced a T-shirt for an Our Tern fundraiser supporting the creation of a community-built island.",
];
