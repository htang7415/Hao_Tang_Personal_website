import { Profile } from '../types';

export const profile: Profile = {
  name: "Hao Tang",
  tagline: "AI infrastructure, intelligent applications, and ML systems",
  email: "hao.max.tang@gmail.com",
  // To replace the image:
  // 1. Add your image file to your project's public folder (e.g., 'me.jpg')
  // 2. Change the line below to: avatar: "/me.jpg"
  avatar: "/me.jpg",
  social: {
    github: "https://github.com/htang7415",
    linkedin: "https://www.linkedin.com/in/hao-tang-1b9069255/",
    googleScholar: "https://scholar.google.com/citations?user=L0lvjVkAAAAJ&hl=en",
  },
  about: {
    paragraphs: [
      "I am a software engineer specializing in AI infrastructure, intelligent applications and ML systems. I hold an M.S. in Computer Sciences from UW–Madison (August 2026).",
      "I contribute upstream to vLLM and llm-d on scheduling, KV-cache, routing and autoscaling, ship products that keep AI inside hard limits on cost and trust, and have trained and evaluated generative models for research."
    ]
  }
};
