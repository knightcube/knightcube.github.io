/**
 * Central Freelance Portfolio Data (Video Editing & 3D Visuals)
 * --------------------------------------------------------------
 * Replace the sample entries below with your actual projects:
 * 1. Replace `thumbnail` with a local path (e.g. "/images/work/my-edit.jpg") or hosted URL.
 *    Leave `thumbnail` as null to show the clean placeholder frame.
 * 2. Add `videoUrl` (YouTube embed URL, Vimeo embed URL, or direct .mp4 path) to enable playback.
 * 3. Set `isPlaceholder: false` once you add your real project media.
 */

export const VIDEO_CATEGORIES = [
  'All',
  'Personal Storytelling',
  'Gaming Videos',
  '3D Animations',
  'Short-form',
];

export const videoEditingProjects = [
  {
    id: 'what-do-i-actually-do',
    title: 'What do I actually do?',
    category: 'Personal Storytelling',
    formatLabel: 'EDITING · STORYTELLING',
    description:
      'A personal storytelling style edit with my own script, narration, recorded footages and ai generated motion graphics.',
    tools: ['Filmora', 'Google Flow'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=t2EVWv15KRA',
    orientation: 'landscape',
    platform: 'YouTube',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'melody-visualizer-interstellar-music',
    title: '3D Melody Visualizer',
    category: '3D Animations',
    formatLabel: '3D · LIGHTING · ANIMATION · Sound Design',
    description:
      'The visuals were made in Blender. The music was created in FL Studio.',
    tools: ['Blender', 'FL Studio'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=Ems8ouOxMAc',
    orientation: 'landscape',
    platform: 'YouTube',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'blender-simulation-edits',
    title: '3D Simulations',
    category: '3D Animations',
    formatLabel: '3D · ANIMATION · Sound Design',
    description:
      'The 3D visuals were made in Blender. Some sounds were created using Foley techniques and the customized in FL Studio.',
    tools: ['Blender', 'FL Studio'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=gxRjOl5rtuE',
    featured: false,
    orientation: 'landscape  ',
    platform: 'YouTube',
    isPlaceholder: false,
  },
  {
    id: 'vr-360-balls-dropping',
    title: '5000 Balls Dropping',
    category: '3D Animations',
    formatLabel: '360 · Animation · 3D Modelling ',
    description:
      'A 360 degree VR experience. You sit in an interrogation room and 5000 balls drop around you. The environment was made in Blender.',
    tools: ['Sound Design', 'Blender'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=-ZzSWfAql4w',
    orientation: 'landscape',
    platform: 'YouTube',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'google-io19-travel-video',
    title: 'Travel Edit',
    category: 'YouTube Editing',
    formatLabel: 'EDITING · PACING · GRAPHICS',
    duration: '06:40',
    description:
      'A travel video of me attending Google IO 2019 conference at San Francisco. The trip was sponsored by Google.',
    tools: ['Filmora'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=qDVdfcx-5k0',
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'gaming-tutorial-edit',
    title: 'Gaming Tutorial',
    category: 'Gaming Videos',
    formatLabel: 'Gameplay Tutorial · Video Editing · Gaming Content ',
    duration: '00:48',
    description:
      'A gameplay-focused instructional video demonstrating how to defeat a challenging boss in Phantom Blade Zero.',
    tools: ['Blender', 'DaVinci Resolve', 'Canva'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/watch?v=dr_55wqYQ10',
    featured: true,
    isPlaceholder: true,
  },
  // {
  //   id: 'commercial-promo-cut',
  //   title: 'Commercial Promo Edit',
  //   category: 'Commercials',
  //   formatLabel: 'COMMERCIAL · SOUND DESIGN',
  //   duration: '00:45',
  //   description:
  //     'Tight, conversion-focused promotional edit combining speed-ramps, crisp audio cues, and clean branding.',
  //   tools: ['DaVinci Resolve', 'Canva'],
  //   thumbnail: null,
  //   videoUrl: '',
  //   orientation: 'landscape',
  //   platform: 'Promotional',
  //   featured: false,
  //   isPlaceholder: true,
  // },
];

export const shortFormProjects = [
  {
    id: 'instagram-reel-sample',
    title: 'Melody Visualizer',
    category: 'Short-form',
    platform: 'YouTube Shorts',
    orientation: 'portrait',
    description: 'A melody visualizer made in Blender to visualize notes of any song.',
    tools: ['Blender', 'Animation'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/shorts/Xuuzo0CZLTA',
    isPlaceholder: true,
  },
  {
    id: 'vertical-promo-sample',
    title: 'Creator Content – Dynamic Short-form Edit',
    category: 'Short-form',
    platform: 'YouTube Shorts',
    orientation: 'portrait',
    description:
      'A fast-paced, visually engaging short-form video combining dynamic cuts, motion graphics, split-screen compositions, animated text and sound effects.',
    tools: ['DaVinci Resolve'],
    thumbnail: null,
    videoUrl: 'https://www.youtube.com/shorts/aZzWshxUQHg',
    isPlaceholder: true,
  },
  {
    id: 'vertical-promo-sample',
    title: 'Game Montage',
    category: 'Short-form',
    platform: 'Instagram reels',
    orientation: 'portrait',
    description:
      'A music-driven montage capturing the beautiful world of Red Dead Redemption 2.',
    tools: ['DaVinci Resolve'],
    thumbnail: null,
    videoUrl: 'https://www.instagram.com/reel/DeVe4-hhEsD/',
    isPlaceholder: true,
  },
  {
    id: 'vertical-promo-sample',
    title: 'Funny Game Moment',
    category: 'Short-form',
    platform: 'Instagram Reels',
    orientation: 'portrait',
    description:
      'A funny moment from the latest Onimusha game. Maintained comedic pacing.',
    tools: ['DaVinci Resolve', 'Sound Design'],
    thumbnail: null,
    videoUrl: 'https://www.instagram.com/reel/DeOGMw7j19u/',
    isPlaceholder: true,
  },

];

export const freelanceServices = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    summary: 'YouTube, commercials, cinematic edits, social media videos and colour grading.',
    icon: 'movie_edit',
    items: [
      'YouTube videos',
      'Commercial and promotional videos',
      'Cinematic edits',
      'Social media content',
      'Colour grading',
      'Sound design',
    ],
  },
  {
    id: '3d-motion',
    title: '3D & Motion Graphics',
    summary: '3D modelling, product visualisation, animation and motion design.',
    icon: 'view_in_ar',
    items: [
      '3D modelling',
      'Product visualisation',
      '3D animation',
      'Motion graphics',
      'Titles and transitions',
      'Visual effects',
    ],
  },
];

export const softwareStack = [
  { name: 'DaVinci Resolve', short: 'DR', color: '#38BDF8' },
  { name: 'Blender', short: 'Bl', color: '#F5792A' },
  { name: 'Filmora', short: 'Cv', color: '#00C4CC' },
  { name: 'Canva', short: 'Canva', color: '#00C4CC' },
];

// Keep legacy exports if referenced by other preserved pages
export const primaryServices = freelanceServices;
export const workflowSteps = [];
export const showreelConfig = {
  title: 'Knightcube Work',
  subtitle: 'Video Editing & 3D Visuals',
  duration: '',
  videoUrl: '',
  poster: '',
  isPlaceholder: true,
};
