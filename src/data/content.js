const getAssetUrl = (path) => {
  return `${import.meta.env.BASE_URL}${path}`;
};

export const profile = {
  name: "RJ",
  githubHandle: "RJ-06",
  itchHandle: "lanzalot",
  github: "https://github.com/RJ-06",
  itch: "https://lanzalot.itch.io/",
  goodreads: "https://www.goodreads.com/user/show/188364003-rahul-j",
  linkedin: "https://www.linkedin.com/in/rahul-jogadhenu-3037b2203/",
  avatar: getAssetUrl("assets/lanzalot_logo.png"),
};

export const pinnedRepos = [
  {
    name: "Fiat-Ludum-2026",
    owner: "RJ-06",
    url: "https://github.com/RJ-06/Fiat-Ludum-2026",
    language: "C#",
    blurb:
      "Unity project made for UCLA Fiat Ludum 2026 where it won Best Gameplay — To the Ends of the Earth.",
  },
  {
    name: "ai-tour-guide-cs35l-project",
    owner: "JCVillanova",
    url: "https://github.com/JCVillanova/ai-tour-guide-cs35l-project",
    language: "TypeScript",
    blurb: "CS35L project",
  },
  {
    name: "CouchPotatoes",
    owner: "RJ-06",
    url: "https://github.com/RJ-06/CouchPotatoes",
    language: "C#",
    blurb:
      "Student Run Studios local multiplayer — coleads Josh and Rahul.",
  },
  {
    name: "VerilogBreakout",
    owner: "Heborine",
    url: "https://github.com/Heborine/VerilogBreakout",
    language: "Verilog",
    blurb: "FPGA Breakout implemented in Verilog.",
  },
];

export const softwareProjects = [
  {
    title: "Cross Movement Disorders Lab",
    tags: ["Unity", "Unreal Engine", "VR", "C#"],
    repo: "private repository",
    description:
      " Unity and Unreal Engine based VR simulations used for clinical studies on freezingof gait in Parkinson’s disease patients, controlled testing and data collection. I've worked on building simulations, implementing connectivity with lab equipment, creating Unity editor tooling, debugging and developing complex npc AI systems in Unreal, and more."
  },
  {
    title: "Agentic Memory Security Harness",
    tags: ["Python", "LLMs", "A-Mem", "Prompt Injection", "Security"],
    repo: getAssetUrl("assets/Final_Project_Report.pdf"),
    repoLabel: "View project report",
    description:
      "Built an instrumented A-Mem-style harness to test prompt-injection attacks against agentic memory systems. I designed the Invariant #2 defense, which protects against denial-of-wallet attacks from recursive memory updates through atomic writes, bounded LLM call limits, and cycle detection. The defense kept memory unchanged during attacks, stopped recursive calls, and reduced memory-write attempts in attacks by 75%.",
  },
  {
    title: "Amblr — CS35L",
    tags: ["TypeScript", "React Native", "Expo", "Gemini", "Google Maps"],
    repo: "https://github.com/JCVillanova/ai-tour-guide-cs35l-project",
    extraLinks: [
      {
        label: "Presentation / demo",
        href: "https://docs.google.com/presentation/d/1l7gn0csWJ4jAGzpuT3A7S7yaNt5S-Y4JP0AOrlOCV8Y/edit?usp=sharing",
      },
    ],
    description:
      "UCLA CS35L group project. Amblr is a mobile tour-guide app that pairs Gemini with the Google Maps API: search a destination, generate a walking route, and hear descriptions of places along the way. Explore mode talks about nearby spots from your current location, and lets you plan a trip around nearby areas. Our account system allows users to view their favorite locations and routes, and keep them saved to look at later.",
  },
  {
    title: "A Walk in the Park",
    tags: ["JavaScript", "Three.js", "WebGL", "GLSL", "Procedural Generation"],
    repo: "https://a-walk-in-the-park.vercel.app/",
    repoLabel: "Play game",
    extraLinks: [
      {
        label: "Project presentation",
        href: "https://docs.google.com/presentation/d/1wRTQPLbyuOdlktdeW1nsWXvrOXCVfRCM-kZYg9DHsss/edit?usp=sharing",
      },
      {
        label: "Technical video",
        href: "https://www.youtube.com/watch?v=vIulVSS5VLg",
      },
    ],
    description:
      "A cozy Three.js photography game built for CS174A: Computer Graphics. Take pictures of a series of objects and animals to complete tasks, frame the perfect shot, apply full-screen filters, and explore a procedurally generated park with varied terrain, shadows, collisions, and a water shader.",
  },
  {
    title: "Verilog Breakout",
    tags: ["Verilog", "FPGA"],
    repo: "https://github.com/Heborine/VerilogBreakout",
    extraLinks: [
      {
        label: "Video demo",
        href: "https://drive.google.com/file/d/1VDZtaPM24wZ9t85p9xrQ-Y1U0E3wx9Ud/view?usp=sharing",
      },
    ],
    description:
      "Hardware implementation of Breakout in Verilog, targeting a Basys 3 FPGA board (VGA output and seven-segment display). All game logic, including rendering, physics, and clock synchronization was made by us.",
  },
];

export const itchGames = [
  {
    title: "U.F.Zoo",
    embedId: "",
    image: getAssetUrl("assets/UFZoo_Insta_PFP.png"),
    imageClassName: "ufzoo-logo",
    url: "",
    tags: ["Unity"],
    extraLinks: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/uclaacmstudioblack/"
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/@ACMStudioCloudyCritters/shorts"
      },
    ],
    role: "Game Director, Programming",
    description:
      "Made by ACM Studios: Studio Black Belts, Releasing on Steam in 2027 with over 40,000 views across social media. U.F.Zoo is a roguelike zoo tycoon game, where you build islands full of animal exhibits. Each one synergizes with others around it, to score more and more points akin to Balatro! I'm serving as the game director for this project, and work cross functionally to make many core game design decisions. I also do significant programming work on the project, including on the events system, save systems, and designing code architecture."
  },
  {
    title: "To the Ends of the Earth",
    embedId: "4474699",
    url: "https://vlad-the-inhaler.itch.io/to-the-ends-of-the-earth",
    extraLinks: [
      {
        label: "GitHub repo",
        href: "https://github.com/RJ-06/Fiat-Ludum-2026"
      },
    ],
    role: "Programming",
    description:
      "Made for Fiat Ludum 2026, where it won Best Gameplay!. Recruit, raid, and sail in this overcooked inspired 3d pirate ship game to prove the earth is flat. I did a lot of the gameplay programming, including the boss fight and fishing minigame.",
  },

  {
    title: "Smithing Game",
    embedId: "5192252",
    url: "https://0megq.itch.io/smithing-game",
    extraLinks: [
      {
        label: "Ludum Dare page",
        href: "https://ldjam.com/events/ludum-dare/60/smithing-game",
      },
    ],
    role: "Programming",
    description:
      "Made for Ludum Dare 60, theme \"Old Tech\". Smithing Game is a 3D smithing game about making models with rudimentary tools based on a prompt. I focused specifically on the online functionality: a Supabase integration in Unity that stores and loads 3D models and prompts, and a gallery and voting system where players can see other models and vote on whether they successfully achieved the prompt.",
  },
  
  {
    title: "SSH: a game about securing shells",
    embedId: "4881940",
    url: "https://candidaries.itch.io/ssh-a-game-about-securing-shells",
    extraLinks: [
      {
        label: "GitHub repo",
        href: "https://github.com/Destroh33/ClubClubJamJam"
      },
    ],
    role: "Programming",
    description:
      "Made for the Club Club Jam Jam, SSH is a coding-based Sokoban puzzle about housing hermit crabs. Write code to give the different crabs different instructions, and upload different code to different crabs!. I worked on the programming parser, and designed many of the levels.",
  },
  {
    title: "Couch Potatoes",
    embedId: "4553410",
    url: "https://justanothermusician7.itch.io/couch-potatoes",
    extraLinks: [
      {
        label: "GitHub repo",
        href: "https://github.com/RJ-06/CouchPotatoes"
      },
    ],
    role: "Co-lead",
    description:
      "Made for ACM Studio Student Run Studios 2024-2025. Local multiplayer couch vs. game of hot potato. Play across multiple stages and use multiple powerups to be the last one standing! I was a team lead for this game, and did significant programming and powerup design.",
  }
];

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Me" },
  { to: "/resume", label: "Resume" },
  { to: "/games", label: "Game Dev" },
  { to: "/software", label: "Software" },
  // { to: "/other", label: "Other" },
];
