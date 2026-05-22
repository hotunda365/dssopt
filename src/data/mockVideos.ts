export type VideoItem = {
  id: string
  title: string
  creator: string
  description: string
  duration: string
  views: string
  tags: string[]
  tone: 'Warm' | 'Neutral' | 'Punchy'
}

export const mockVideos: VideoItem[] = [
  {
    id: 'v-001',
    title: 'Product Teaser: Edge Launch',
    creator: 'Studio North',
    description:
      'Fast pacing teaser with strong contrast and punch transitions for launch week.',
    duration: '02:34',
    views: '14.2K',
    tags: ['Launch', 'Promo'],
    tone: 'Punchy',
  },
  {
    id: 'v-002',
    title: 'Customer Story Reel',
    creator: 'Motion Lane',
    description:
      'Narrative cut with interview rhythm and softer color grading for trust tone.',
    duration: '04:11',
    views: '9.8K',
    tags: ['Story', 'Interview'],
    tone: 'Warm',
  },
  {
    id: 'v-003',
    title: 'Dashboard Walkthrough',
    creator: 'Pixel Team',
    description:
      'Interface-focused tutorial with zoom callouts and direct action pointers.',
    duration: '06:40',
    views: '25.4K',
    tags: ['Tutorial', 'Product'],
    tone: 'Neutral',
  },
  {
    id: 'v-004',
    title: 'Event Recap 2026',
    creator: 'Frame Capsule',
    description:
      'Cinematic recap with ambient cuts, crowd shots, and headline overlays.',
    duration: '03:28',
    views: '11.1K',
    tags: ['Event', 'Story'],
    tone: 'Warm',
  },
  {
    id: 'v-005',
    title: 'Feature Breakdown: Batch Export',
    creator: 'Studio North',
    description:
      'Step-by-step explanation of export flow optimized for onboarding campaigns.',
    duration: '05:03',
    views: '6.7K',
    tags: ['Tutorial', 'Launch'],
    tone: 'Neutral',
  },
  {
    id: 'v-006',
    title: 'Brand Film Cutdown',
    creator: 'Motion Lane',
    description:
      'Short dramatic sequence with layered typography and high energy sound bed.',
    duration: '01:49',
    views: '31.9K',
    tags: ['Promo', 'Event'],
    tone: 'Punchy',
  },
]
