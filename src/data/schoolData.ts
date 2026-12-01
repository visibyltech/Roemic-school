export type EventCategoryId =
  | 'cultural'
  | 'career'
  | 'sports'
  | 'maths'
  | 'campus';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: EventCategoryId;
  categoryLabel: string;
}

export interface EventSection {
  id: EventCategoryId;
  title: string;
  subtitle: string;
  description: string;
  aspectClass: string;
  photos: GalleryPhoto[];
}

export interface TestimonialItem {
  id: string;
  family: string;
  subtitle: string;
  quote: string;
  featured?: boolean;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
  objectPosition: string;
}

export const SCHOOL_IDENTITY = {
  name: 'Roemic Group of Schools',
  motto: 'Christ in us, the hope of Glory.',
  tagline: 'Raising World-Class Learners Since 2006',
  aboutSubtitle: 'Building excellence, character, and leadership',
  foundedYear: 2006,
  logoSrc: '/images/2.jpeg',
  heroImageSrc: '/images/1.jpeg',
  copyright: '© 2026 Roemic Group of Schools. All Rights Reserved.',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-academics',
    src: '/images/1.jpeg',
    alt: 'Roemic Group of Schools students in uniform studying textbooks together',
    label: 'Academic Excellence · Senior Secondary',
    objectPosition: 'object-[65%_20%]',
  },
  {
    id: 'slide-cultural',
    src: '/images/3_1_.jpeg',
    alt: 'Roemic students celebrating Nigerian heritage during Cultural Day',
    label: 'Cultural Day · Nigerian Heritage',
    objectPosition: 'object-[55%_22%]',
  },
  {
    id: 'slide-maths',
    src: '/images/maths_1_.jpeg',
    alt: 'Roemic pupils holding African Union Mathematics Project Awards of Excellence',
    label: 'Mathematics Award Day · African Union Honours',
    objectPosition: 'object-[55%_22%]',
  },
  {
    id: 'slide-graduation',
    src: '/images/WhatsApp_Image_2026-01-20_at_2.56.40_AM.jpeg',
    alt: 'Graduating Nursery and Primary pupils in maroon and white academic gowns',
    label: 'Nursery & Primary Graduation',
    objectPosition: 'object-[55%_24%]',
  },
  {
    id: 'slide-cultural-group',
    src: '/images/3_5_.jpeg',
    alt: 'Roemic pupils and educators in traditional indigo-and-purple Cultural Day attire',
    label: 'Cultural Day · Community Celebration',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'slide-campus',
    src: '/images/WhatsApp_Image_2026-01-20_at_2.56.42_AM.jpeg',
    alt: 'Roemic Group of Schools main campus courtyard and classroom buildings',
    label: 'Apata Campus · Learning Environment',
    objectPosition: 'object-center',
  },
];

export const CONTACT_INFO = {
  email: 'roemicgroupofschools@gmail.com',
  phones: [
    { display: '08082172715', href: 'tel:+2348082172715' },
    { display: '08032342576', href: 'tel:+2348032342576' },
  ],
  whatsapp: {
    display: '08034771352',
    href: 'https://wa.me/2348034771352',
  },
  campuses: [
    {
      label: 'Main & Secondary Campus',
      address: 'No 1 Harmony Lane 8, Commissioner Road, Apata, Ibadan',
      rawOriginal: 'No 1 Harmony Lane 8, Commissioner Road, Apata Ibadan',
      levels: 'Junior & Senior Secondary (WAEC & NECO Accredited)',
    },
    {
      label: 'Primary & Nursery Campus',
      address: 'Dele Ahmodu Street, Gbekuba, Apata, Ibadan',
      rawOriginal: 'Primary School: Dele Ahmodu Street, Gbekuba, Apata',
      levels: 'Standard Nursery & Primary Education',
    },
  ],
  instagramUrl:
    'https://www.instagram.com/roemic_group_of_schools?igsh=MTc1YmV4ZDdmODEzag==',
};

export const WHY_CHOOSE_POINTS: { index: string; title: string; detail: string }[] = [
  {
    index: '01',
    title: 'Government Approved Institution',
    detail: 'Fully recognized and operating in compliance with Oyo State educational standards.',
  },
  {
    index: '02',
    title: 'WAEC & NECO Accredited',
    detail: 'Accredited examination centre preparing Senior Secondary students for national and regional success.',
  },
  {
    index: '03',
    title: 'Standard Nursery & Primary Education',
    detail: 'Structured early childhood and primary foundation at our Gbekuba, Apata campus.',
  },
  {
    index: '04',
    title: 'Comprehensive Junior & Senior Secondary Curriculum',
    detail: 'Smooth academic progression across Sciences, Arts, and Commercial pathways.',
  },
  {
    index: '05',
    title: 'Modern Learning Facilities',
    detail: 'Purpose-built classrooms, serene courtyards, and dedicated campus sports courts.',
  },
  {
    index: '06',
    title: 'Experienced & Dedicated Teachers',
    detail: 'Passionate educators committed to giving every learner individual guidance and care.',
  },
  {
    index: '07',
    title: 'Extracurricular Activities',
    detail: 'Cultural celebrations, career mentoring, inter-house athletics, and mathematics competitions.',
  },
];

export const VISION_AND_MISSION = {
  vision: {
    title: 'Vision Statement',
    statement:
      'Empowering students to excel in a dynamic, supportive, and challenging environment, fostering world-class citizens who embrace excellence, creativity, and lifelong learning.',
  },
  mission: {
    title: 'Mission Statement',
    statement:
      "Unlocking learners' potentials, building confidence, creativity and independence, to shape their future with purpose, passion, and global perspective.",
  },
};

export const ABOUT_PARAGRAPHS: string[] = [
  'Roemic Group of Schools is a dynamic and forward-thinking educational institution committed to nurturing excellence from the foundation level to adolescence.',
  'We teach children from Nursery through Primary to Secondary levels, providing a smooth and structured learning journey for pupils of all ages.',
  'Our dedicated team of qualified teachers works tirelessly to give every child the attention they need. We emphasize good morals, strong academics, and practical skills, while encouraging creativity, discipline, and teamwork through diverse school activities.',
  'Through modern teaching approaches, disciplined routines, and enriched co-curricular activities, we prepare our students not only for academic success but also for leadership and responsible citizenship.',
  'Roemic Group of Schools remains a place where potential is discovered, talents are nurtured, and future leaders are built.',
];

export const EVENT_SECTIONS: EventSection[] = [
  {
    id: 'cultural',
    title: 'Cultural Day',
    subtitle: 'Nigerian Heritage & Unity',
    description:
      'The Cultural Day is a vibrant and colourful event where Roemic showcases, celebrates, and appreciates the diverse tribes and cultures that make up our country, Nigeria. The day features beautiful displays of traditional attires, delicious foods, songs, dances, and many other rich cultural expressions from various tribes across the nation.',
    aspectClass: 'aspect-[4/5]',
    photos: [
      {
        id: 'cultural-1',
        src: '/images/3_1_.jpeg',
        alt: 'Roemic students dressed in diverse Nigerian traditional wrappers and coral beads during Cultural Day',
        caption: 'Students showcasing vibrant traditional wrappers, coral beads, and cultural pride on campus.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-2',
        src: '/images/3_2_.jpeg',
        alt: 'Two female Roemic students in black-and-white striped traditional attire with coral beads',
        caption: 'Graceful display of classic black-and-white woven traditional attire.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-3',
        src: '/images/3_3_.jpeg',
        alt: 'Primary pupils representing Nigerian tribes in traditional robes, headpieces, and beaded attire',
        caption: 'Young learners celebrating Nigeria’s rich ethnic diversity in full traditional regalia.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-4',
        src: '/images/3_4_.jpeg',
        alt: 'Students wearing Yoruba agbada, gele, fila caps, and coral bead necklaces',
        caption: 'Colourful showcase of traditional caps, gele head-ties, and ceremonial embroidery.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-5',
        src: '/images/3_5_.jpeg',
        alt: 'Roemic teachers and pupils gathered in purple adire attire in front of woven cultural mats',
        caption: 'Staff and pupils united in vibrant indigo-and-purple attire before traditional woven mats.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-6',
        src: '/images/cultural_2.jpeg',
        alt: 'Young Roemic pupil wearing patterned Ankara print dress and coral beads',
        caption: 'Radiant Cultural Day portrait in patterned Ankara fabric and coral beads.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-7',
        src: '/images/cultural_4.jpeg',
        alt: 'Pupil adorned in beaded headdress and traditional white-and-purple embroidered top',
        caption: 'Intricate beaded crown and hand-stitched cultural ensemble.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
      {
        id: 'cultural-8',
        src: '/images/cultural_5.jpeg',
        alt: 'Four Roemic pupils dressed in turquoise and orange agbada with gele and lace attire',
        caption: 'Senior and junior students celebrating together in festive ceremonial dress.',
        category: 'cultural',
        categoryLabel: 'Cultural Day',
      },
    ],
  },
  {
    id: 'career',
    title: 'Career Day',
    subtitle: 'Aspirations & Purpose',
    description:
      'From a very young age, we help our students discover their passions and abilities, guiding and grooming them as they choose their desired career paths and work hard to achieve their dreams.',
    aspectClass: 'aspect-[3/4]',
    photos: [
      {
        id: 'career-1',
        src: '/images/career_day_1_.jpeg',
        alt: 'Pupils dressed as corporate executives, bankers, and business leaders in suits and blazers',
        caption: 'Future corporate executives, bankers, and business leaders dressed for success.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-2',
        src: '/images/career_day_2_.jpeg',
        alt: 'Roemic students dressed as doctors and nurses in white lab coats with stethoscopes',
        caption: 'Aspiring physicians, surgeons, and healthcare professionals with their stethoscopes.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-3',
        src: '/images/career_day_3_.jpeg',
        alt: 'Students dressed as musicians, singers, keyboardists, and photographers',
        caption: 'Creative talents exploring music, performing arts, and visual storytelling.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-4',
        src: '/images/career_day_4_.jpeg',
        alt: 'Young learners dressed as barristers and judges in black robes and white legal wigs',
        caption: 'Future barristers and advocates upholding justice in legal robes and wigs.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-5',
        src: '/images/career_day_5_.jpeg',
        alt: 'Students dressed as airline pilots and aviation officers in captain uniforms',
        caption: 'Aspiring aviation pilots and flight captains ready to soar.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-6',
        src: '/images/career_day_6_.jpeg',
        alt: 'Pupils dressed as chefs in aprons and chef hats holding kitchen utensils',
        caption: 'Young culinary artists and hospitality leaders in crisp chef attire.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-7',
        src: '/images/career_day_7_.jpeg',
        alt: 'Students dressed as fashion designers with measuring tapes and fabric shears',
        caption: 'Creative fashion designers and tailors showcasing style and craftsmanship.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
      {
        id: 'career-8',
        src: '/images/career_day_8_.jpeg',
        alt: 'Pupils dressed as professional footballers and athletes holding footballs and basketballs',
        caption: 'Future sports stars and athletes representing determination and team spirit.',
        category: 'career',
        categoryLabel: 'Career Day',
      },
    ],
  },
  {
    id: 'sports',
    title: 'Inter-House Sports',
    subtitle: 'Teamwork, Athletics & Spirit',
    description:
      'At Roemic Group of Schools, we believe that education goes beyond the four walls of the classroom, so we create opportunities for our learners to demonstrate their talents and teamwork through healthy competition. Students engage in a variety of athletic activities within the school, from track and field to team sports and field events. These events help them develop physical fitness, strategic thinking, sportsmanship, and camaraderie, making learning more meaningful and enjoyable.',
    aspectClass: 'aspect-[3/4]',
    photos: [
      {
        id: 'sports-1',
        src: '/images/career00.jpeg',
        alt: 'Roemic Proprietress smiling alongside students raising the Inter-House Sports gold trophy at the stadium',
        caption: 'Celebrating championship victory with the Proprietress and triumphant athletes.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-2',
        src: '/images/excur11_1_.jpeg',
        alt: 'Students in purple and blue house tracksuits gathering around the golden trophy at the stadium',
        caption: 'House athletes lifting the Inter-House Sports trophy in high spirits.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-3',
        src: '/images/excur11_4_.jpeg',
        alt: 'Young Roemic pupils and Proprietress cheering together around the trophy on stadium grounds',
        caption: 'Shared pride and camaraderie across the Roemic house teams.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-4',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.30_AM.jpeg',
        alt: 'Yellow House ceremonial queen and escort under a yellow umbrella at the stadium march-past',
        caption: 'House royalty leading the colourful stadium march-past parade.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-5',
        src: '/images/excur1.jpeg',
        alt: 'Roemic teachers, staff, and purple house pupils posing together at the sports stadium',
        caption: 'Dedicated staff mentoring and cheering alongside our house competitors.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-6',
        src: '/images/excur11_2_.jpeg',
        alt: 'Students in navy and yellow tracksuits running and celebrating on the stadium track',
        caption: 'Energetic trackside celebration following spirited house relays.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-7',
        src: '/images/excur11_3_.jpeg',
        alt: 'Pupils jumping for joy with coaches on the stadium sidelines',
        caption: 'Pure joy and sportsmanship after an exciting day of track and field events.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-8',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.29_AM.jpeg',
        alt: 'School leadership in Roemic cap celebrating with parents and supporters at the stadium',
        caption: 'Parents, leadership, and students cheering together from the stadium stands.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
      {
        id: 'sports-9',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.29_AM_2_.jpeg',
        alt: 'Yellow-and-navy house pupils embracing staff on the stadium track',
        caption: 'Warm embrace of encouragement between pupils and staff on sports day.',
        category: 'sports',
        categoryLabel: 'Inter-House Sports',
      },
    ],
  },
  {
    id: 'maths',
    title: 'Mathematics Award Day',
    subtitle: 'African Union Competition Honours',
    description:
      'Our students took part in the Mathematics Competition organized by the African Union and performed excellently. At Roemic Group of Schools, we nurture and develop trailblazers who stand out and excel wherever they go.',
    aspectClass: 'aspect-[4/5]',
    photos: [
      {
        id: 'maths-1',
        src: '/images/maths_1_.jpeg',
        alt: 'Group of Roemic pupils and staff proudly holding African Union Africa Mathematics Project Awards of Excellence',
        caption: 'Roemic honourees displaying their African Union Africa Mathematics Project Awards of Excellence.',
        category: 'maths',
        categoryLabel: 'Mathematics Award Day',
      },
      {
        id: 'maths-2',
        src: '/images/maths_2_.jpeg',
        alt: 'Secondary student Akinwale Bolanle holding her Award of Excellence certificate with the Proprietress and educator',
        caption: 'Secondary scholar Akinwale Bolanle honoured with an Award of Excellence.',
        category: 'maths',
        categoryLabel: 'Mathematics Award Day',
      },
      {
        id: 'maths-3',
        src: '/images/maths_4_.jpeg',
        alt: 'Primary pupil Musa Dominion holding her Mathematics Award of Excellence alongside parent and Proprietress',
        caption: 'Musa Dominion celebrating her outstanding achievement in the Mathematics Competition.',
        category: 'maths',
        categoryLabel: 'Mathematics Award Day',
      },
      {
        id: 'maths-4',
        src: '/images/maths_5_.jpeg',
        alt: 'Primary pupil Adesina David receiving his Mathematics Award of Excellence with family and Proprietress',
        caption: 'Adesina David presented with the African Union Mathematics Award of Excellence.',
        category: 'maths',
        categoryLabel: 'Mathematics Award Day',
      },
    ],
  },
  {
    id: 'campus',
    title: 'Campus, Academics & Graduation',
    subtitle: 'Life Across Our Campuses',
    description:
      'From focused classroom study and serene campus courtyards to our dedicated multi-sport court and joyful Nursery & Primary graduations, every space at Roemic Group of Schools is built to inspire academic discipline and memorable milestones.',
    aspectClass: 'aspect-[4/3]',
    photos: [
      {
        id: 'campus-1',
        src: '/images/1.jpeg',
        alt: 'Five Roemic secondary students in plaid uniforms reading Business Studies and class textbooks together',
        caption: 'Collaborative study and academic focus among Roemic Secondary students.',
        category: 'campus',
        categoryLabel: 'Campus & Graduation',
      },
      {
        id: 'campus-2',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.37_AM_2_.jpeg',
        alt: 'Roemic secondary students in uniform holding a Physics textbook along the classroom walkway',
        caption: 'Secondary scholars walking between classes prepared for STEM & humanities studies.',
        category: 'campus',
        categoryLabel: 'Campus & Graduation',
      },
      {
        id: 'campus-3',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.40_AM.jpeg',
        alt: 'Graduating Nursery and Primary pupils in maroon and white graduation gowns raising their caps',
        caption: 'Joyful Nursery & Primary graduation ceremony celebrating early milestones.',
        category: 'campus',
        categoryLabel: 'Campus & Graduation',
      },
      {
        id: 'campus-4',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.41_AM.jpeg',
        alt: 'Roemic campus basketball and volleyball sports court surrounded by classroom blocks',
        caption: 'Dedicated multi-sport basketball and volleyball court for physical education.',
        category: 'campus',
        categoryLabel: 'Campus & Graduation',
      },
      {
        id: 'campus-5',
        src: '/images/WhatsApp_Image_2026-01-20_at_2.56.42_AM.jpeg',
        alt: 'Clean paved courtyard and landscaped classroom buildings at Roemic Group of Schools',
        caption: 'Well-maintained campus courtyard and tranquil learning environment.',
        category: 'campus',
        categoryLabel: 'Campus & Graduation',
      },
    ],
  },
];

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = EVENT_SECTIONS.flatMap(
  (section) => section.photos
);

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'adedigba',
    family: "The Adedigba's",
    subtitle: 'Roemic Parents',
    quote:
      "“Roemic School is a Hub of knowledge, the teachers are excellent and the Proprietress is highly profile. We are richly rewarded for sending our children there🙏🏽 From The Adedigba's”",
  },
  {
    id: 'olasunkanmi',
    family: 'Olasunkanmi Family',
    subtitle: '7+ Years with Roemic · University Placement Outcome',
    featured: true,
    quote:
      "“OLASUNKANMI FAMILY TESTIMONIAL Our family's journey with Roemic Group of Schools began seven years ago, when our son Moses, needed a new beginning. From the very first day, what stood out to us was the godly, nurturing environment fostered by the Proprietress. It enhanced our understanding that true educational success is more than just academics—it's also about character and spirit. What has kept us here is the school's commitment to partnership. We have always felt heard; our concerns are met with respect and conscious resolution. This is a priceless value for any family. And the results speak for themselves. Our daughter joined Roemic, in SSS 2, made the significant transition from Sciences to Arts, and with the school's guidance, she excelled. She passed all her exams in flying colours, gained admission to a Federal University on her first attempt, and is a thriving undergraduate today. This success is a testament to God's grace and the exceptional work of this school. Thank you, Roemic, for being more than a school—for being a foundation for our children's future.”",
  },
  {
    id: 'ogunmola',
    family: 'The Ogunmolas',
    subtitle: '13 Years of Holistic Education',
    quote:
      "My child has been attending Roemic School for the past 13 years The teachers are dedicated, passionate, and supportive, and the curriculum is engaging and challenging. The school's focus on holistic development has helped my child grow not only academically but also personally. I'm grateful for the opportunities that my child had to explore her interests and develop new skills. I highly recommend Roemic School to anyone looking for a well-rounded education. From The Ogunmolas",
  },
];
