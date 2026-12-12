export const PROJECT_CARDS = [
  {
    id: 'procedural-generation',
    title: 'Procedural City',
    description: 'Tooling to build a city',
    imagePath: 'assets/Images/Projects/ProceduralArt.png',
    route: 'projects/procedural-generation'
  },
  {
    id: 'procedural-planets',
    title: 'Planets Generator',
    description: 'Procedural mesh generator',
    imagePath: 'assets/Images/Projects/sun-cropped.png',
    route: 'projects/procedural-planets'
  },
  {
    id: 'the-miller',
    title: 'The Miller',
    description: 'Horror game',
    imagePath: 'assets/Images/Projects/Miller.png',
    route: 'projects/the-miller'
  },
  {
    id: 'file-watcher',
    title: 'C++ File Watcher',
    description: 'Action system based on file names',
    imagePath: '/assets/Images/Projects/watched-files.png',
    route: 'projects/file-watcher'
  },
  {
    id: 'front-end',
    title: 'Vue Front End',
    description: 'Vue.js, VUEx, mobile/desktop responsive design',
    imagePath: 'assets/Images/Projects/VUEX.png',
    route: 'projects/front-end'
  },
  {
    id: 'internship-tible',
    title: 'Internship at Tible',
    description: 'Angular, TypeScript, dashboard application',
    imagePath: 'assets/Images/Projects/Internship.png',
    route: 'projects/internship-tible'
  },
  {
    id: 'networking',
    title: 'Networking',
    description: 'C# Tcp client, server authoritative, heartbeats',
    imagePath: '/assets/Images/Projects/Networking.png',
    route: 'projects/networking'
  },
  {
    id: 'cpp-projects',
    title: "C++ Projects",
    description: 'Rendering, input-output, terrain generation',
    imagePath: 'assets/Images/Projects/Rendering.png',
    route: 'projects/cpp-projects'
  },
  {
    id: 'ball-blaze',
    title: 'Ball Blaze',
    description: '2DPhysics, prefab system, level builder',
    imagePath: '/assets/Images/Projects/posterFinal.png',
    route: 'projects/ball-blaze'
  },
  {
    id: 'proposals',
    title: 'Proposals Please',
    description: 'Educational game with a pixelated look',
    imagePath: '/assets/Images/Projects/Proposals.png',
    route: 'projects/proposals-please'
  },
  {
    id: 'lacul-linistii',
    title: 'Business website',
    description: 'A website for a real world restaurant. Astro, Cloudflare',
    imagePath: '/assets/Images/Projects/LaculLinistii.png',
    route: 'projects/lacul-linistii'
  }
] as const;

export type ProjectId = (typeof PROJECT_CARDS)[number]['id'];