/* ==========================================================
   PROJECTS DATA  -  EDIT YOUR PORTFOLIO HERE
   Each project is one block. To add a project: copy a block,
   put your image in assets/projects/ and change the fields.
   category must be one of: poster, brochure, cv, logo, social
   Set placeholder: false once the image is your real work.
   ========================================================== */
window.PROJECTS = [
  {
    title: "Vision - Art Exhibition Poster",
    category: "poster",
    description: "A luxury exhibition poster with a bold serif title, warm gold tones and a dramatic portrait.",
    tools: "Adobe Photoshop",
    image: "assets/projects/vision-poster.jpg",
    alt: "Vision art exhibition poster with a gold serif title and a portrait holding a flower",
    placeholder: false
  },
  {
    title: "Classic Mojito - Beverage Poster",
    category: "poster",
    description: "A fresh product poster built around splashing water, ice, lime and mint.",
    tools: "Adobe Photoshop",
    image: "assets/projects/mojito-poster.jpg",
    alt: "Classic Mojito poster with a glass, ice cubes, lime slices and mint leaves",
    placeholder: false
  },
  {
    title: "New Arrival Sneakers - Social Ad",
    category: "social",
    description: "A square social media promotion with a strong offer badge and a clear order button.",
    tools: "Adobe Photoshop",
    image: "assets/projects/sneakers-poster.jpg",
    alt: "New Arrival Sneakers social media ad with white sneakers on a dark blue background",
    placeholder: false
  },
  {
    title: "Brochure Design",
    category: "brochure",
    description: "Replace this sample with your own brochure layout.",
    tools: "Adobe Illustrator, Adobe Photoshop",
    image: "assets/projects/brochure.svg",
    alt: "Sample placeholder for a brochure design",
    placeholder: true
  },
  {
    title: "CV / Resume Design",
    category: "cv",
    description: "Replace this sample with your own CV or resume design.",
    tools: "Microsoft Word, Adobe Illustrator",
    image: "assets/projects/cv.svg",
    alt: "Sample placeholder for a CV design",
    placeholder: true
  },
  {
    title: "Logo & Branding",
    category: "logo",
    description: "Replace this sample with your own logo or brand identity work.",
    tools: "Adobe Illustrator",
    image: "assets/projects/logo.svg",
    alt: "Sample placeholder for a logo design",
    placeholder: true
  }
];
// Filter buttons shown on the site (key must match a category above)
window.CATEGORIES = [
  ["all","All"],["poster","Poster Design"],["brochure","Brochure Design"],
  ["cv","CV / Resume"],["logo","Logo & Branding"],["social","Social Media"]
];
