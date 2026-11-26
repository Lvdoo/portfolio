/* =============================================================
   SIDE PROJECTS - donnees
   Pour ajouter un projet, ajouter simplement un objet a ce tableau.
   Champs :
   - id          : identifiant unique (string)
   - name        : nom du projet
   - description : description courte
   - tech        : tableau de technologies (tags)
   - github      : lien GitHub (optionnel, null si absent)
   - demo        : lien demo (optionnel, null si absent)
   - media       : tableau de medias (voir ci-dessous)
       { type: "image", src, alt }                    -> photo / capture
       { type: "video", src, poster, alt }            ->video (poster = miniature)
   - image       : raccourci pour un projet a une seule image (optionnel)
   ============================================================= */
const SIDE_PROJECTS = [
  {
    id: "creatruck",
    name: "CreaTruck",
    description:
      "CreaTruck is a team project combining 3D modeling, electronics and physical prototyping. Inspired by Tesla's Cybertruck, we designed and built a small remote-controlled vehicle. We reused a PCB previously developed during an electronics course to control the vehicle's forward and backward movement, as well as its LED headlights. This project allowed us to combine digital design, hardware integration and hands-on manufacturing.",
    tech: ["3D Modeling", "Prototyping", "PCB Reuse", "LED Control"],
    github: null,
    demo: null,
    media: [
      { type: "image", src: "assets_sideprojects/truck-car.jpg", alt: "CreaTruck prototype vehicle" },
      { type: "image", src: "assets_sideprojects/truck-build.jpg", alt: "CreaTruck build process" },
      { type: "image", src: "assets_sideprojects/truck-board.jpg", alt: "CreaTruck electronics board" },
      {
        type: "video",
        src: "assets_sideprojects/creatruck-prototype.mp4",
        poster: "assets_sideprojects/truck-car.jpg",
        alt: "CreaTruck prototype demo",
      },
    ],
  },
  {
    id: "video-signal-manipulation",
    name: "Video Signal Manipulation",
    description:
      "Video Signal Manipulation is an experimental project exploring how video signals can be physically altered through hardware. Using a Raspberry Pi and a custom electronic circuit, we manipulated the electrical signal transmitted between a video source and a display. The project allowed us to explore the relationship between electronics and visual output, going beyond conventional software-based image editing.",
    tech: ["Raspberry Pi", "Custom Circuit", "Electronics", "Signal Processing"],
    github: null,
    demo: null,
    media: [
      { type: "image", src: "assets_sideprojects/signal-screen.jpg", alt: "Manipulated video signal on screen" },
      { type: "image", src: "assets_sideprojects/signal-board.jpg", alt: "Custom circuit board for the video signal experiment" },
      {
        type: "video",
        src: "assets_sideprojects/video-effect-signal.mp4",
        poster: "assets_sideprojects/signal-screen.jpg",
        alt: "Video signal manipulation demo",
      },
    ],
  },
  {
    id: "type-your-number",
    name: "Type Your Number",
    description:
      "A playful experiment exploring computer vision and unconventional human-computer interaction. The goal was to make entering a university phone number as complicated as possible. We experimented with two unusual interaction methods: recording animal sounds and building human pyramids to represent the digits of a phone number. Through these evolving concepts, we explored creative ways of combining technology, physical interaction and teamwork.",
    tech: ["Computer Vision", "Web", "Interaction", "Experiment"],
    github: null,
    demo: null,
    media: [
      { type: "image", src: "assets_sideprojects/animal-display.jpg", alt: "Type Your Number segment display" },
      { type: "image", src: "assets_sideprojects/human-pyramid.jpg", alt: "Human pyramid photo" },
    ],
  },
];
