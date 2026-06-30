
// import drNeetuGuptaPhoto from '../assets/doctors/dr-neetu-gupta.jpeg'
// import drHarshGuptaPhoto from '../assets/doctors/dr-harsh-gupta.png'
import drNeetuGuptaPhoto from '../assets/doctors/dr-neetu-gupta.png'
import drHarshGuptaPhoto from '../assets/doctors/dr-harsh-gupta.png'

export const doctors = [
  {
    id: 'dr-neetu-gupta',
    slug: 'dr-neetu-gupta',
    name: 'Dr. Neetu Gupta',
    credentials: 'MBBS, MS (Obstetrics & Gynaecology)',
    title: 'Senior Consultant – Obstetrics & Gynaecology',
    badge: 'Featured Doctor',
    specialtyBadge: 'OBGYN',
    featured: true,
    experience: '10+ Years',
    image: drNeetuGuptaPhoto,
    bannerImage: null,
    shortBio:
      'Compassionate and experienced Obstetrician & Gynecologist dedicated to comprehensive women\'s healthcare, from pregnancy to personalized gynecological treatment.',
    bio: 'Dr. Neetu Gupta is a compassionate and experienced Obstetrician & Gynecologist dedicated to providing comprehensive women\'s healthcare. She specializes in pregnancy care, infertility management, minimally invasive gynecological procedures, and personalized treatment plans. Over a decade of practice, she has guided thousands of women through every stage of their reproductive health journey with warmth, precision, and clinical excellence.',
    specializations: [
      'Pregnancy Care',
      'High-Risk Pregnancy',
      'Infertility Treatment',
      'PCOS Management',
      'Menstrual Disorders',
      "Women's Wellness",
      'Normal & Cesarean Delivery',
      'Gynecological Surgeries',
    ],
    education: ['MBBS, MS — Formerly: Lady Hardinge Medical College, Delhi'],
    awards: [
      'Recognized for Excellence in Patient-Centered Maternal Care',
      'Felicitated for contribution to safe-delivery awareness programs',
    ],
    stats: [
      { label: 'Years Experience', value: '10+' },
      { label: 'Happy Patients', value: '8,000+' },
      { label: 'Successful Deliveries', value: '3,500+' },
      { label: 'Patient Rating', value: '4.9/5' },
    ],
  },
  {
    id: 'dr-harsh',
    slug: 'dr-harsh',
    name: 'Dr. Harsh Kumar Gupta',
    credentials: 'MBBS, MD (Radio-Diagnosis)',
    title: 'Senior Consultant Radiologist',
    badge: 'Specialist',
    specialtyBadge: 'Radiology',
    featured: false,
    experience: '26+ Years',
    image: drHarshGuptaPhoto,
    bannerImage: null,
    photoPending: false,
    shortBio:
      'Experienced Radiologist with over 26 years of expertise in diagnostic imaging, specializing in modern radiology techniques for accurate diagnosis and treatment planning.',
    bio: 'Dr. Harsh Kumar Gupta is an experienced Radiologist with over 26 years of expertise in diagnostic imaging. He specializes in diagnosing and treating diseases using modern imaging techniques including X-Ray, Ultrasound, CT Scan, MRI, PET Scan, and other radiology procedures.',
    specializations: [
      'Digital X-Ray',
      'Ultrasound',
      'Color Doppler',
      'CT Scan',
      'MRI',
      'Diagnostic Imaging',
      'Radiology Consultation',
    ],
    education: ['MBBS, MD (Radio-Diagnosis)'],
    awards: [],
    stats: [
      { label: 'Years Experience', value: '26+' },
      { label: 'Imaging Modalities', value: '6+' },
      { label: 'Field', value: 'Radiology' },
      { label: 'Patient Rating', value: '—' },
    ],
  },
]

export const featuredDoctor = doctors.find((d) => d.featured) || doctors[0]