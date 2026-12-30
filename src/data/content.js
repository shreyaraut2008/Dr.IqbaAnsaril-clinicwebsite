export const CLINIC = {
  name: "Dr. Iqbal R. Ansari's",
  title: 'German Homeopathy Clinic',
  tagline: "Skin, Joint, Child & Women's Care (Since 2007)",
  phoneDisplay: '+91 97687 41603',
  phoneHref: 'tel:+919768741603',
  email: 'dr.iqbal.ansari@gmail.com',
  address:
    'Shop No. 3, Swagat Tower, Beside Mayur Jewellers, Opp. Laxmi Park, Naya Nagar, Mira Road (E), Maharashtra – 401107',
  addressShort: 'Shop No. 3, Swagat Tower, Naya Nagar, Mira Road (E) – 401107',
  hours: 'Mon – Sat: 10:30 AM – 2:00 PM  |  5:30 PM – 9:00 PM',
  mapHref: 'https://maps.google.com/?q=Swagat+Tower+Naya+Nagar+Mira+Road',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments', hasDropdown: true },
  { label: 'Patient Stories', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export const TREATMENTS = [
  { label: 'Skin & Hair Care', icon: 'leaf', href: '#treatments' },
  { label: 'Joint & Arthritis Care', icon: 'joint', href: '#treatments' },
  { label: 'Child Health', icon: 'child', href: '#treatments' },
  { label: "Women's Health", icon: 'lotus', href: '#treatments' },
  { label: 'Respiratory & Asthma Care', icon: 'lungs', href: '#treatments' },
  { label: 'Cancer Pain Support', icon: 'ribbon', href: '#treatments' },
];

export const CARE_ITEMS = [
  { icon: 'leaf', lines: ['Skin &', 'Hair Care'] },
  { icon: 'joint', lines: ['Joint &', 'Arthritis Care'] },
  { icon: 'child', lines: ['Child', 'Health'] },
  { icon: 'lotus', lines: ["Women's", 'Health'] },
  { icon: 'lungs', lines: ['Respiratory', '& Asthma Care'] },
  { icon: 'ribbon', lines: ['Cancer', 'Pain Support'] },
];

export const MILESTONES = [
  { icon: 'calendar', title: 'Since 2007', text: 'Serving patients for over 17 years' },
  { icon: 'users', title: 'Two Generations', text: 'of homeopathic expertise' },
  { icon: 'globe', title: 'Patients Across', text: 'India and Abroad' },
  { icon: 'mortar', title: 'Classical Homeopathy', text: 'Rooted in authentic, scientific practice' },
];

export const STATS = [
  { icon: 'users', value: '17+', label: 'Years of Experience' },
  { icon: 'heart', value: 'Thousands+', label: 'Patients Treated' },
  { icon: 'bottle', value: '1 Million+', label: 'Bryonia Alba 200 Distributed During COVID-19' },
  { icon: 'star', value: '4.9/5', label: 'Google Rating (122+ Reviews)' },
];

export const CONDITIONS = [
  {
    title: 'Skin Disorders',
    text: 'Eczema, Psoriasis, Acne, Allergies & More',
    image: '/images/skin.jpg',
    tint: '#f3e6dc',
  },
  {
    title: 'Bronchial Asthma',
    text: 'Breathing issues, recurrent cough & respiratory allergies',
    image: '/images/asthma.jpg',
    tint: '#f6e7e6',
  },
  {
    title: 'Arthritis & Joint Pain',
    text: 'Joint stiffness, swelling & chronic pain',
    image: '/images/joint.jpg',
    tint: '#e9eaea',
  },
  {
    title: 'Child Health',
    text: 'Recurrent infections, immunity & overall growth',
    image: '/images/child.jpg',
    tint: '#eef0f3',
  },
  {
    title: "Women's Care",
    text: 'Hormonal balance, PCOS, menstrual issues & more',
    image: '/images/women.jpg',
    tint: '#f2eeea',
  },
  {
    title: 'Cancer Pain Support',
    text: 'Improving quality of life & pain management',
    image: '/images/cancer.jpg',
    tint: '#f7ecec',
  },
];

export const REVIEWS = [
  {
    name: 'Sneha P.',
    initial: 'S',
    color: '#2f7a3f',
    date: '3 months ago',
    rating: 5,
    quote:
      'Excellent results for my skin problem. Dr. Ansari gives time, listens carefully and the treatment really worked for me.',
  },
  {
    name: 'Rohit M.',
    initial: 'R',
    color: '#7b5ab8',
    date: '6 months ago',
    rating: 5,
    quote:
      "I had long-term joint pain and tried many treatments. German Homeopathy under Dr. Ansari's guidance gave me real and lasting relief.",
  },
  {
    name: 'Ayesha K.',
    initial: 'A',
    color: '#9a6b4f',
    date: '1 month ago',
    rating: 5,
    quote:
      "Very kind and knowledgeable doctor. The treatment for my child's recurring cough has been very effective.",
  },
];

export const QUICK_LINKS = [
  { label: 'Home', href: '#home', page: 'home' },
  { label: 'About Dr. Ansari', href: '#about', page: 'about' },
  { label: 'Treatments', href: '#treatments', page: 'treatments' },
  { label: 'Patient Stories', href: '#testimonials', page: 'home' },
  { label: 'Blog', href: '#blog', page: 'blog' },
  { label: 'Contact', href: '#contact', page: 'contact' },
];

export const ABOUT_STATS = [
  { icon: 'calendar', value: 'Since 2007', label: 'Serving patients for 17+ years' },
  { icon: 'users', value: 'Thousands+', label: 'Patients Treated' },
  { icon: 'bottle', value: '1 Million+', label: 'Bryonia Alba 200 Bottles Distributed' },
  { icon: 'globe', value: 'Patients Across', label: 'India and Abroad' },
];

export const EXPERTISE_ITEMS = [
  { icon: 'skinDrop', label: 'Skin Disorders', concern: 'Skin Disorders' },
  { icon: 'lungs', label: 'Bronchial Asthma', concern: 'Bronchial Asthma' },
  { icon: 'joint', label: 'Arthritis', concern: 'Arthritis & Joint Pain' },
  { icon: 'child', label: 'Pediatric Diseases', concern: 'Child Health' },
  { icon: 'ribbon', label: 'Cancer Pain', concern: 'Cancer Pain Support' },
];
