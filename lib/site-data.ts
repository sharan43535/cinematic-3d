export const EVENT = {
  name: 'IMAGINE X',
  tagline: 'Imagine Your Future',
  description:
    'A premium Ideathon where interdisciplinary teams turn bold ideas into reality — guided by mentors and driven by a shared vision of tomorrow.',
  // Countdown target — 60 days from now, fixed at build-ish time.
  date: 'August 12, 2026',
  time: '10:00 AM IST',
  venue: 'SRM TRP Engineering College',
  duration: 'Single Day',
  teamSize: '2–4 Members',
  registrationStatus: 'Open Now',
  entryFee: 'Free — ₹100 only if shortlisted',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'statistics', label: 'Prizes' },
  { id: 'details', label: 'Details' },
  { id: 'registration', label: 'Registration' },
  { id: 'domains', label: 'Domains' },
  { id: 'coordinators', label: 'Coordinators' },
]

export const FEATURES = [
  {
    title: 'Discover Cutting-Edge Innovations',
    description:
      'Explore fresh ideas and emerging technology shaping the next wave of innovation.',
  },
  {
    title: 'Network with Industry Leaders',
    description:
      'Connect with experienced professionals and mentors who guide your team through ideation, prototyping, and pitch.',
  },
  {
    title: 'Experience Live Demos & Workshops',
    description:
      'Get hands-on with live demonstrations and workshops that turn ideas into working solutions.',
  },
]

export const STATS = [
  { value: 4000, suffix: '+', prefix: '₹', label: 'Prize Pool' },
  { value: 3, suffix: '', prefix: '', label: 'Winning Teams' },
  { value: 2000, suffix: '', prefix: '₹', label: '1st Prize' },
  { value: 100, suffix: '', prefix: '₹', label: 'Shortlist Fee' },
]

export const PRIZES = [
  { place: '1st Place', amount: '₹2,000' },
  { place: '2nd Place', amount: '₹1,500' },
  { place: '3rd Place', amount: '₹1,000' },
]

export const REGISTRATION = [
  { label: 'Team Size', value: EVENT.teamSize },
  { label: 'Registration Status', value: EVENT.registrationStatus, badge: true },
  { label: 'Event Duration', value: EVENT.duration },
  { label: 'Entry Fee', value: EVENT.entryFee },
]

export const COORDINATORS = [
  { name: 'Vignesh N', role: 'Student Coordinator', phone: '+91 79049 48904' },
  { name: 'Srijan Santhosh', role: 'Student Coordinator', phone: '+91 87541 86474' },
  { name: 'Sujitha M', role: 'Student Coordinator', phone: '+91 90926 83141' },
]

export const SPLINE_HERO = 'https://prod.spline.design/g69PRzlzG4HuftCX/scene.splinecode'
export const SPLINE_ABOUT = 'https://prod.spline.design/fJANo-JH8uLCXr9D/scene.splinecode'
