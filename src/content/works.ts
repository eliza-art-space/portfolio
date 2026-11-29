/**
 * Eliza's works. Titles are working titles taken from the original filenames
 * (see `sourceFile`). Year, medium, dimensions and notes are optional: fill
 * them in and they appear on the site automatically.
 */

export type Category = "set" | "painting" | "mixed" | "video";

export const categories: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "set", label: "Set & Props" },
  { id: "painting", label: "Paintings" },
  { id: "mixed", label: "Mixed Media" },
  { id: "video", label: "Lighting Design" },
];

export type Aspect = "4/5" | "1/1" | "16/10";

export interface WorkImage {
  src: string; // path under /public, without base path
  w: number;
  h: number;
  alt: string;
}

export interface Work {
  id: string;
  title: string;
  /** Optional: add later and they appear in the caption and detail view. */
  year?: string;
  medium?: string;
  dimensions?: string;
  notes?: string;
  category: Category;
  /** Grid crop. Varied on purpose so the gallery feels curated. */
  aspect: Aspect;
  images: WorkImage[];
  video?: { src: string; poster: string; w: number; h: number };
  sourceFile: string;
}

const img = (name: string, w: number, h: number, alt: string): WorkImage => ({
  src: `/media/works/${name}.webp`,
  w,
  h,
  alt,
});

export const works: Work[] = [
  {
    id: "chapel-model",
    title: "Pirates of Penzance",
    medium: "Set Model",
    category: "set",
    aspect: "4/5",
    images: [
      img("img-9577", 3183, 2435, "Scale model of a chapel interior with pews and a stained-glass window, lit in magenta"),
      img("photo-2026-11-12-10-33-52-am", 3363, 2354, "The same chapel model in warm light, with a painted sky backdrop"),
    ],
    sourceFile: "IMG_9577.HEIC, Photo 2026-11-12 10.33.52 AM.heic",
  },
  {
    id: "television-shop",
    title: "Television Shop",
    medium: "Set Model",
    category: "set",
    aspect: "16/10",
    images: [img("img-9403", 4032, 3024, "Set model of a storefront labelled Television Shop, lit in violet and pink")],
    sourceFile: "IMG_9403.HEIC",
  },
  {
    id: "dragon-head",
    title: "Dragon Head",
    category: "set",
    aspect: "1/1",
    images: [img("img-5356", 4032, 3024, "A large red cardboard dragon head with white teeth and a yellow eye")],
    sourceFile: "IMG_5356.HEIC",
  },
  {
    id: "spiral-stair",
    title: "The Angel that Troubled the Waters",
    medium: "Set Design",
    category: "set",
    aspect: "16/10",
    images: [img("img-6861", 763, 580, "Digital rendering of a tiled tower room with a white staircase rising from a pool of water")],
    sourceFile: "IMG_6861.PNG",
  },
  {
    id: "deer",
    title: "Self-Portrait with Deer",
    category: "painting",
    aspect: "4/5",
    images: [img("deer", 2689, 3770, "Painted portrait of a young man in orange tones holding a fawn")],
    sourceFile: "Deer.jpeg",
  },
  {
    id: "two-deer",
    title: "Tired Dissonance",
    category: "mixed",
    aspect: "16/10",
    images: [img("two-deer", 4030, 2955, "Painting of an orange deer and a blue deer touching noses, antlers entwined")],
    sourceFile: "two deer.jpg",
  },
  {
    id: "manufactured-kill",
    title: "Manufactured Kill",
    category: "painting",
    aspect: "1/1",
    images: [img("manufactured-kill", 4632, 3697, "Grey painting of a hanging figure with a blue rope and a yellow bow")],
    sourceFile: "Manufactured Kill.jpg",
  },
  {
    id: "self-portrait",
    title: "Self-Portrait",
    category: "mixed",
    aspect: "16/10",
    images: [img("eliza", 3789, 2841, "Collaged self-portrait with a polaroid eye, film-strip border and blue paper shards")],
    sourceFile: "Eliza.jpg",
  },
  {
    id: "lambs",
    title: "Two Headed Lamb",
    category: "mixed",
    aspect: "1/1",
    images: [
      img("lambs", 977, 1013, "Wall relief of grey lambs with orange flames"),
      img("lamb-gallery", 1665, 1143, "The lamb relief installed on a gallery wall"),
    ],
    sourceFile: "lambs.jpg, Lamb Gallery.jpg",
  },
  {
    id: "lamb-head",
    title: "Lamb Head",
    category: "set",
    aspect: "1/1",
    images: [img("lamb-head", 5712, 4284, "Sculpted lamb head made of woven grey and black paper strips")],
    sourceFile: "Lamb Head.jpeg",
  },
  {
    id: "lamby",
    title: "Lamby",
    category: "painting",
    aspect: "16/10",
    images: [img("lamby", 2474, 1250, "Two framed illustrations of a lamb, one pale blue and one orange")],
    sourceFile: "lamby.jpg",
  },
  {
    id: "starlings",
    title: "Starlings",
    category: "mixed",
    aspect: "16/10",
    images: [img("starling", 5012, 2177, "Two speckled starling heads facing each other, beaks almost touching")],
    sourceFile: "starling.jpg",
  },
  {
    id: "owl",
    title: "Owl",
    category: "mixed",
    aspect: "4/5",
    images: [img("owl-print", 2307, 3014, "Black and white linocut of an owl with moth-like wings under a crescent moon")],
    sourceFile: "Owl Print.jpeg",
  },
  {
    id: "loi7",
    title: "Restrained Balance",
    category: "mixed",
    aspect: "16/10",
    images: [img("loi7", 2602, 1007, "A snarling wolf head emerging from flames toward a human hand")],
    sourceFile: "LOI7.JPG",
  },
  {
    id: "portrait-study-i",
    title: "In Circles",
    category: "mixed",
    aspect: "4/5",
    images: [img("img-0977", 1080, 1620, "Long-exposure portrait of a woman with a motion-blurred hand")],
    sourceFile: "IMG_0977.JPG",
  },
  {
    id: "portrait-study-ii",
    title: "Portrait Study II",
    category: "mixed",
    aspect: "1/1",
    images: [img("img-0979", 948, 816, "A figure reflected in a round mirror held among metal studio fixtures")],
    sourceFile: "IMG_0979.JPG",
  },
  // ---- Video: these look like lighting / stage design for live concerts. GUESS.
  {
    id: "billie-eilish-set",
    title: "L’Amour De Ma Vie",
    medium: "Lighting Design",
    category: "video",
    aspect: "16/10",
    images: [],
    video: { src: "/media/video/billie-eilish.mp4", poster: "/media/video/billie-eilish-poster.jpg", w: 1280, h: 720 },
    sourceFile: "Billie Eilish US.mp4",
  },
  {
    id: "furious-set",
    title: "Furious",
    medium: "Lighting Design",
    category: "video",
    aspect: "16/10",
    images: [],
    video: { src: "/media/video/furious.mp4", poster: "/media/video/furious-poster.jpg", w: 1280, h: 720 },
    sourceFile: "Furious US.mp4",
  },
  {
    id: "concert-silhouettes",
    title: "On a Clear Day",
    medium: "Lighting Design",
    category: "video",
    aspect: "16/10",
    images: [],
    video: { src: "/media/video/img-5781.mp4", poster: "/media/video/img-5781-poster.jpg", w: 1280, h: 720 },
    sourceFile: "IMG_5781.MOV",
  },
  {
    id: "mannequins",
    title: "Teddy Picker",
    medium: "Lighting Design",
    category: "video",
    aspect: "16/10",
    images: [],
    video: { src: "/media/video/screen-recording.mp4", poster: "/media/video/screen-recording-poster.jpg", w: 1566, h: 720 },
    sourceFile: "ScreenRecording_08-07-2026 22-24-59_1.mp4",
  },
];

