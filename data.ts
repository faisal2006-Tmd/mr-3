export const BRAND = {
  name: 'MR SHOOTS', tagline: 'CAPTURE YOUR MEMORIES.', location: 'ANANTAPUR | INDIA',
  instagram: 'https://www.instagram.com/mynuu.___/', handle: '@mynuu.___',
  whatsapp: 'https://wa.me/916302311157', phone: '+91 63023 11157',
}
// Drop your compressed MP4s into /public/media with these names (or edit paths).
export const SCENES = [
  { id: 'wedding', title: 'Weddings', copy: 'Every vow, every glance, held in slow motion.', src: '/media/wedding.mp4' },
  { id: 'drone', title: 'Drone', copy: 'The celebration, seen from above.', src: '/media/drone.mp4' },
  { id: 'iphone', title: 'Shot on iPhone', copy: 'Cinematic reels, made to be shared.', src: '/media/iphone.mp4' },
  { id: 'events', title: 'Events', copy: 'Birthdays and gatherings, caught as they happen.', src: '/media/events.mp4' },
]
export const CATEGORIES = ['Weddings', 'Drone', 'Events', 'Cinematic Reels', 'Special Moments'] as const
export type Cat = typeof CATEGORIES[number]
export const PROJECTS: { title: string; cat: Cat; src: string }[] = [
  { title: 'Haldi to Pheras', cat: 'Weddings', src: '/media/p-wedding-1.mp4' },
  { title: 'Couple Portraits', cat: 'Weddings', src: '/media/p-wedding-2.mp4' },
  { title: 'Venue From Above', cat: 'Drone', src: '/media/p-drone-1.mp4' },
  { title: 'Birthday Night', cat: 'Events', src: '/media/p-event-1.mp4' },
  { title: 'Reel: First Look', cat: 'Cinematic Reels', src: '/media/p-reel-1.mp4' },
  { title: 'The Little Things', cat: 'Special Moments', src: '/media/p-moment-1.mp4' },
]
