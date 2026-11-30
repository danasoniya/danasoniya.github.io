/* Works. One entry per Figma Desktop, in the order they sit on the canvas (left to right).
     id     page address: project.html?p=<id>; the photos for it are in projects-data.js
     title  as written in her Figma caption
     year   left column of the Works list; leave "" if unknown
     tags   right column of the Works list; leave "" if none
     img    first photo of that Desktop, shown full-screen on hover in the Works list
     pos    optional crop focus for that photo, e.g. "50% 30%" keeps the upper part
     text   the narrative, from her Figma caption (shown first on the project page)
     info   the lines after the narrative in her caption: date, camera, place
   Titles and right-hand words follow her list of 30 Nov ("Chemical dyeing - Mangalgiri", "Farewell- Home", ...);
   Beforemath and Bezawada Bazar were not in that list and follow the same pattern. Narratives are copied as she wrote them. */

const WORKS = [
  { id: "d12", desk: "Desktop 12", title: "Chemical dyeing", year: "2026", tags: "Mangalagiri", img: "img/work/d12.jpg",
    text: "Mangalagiri, in Andhra Pradesh, is known for its handloom cotton. Before the yarn reaches the loom, it has to be dyed. These photographs follow the men who do this work with chemical dyes. Soaked yarn is heavy, and each step puts the weight on their arms, hands and backs. They lift the wet hanks, dip them, turn them and wring them out by hand, then start again. This series looks at the work it takes to put it there.",
    info: ["October 2026", "Shot on SONY A7iv"] },

  { id: "d02", desk: "Desktop 2", title: "Farewell", year: "2022", tags: "Home", img: "img/work/d02.jpg",
    text: "These six photographs were the only images taken on the day of my grandfather's funeral in 2022. Looking at them later, I realised how much human feeling and connection an image can hold. Holding on to grief felt like my last connection to him, and I don't ever want to let it go",
    info: ["October 2022", "Shot on android phone"] },

  { id: "d09", desk: "Desktop 9", title: "Kondapally", year: "2025", tags: "Toy Making", img: "img/work/d09.jpg",
    text: "This series documents toy making in Kondapalli, a place near Vijayawada in Andhra Pradesh that is closely tied to this craft. It follows the carving, assembling and painting of the wooden toys, with a focus on their bright colours and fine details. Many of the pieces are small enough to sit in your palm, yet their faces, clothes and ornaments are carefully painted by hand.",
    info: ["October 2025", "Shot on CANON 200D"] },

  { id: "d05", desk: "Desktop 5", title: "Somewhere around", year: "2025 – 2026", tags: "Travelogue", img: "img/work/d05.jpg", pos: "50% 80%",
    text: "Somewhere around",
    info: [] },

  { id: "d15", desk: "Desktop 15", title: "Wedding", year: "2025", tags: "Home", img: "img/work/d15.jpg", pos: "0% 0%",
    text: "First attempt on analogue camera, capturing few moments from own sisters wedding.",
    info: ["July 2025", "Shot on MINOLTA70"] },

  { id: "d04", desk: "Desktop 4", title: "Mutka", year: "2026", tags: "Creative direction", img: "img/work/d04.jpg",
    text: "Creative direction and product photography for Mutka, a Tussar woven design project by Alma Rachel Ipe, Amrit Parayangattil and Ima PS. Through these photographs, I focus on the fabric's texture, weave, natural character and the way it falls and catches light. The Tussar silk is produced locally in Chintur, Andhra Pradesh. The handwoven fabric was designed to be technically accessible to the artisans who produce the silk. A parallel winding technique gradually blends gendle cotton into pure Tussar, and the fabric finally takes shape as a zero-waste garment.",
    info: ["February 2026", "Shot on CANON 200D"] },

  { id: "d01", desk: "Desktop 1", title: "Pedana", year: "2026", tags: "Block Printing", img: "img/work/d01.jpg",
    text: "A look at natural dye block printing in Pedana, Andhra Pradesh. From carved blocks and dye vats to cloth drying in the open, these photographs follow a glimpse into the process and the daily lives of people behind it, with attention to the hands, tools and everyday rhythm of the work",
    info: ["march 2026", "Shot on NIKON D7200"] },

  { id: "d06", desk: "Desktop 6", title: "Sankranti", year: "2026", tags: "Cockfight", img: "img/work/d06.jpg", pos: "50% 8%",
    text: "Sankranti, the harvest festival, is among the most important celebrations in Andhra Pradesh, a time for homecomings, food and village gatherings. In parts of the state, especially the Godavari districts, cockfights (kodi pandelu) have long been part of the season, although they are disputed and legally restricted, It is legal during the three days of Sankranti. This series documents these massive gatherings, following the roosters, their owners and capturing the crowd, the tension in and around the ring. I was able to attend with the help of Jeevan anna, who was also a participant.",
    info: ["Sankranti, January 2026", "Shot on NIKON COOLPIX A900"] },

  { id: "d14", desk: "Desktop 14", title: "Beforemath", year: "2026", tags: "Cockfight", img: "img/work/d14.jpg",
    text: "them being prepared for the arena, months before Sankranti. Baby roosters. Inside farm of a well known trainer",
    info: ["Gudiwada , AP", "August 2026", "Shot on CANON 200D"] },

  { id: "d11", desk: "Desktop 11", title: "Bezawada Bazar", year: "2026", tags: "Markets", img: "img/work/d11.jpg",
    text: "Exploring the busy markets of Vijayawada and their vibrance, through the colors, the crowds and the everyday lives that keep them moving.",
    info: ["Vijayawada", "September 2026", "Shot on SONY A7iv"] },

  { id: "d03", desk: "Desktop 3", title: "Portraits", year: "2024 – 2026", tags: "", img: "img/work/d03.jpg", pos: "50% 28%",
    text: "Friends at different points of their lives",
    info: [] },

  { id: "d08", desk: "Desktop 8", title: "Looms", year: "", tags: "", img: "img/work/d08.jpg",
    text: "",
    info: [] },

  { id: "d07", desk: "Desktop 7", title: "Erosion", year: "2025", tags: "Creative direction", img: "img/work/d07.jpg",
    text: "Creative Direction and Photography for Erosion, an apparel collection by Nedhvaid. Designed as part of his 4th year project, the collection explores different techniques on denim to build its own style. Through these photographs, I focus on the textures, surface details and silhouettes of the collection.",
    info: ["November 2025", "Shot on CANON 200D"] },
];
