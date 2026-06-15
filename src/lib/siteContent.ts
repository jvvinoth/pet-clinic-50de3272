export const siteContent = {
  brand: {
    name: 'Pet Clinic',
    tagline: 'Expert care for the pets you love',
  },
  
  hero: {
    badge: 'Trusted by 2,000+ local pet families',
    headline: 'Expert care for the pets you love',
    subtext: 'Same-day appointments, transparent communication, and compassionate veterinary medicine — because your pet deserves the best when they need it most.',
    primaryCta: 'Book an appointment →',
    secondaryCta: 'Call for emergencies',
    rating: '★★★★★ 4.9/5 from 340 reviews',
    image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'Veterinarian gently examining a golden retriever in a bright, welcoming clinic',
  },
  
  services: {
    overline: 'What we offer',
    heading: 'Complete veterinary care under one roof',
    subtext: 'From routine wellness visits to advanced diagnostics and emergency care',
    items: [
      {
        icon: 'Heart',
        title: 'Wellness Exams & Vaccinations',
        description: 'Comprehensive annual check-ups, core vaccines, and preventive health screenings to keep your pet thriving.',
      },
      {
        icon: 'Activity',
        title: 'Diagnostic Services',
        description: 'In-house bloodwork, digital X-rays, and ultrasound for fast, accurate diagnosis when your pet needs answers.',
      },
      {
        icon: 'Scissors',
        title: 'Surgery & Dental Care',
        description: 'Safe, sterile surgical procedures and professional dental cleanings performed by experienced veterinary surgeons.',
      },
      {
        icon: 'AlertCircle',
        title: 'Emergency Consultations',
        description: 'Same-day urgent care appointments for injuries, sudden illness, and pet health emergencies.',
      },
      {
        icon: 'Shield',
        title: 'Preventive Care Plans',
        description: 'Customized wellness plans covering vaccines, parasite prevention, and routine care at predictable monthly rates.',
      },
      {
        icon: 'MessageCircle',
        title: 'Pet Health Guidance',
        description: "Expert advice on nutrition, behavior, and life-stage care to support your pet's long-term health.",
      },
    ],
  },
  
  whyChoose: {
    overline: 'Why families trust us',
    heading: 'Experience, equipment, and empathy',
    pillars: [
      {
        icon: 'Award',
        stat: '15+ Years',
        label: 'SERVING THE COMMUNITY',
        description: "Over a decade of trusted veterinary care, with thousands of pets treated and families supported through every stage of their companion's life.",
      },
      {
        icon: 'GraduationCap',
        stat: 'Board-Certified Vets',
        label: 'EXPERT MEDICAL TEAM',
        description: 'Our veterinarians hold advanced certifications and regularly attend continuing education to bring you the latest in veterinary medicine.',
      },
      {
        icon: 'Building2',
        stat: 'Modern Facility',
        label: 'ADVANCED DIAGNOSTICS',
        description: 'In-house digital X-ray, ultrasound, and laboratory equipment means faster results and better outcomes for your companion.',
      },
    ],
  },
  
  team: {
    overline: 'Meet our veterinarians',
    heading: 'Experienced doctors who treat pets like family',
    subtext: 'Our team combines decades of clinical experience with genuine compassion for animals and their people.',
    members: [
      {
        name: 'Dr. Sarah Mitchell, DVM',
        role: 'Chief Veterinarian',
        credentials: 'Doctor of Veterinary Medicine, UC Davis • 18 years experience',
        specialty: 'Internal medicine, geriatric care',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Dr. Sarah Mitchell, Chief Veterinarian',
      },
      {
        name: 'Dr. James Chen, DVM',
        role: 'Senior Veterinarian',
        credentials: 'Doctor of Veterinary Medicine, Cornell • Board-certified surgeon',
        specialty: 'Orthopedic surgery, dental procedures',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Dr. James Chen, Senior Veterinarian',
      },
      {
        name: 'Dr. Emily Rodriguez, DVM',
        role: 'Veterinarian',
        credentials: 'Doctor of Veterinary Medicine, Texas A&M • Emergency medicine certified',
        specialty: 'Emergency care, preventive medicine',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Dr. Emily Rodriguez, Veterinarian',
      },
    ],
  },
  
  booking: {
    overline: 'Schedule your visit',
    heading: 'Book an appointment today',
    subtext: 'Available seven days a week with same-day appointments for urgent concerns.',
    formLabels: {
      petName: "Pet's name",
      ownerName: 'Your name',
      email: 'Email address',
      phone: 'Phone number',
      service: 'Type of visit',
      date: 'Preferred date',
      notes: 'Additional notes (optional)',
      submit: 'Request appointment →',
    },
    serviceOptions: [
      'Wellness exam',
      'Vaccination',
      'Sick visit',
      'Surgery consultation',
      'Dental cleaning',
      'Emergency',
    ],
    emergency: {
      title: 'Need urgent care?',
      description: 'For immediate assistance or life-threatening emergencies, contact us directly:',
      phone: '(555) 123-4567',
      whatsapp: 'WhatsApp: (555) 123-4567',
    },
  },
  
  footer: {
    tagline: 'Compassionate veterinary care your pet deserves.',
    hours: {
      title: 'Hours',
      schedule: [
        'Monday – Friday: 8:00 AM – 7:00 PM',
        'Saturday: 9:00 AM – 5:00 PM',
        'Sunday: 10:00 AM – 4:00 PM',
        'Emergency on-call 24/7',
      ],
    },
    contact: {
      title: 'Contact',
      address: '123 Main Street, Your City, ST 12345',
      phone: '(555) 123-4567',
      email: 'hello@petclinic.com',
    },
    social: {
      title: 'Follow us',
      links: [
        { platform: 'Facebook', url: '#', icon: 'Facebook' },
        { platform: 'Instagram', url: '#', icon: 'Instagram' },
        { platform: 'Twitter', url: '#', icon: 'Twitter' },
      ],
    },
    legal: '© 2024 Pet Clinic. All rights reserved.',
  },
} as const;

export type SiteContent = typeof siteContent;
