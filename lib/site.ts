export const site = {
  name: "Chandrakanta Girls' PG",
  tagline: "Premium Residential Accommodation · Girls' PG / Hostel",
  description:
    "“Chandrakanta” is one of the Best & Renowned Premium Residential Accommodation - PG for Girls, in posh & prime locality at Vijay Nagar, Indore (Madhya Pradesh); easily accessible & well connected with public transport, markets, hospitals & all other facilities at walkable distance of minutes.",
  email: "chandrakantagirlspg7@gmail.com",
  phones: [
    { label: "+91 98931 80936", href: "tel:+919893180936" },
    { label: "+91 94068 57176", href: "tel:+919406857176" },
  ],
  whatsapp: "https://wa.me/919893180936",
  address: [
    "FH-29, Scheme No. 54, Opp. Power House",
    "(Near Rajshree Apollo Hospital), Vijay Nagar",
    "Indore – 452010 (M.P.)",
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Chandrakanta+Girls%27+PG+Vijay+Nagar+Indore",
  social: {
    instagram: "https://www.instagram.com/chandrakanta_girls_pg_hostel/",
    facebook: "https://www.facebook.com/chandrakantapgindore/",
    x: "https://x.com/chandra51889135",
  },
};

export const navLeft = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
];

export const navRight = [
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const features = [
  {
    title: "Accommodation",
    image: "/images/feature-accommodation.jpg",
    text: "A Girls’ PG to stay with an upgraded lifestyle – highly secured & fully furnished for ultimate comfort at a reasonable price.",
  },
  {
    title: "Food",
    image: "/images/feature-food.jpg",
    text: "Variety is served with multiple healthy items in lunch & dinner. Our menu offers a wide assortment of North Indian, South Indian, Italian and Chinese dishes, guaranteeing complete nourishment for young girls.",
  },
  {
    title: "Security",
    image: "/images/feature-security.webp",
    text: "A security guard is deployed 24 hours, regularly monitored by the owner. The security team keeps track of the in-coming & out-going of each girl.",
  },
];

export const gallery = Array.from({ length: 11 }, (_, i) => ({
  src: `/images/gallery/${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Chandrakanta Girls' PG – photo ${i + 1}`,
}));

export const facilities = [
  "Only for girls, without any brokerage charges; own spacious property.",
  "No maintenance except breakage / damage due to negligence & mishandling.",
  "Newly constructed building in a safe, secure & prime location.",
  "24×7 high-security CCTV surveillance & security guard.",
  "24×7 owner & in-house staff available for emergencies.",
  "Spacious, airy, well-lighted rooms.",
  "Individual bedding with storage facility & separate almirah.",
  "Dedicated electric iron, study table, stool, chair & shoe rack.",
  "Refrigerator, LED TV & air cooler.",
  "Modular kitchen with PNG gas.",
  "Attached bathrooms with 24×7 hot & cold water.",
  "24×7 water supply.",
  "High-capacity RO + UV drinking water.",
  "Family environment.",
  "Well-furnished & spacious rooms.",
  "Garden, shopping mall, hospital & medical shop nearby.",
  "High-speed internet facility.",
  "In-house maids & maintenance staff.",
  "Fresh home-cooked food.",
  "ABC fire extinguishers installed.",
  "Open terrace.",
];

export const kitchen = [
  "Healthy & hygienic vegetarian food, including Jain food.",
  "Regular quality check of cooked food.",
  "Fresh vegetables, grocery & branded ingredients.",
  "Experienced kitchen staff under a professional cook.",
  "North Indian, South Indian, Italian & Chinese cuisine.",
  "Dining area with LED TV.",
];

export const highlights = [
  {
    icon: "shield",
    title: "Special Security System",
    text: "24-hour security guards keep the premises secure. CCTV monitoring runs round the clock, and daily attendance and visitor records are maintained for every resident.",
  },
  {
    icon: "sparkle",
    title: "House Keeping",
    text: "Dedicated housekeeping and maintenance staff are available 24×7 to maintain hygiene and cleanliness throughout the property.",
  },
  {
    icon: "pin",
    title: "Location Advantage",
    text: "Near coaching institutes, colleges, hospitals, banks, shopping malls, grocery and medical stores and public transport – ideal for students and working women.",
  },
  {
    icon: "home",
    title: "Speciality",
    text: "Every group of four girls enjoys a spacious room with balcony, modular kitchen, television, wash area and all essential facilities.",
  },
] as const;

export const about = {
  intro: [
    "For over a decade, “Chandrakanta” – Premium Residential Accommodation – PG for Girls, has been run professionally & systematically by well-educated professionals. The complete accommodation is fitted with all modern & branded amenities and maintains perfect hygiene conditions.",
    "Our years of success make us proud and are our incentive to enhance the facilities further. We recreate a lifestyle for our girls that makes their stay pleasant, with matchless essence and outstanding diligence towards hygiene and sanitation.",
    "The place is well-ordered – gardens, corridors, bedrooms, drawing rooms, kitchens, balconies, washrooms & wash areas. Situated in an extremely recognised posh & prime locality of Indore, it is a synonym of luxury & premium accommodation and absolutely ideal for students & working professionals.",
  ],
  photos: ["/images/about/01.jpg", "/images/about/02.jpg", "/images/about/03.jpg"],
  values: [
    { icon: "home", title: "Professionally Run", text: "Managed systematically by well-educated professionals." },
    { icon: "sparkle", title: "Branded Amenities", text: "Fitted with all modern & branded amenities." },
    { icon: "shield", title: "Perfect Hygiene", text: "Outstanding diligence towards hygiene and sanitation." },
    { icon: "pin", title: "Prime Location", text: "A posh, well-connected locality in Vijay Nagar, Indore." },
  ],
  missionLead:
    "Our mission is to continuously improve residential accommodation facilities for academicians, professionals, scholars, and technocrats of tomorrow by providing a warm, homely, and comfortable environment where every resident feels valued and cared for.",
  mission: [
    {
      icon: "home",
      title: "A New Standard",
      text: "We aim to establish a new standard in paying guest accommodation by offering a safe, secure, hygienic, and peaceful living experience. Through quality facilities, prompt services, and affordable pricing, we strive to make every resident’s stay comfortable, convenient, and stress-free.",
    },
    {
      icon: "sparkle",
      title: "Room to Grow",
      text: "We are committed to creating an atmosphere where students and working professionals can focus on their education, careers, and personal growth without worrying about their accommodation. Our goal is to provide a place that truly feels like a second home.",
    },
    {
      icon: "shield",
      title: "Safety First",
      text: "Safety and security remain our highest priorities. With secure premises, CCTV surveillance, dedicated staff, and a disciplined environment, we ensure complete peace of mind for both our residents and their families.",
    },
    {
      icon: "utensils",
      title: "Healthy Living",
      text: "We believe that a healthy lifestyle begins with a clean and positive living environment – regular housekeeping, hygienic food, well-maintained rooms, high-speed Wi-Fi, and modern amenities.",
    },
  ],
  missionClose:
    "Because for us, your comfort, safety, and success are not just our responsibility – they are our mission.",
} as const;

export type Testimonial = {
  name: string;
  photo: string;
  /** Short version, used on the home page slider. */
  quote: string;
  /** Full version from the testimonials page, where it differs. */
  long?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Barkha",
    photo: "/images/testimonials/barkha.jpg",
    quote:
      "I've been living here for more than 4 years now. It feels like second home for me. The services offered here are great and available 24×7. Both uncle and aunty have always been supportive and helpful. It's one of the best and safest places to live in Indore.",
    long: "I've been living here for more than 4 years now. It feels like second home for me. The services offered here are great and available 24*7. Both, uncle and aunty have always been very supportive and helpful. I think it's one of the best place to live in Indore. It's spacious, clean and most importantly safe place to live. I've had an amazing experience here.",
  },
  {
    name: "Sneha",
    photo: "/images/testimonials/sneha.jpg",
    quote:
      "Spending more than two years at Chandrakanta Girls' PG felt just like staying at home. Excellent safety, discipline, cleanliness and caring owners.",
    long: "Great Experience. Spending almost more than 2 years of my college life at Chandrakanta Girls' PG was not less than my own house with all the Safety Measures, Care and Discipline required to have a peaceful stay. Thanks to the Owner, beloved Bhaiya & Bhabhi for such warm approach. 10/10 for Neatness, Rules, Safety Measures and the PG Location.",
  },
  {
    name: "Avni",
    photo: "/images/testimonials/avni.jpg",
    quote:
      "I stayed here for 4 years and never once worried about my safety. The owners are caring, the staff is supportive and the facilities are excellent.",
    long: "I stayed in Chandrakanta Girls' PG for 4 years and my experience was amazing. There was not a single moment when I would feel worried about my safety. The landlords are extremely supportive and always available for any help required to the girls. The place is well maintained by full time House Keepers who have been handling this property for over a decade and stay in the same premises. Everything is beautifully managed by the owners who are very friendly and caring. I have even recommended this place to few friends and I never received a single negative feedback. The surrounding locality is a well known area in Indore and the colony is also beautiful with a garden very close to this place. All the basic facilities like Bed, Cooler, Wi-Fi, Two Wheeler Parking, etc are available along with High Security on the entrance gates. The time that I have spent here will always be memorable and worth remembering.",
  },
  {
    name: "Rhythm",
    photo: "/images/testimonials/rhythm.jpg",
    quote:
      "Staying and living are two different terms differentiated by emotions! Chandrakanta Girls' PG is not only a PG / Hostel where you stay but my experience says, that you live here. Friendly mates and homely care takers don’t let you miss home. From Sanitised Atmosphere to Healthy Environment, they give you complete Health Care. I recommend visiting for at least once, rest all your instinct will say. In short, not a PG but your next home.",
  },
  {
    name: "Asmita",
    photo: "/images/testimonials/asmita.jpg",
    quote:
      "I came to Indore alone in 2016 and was looking for change in my professional career. I got address of some other PG and somehow I reached to Chandrakanta Girls' PG. I met aunty and uncle and I loved the flat. It was a full furnished 2 BHK flat with all the facilities. I started living there. Trust me this place was my home away from home. Uncle and aunty were always my local guardian and they still are a family to me. My mother was never worried about anything and my sister shifted with me too for her medical studies. I have lived in many places but this place always has a different value in my life. If you are really serious for your carrier and want to achieve something in life without bothering about any accommodation related issues then this is the only place for you.",
  },
  {
    name: "Apurva",
    photo: "/images/testimonials/apurva.jpg",
    quote:
      "I stayed in Chandrakanta Girls' PG for almost 5 years. It is one of best PG Accommodation you will find in Indore. It’s a happy place it feel like home when you are away from home. Top class facility, meals and furnishings and its very budget friendly. Talking about security, its very secured, 24*7 Security is there with Cameras and Guards. Landlords are very supportive and understanding.",
  },
  {
    name: "Mohini",
    photo: "/images/testimonials/mohini.jpg",
    quote:
      "It was my 1st experience to stay in any PG / Hostel. My parents were so worried to leave me alone at an unfamiliar place. But, I was so lucky to get accommodation in Chandrakanta Girls' PG. It is the best PG in Vijay Nagar, Indore with all the amenities... secure and safe... anything needed is there within reach. When I was there, I never felt that I am away from home... it is like home outside home... and thanks to uncle and aunty, they are so helpful and supportive. If I was not supposed to move to different city, I would have not left the place.",
  },
  {
    name: "Mr. Bharat Wadhwani",
    photo: "/images/testimonials/bharat.jpg",
    quote:
      "The facilities of Chandrakanta Girls' PG is really appreciable. My daughter had stayed there. Mr. and Mrs. Tawar are very helpful and understanding. They take care of their tenants like their own children. I would recommend this PG / Hostel to everyone who wants safe and peaceful environment for their daughter.",
  },
  {
    name: "Apeksha",
    photo: "/images/testimonials/apeksha.jpg",
    quote:
      "Having a home away from home is rare. But you will get one if you choose Chandrakanta Girls' PG. My journey of 1.5 years at this place never made me feel lack of something which is not a home feature. The rooms and all the facilities were provided so nicely and timely that sometimes it seems like an invisible mom available. The super cool part was having understanding and cooperative Uncle and Aunty. They not only listened to the problems but also take best possible action immediately. Not only were they for the solution to PG / Tenant’s problems but also the city problems too. The peaceful campus, home food, awesome staff, cool landlords and all required facilities are available \"What else you need\"? I really loved being part of this.",
  },
  {
    name: "Deep & Disha",
    photo: "/images/testimonials/deep-disha.jpg",
    quote:
      "Having stayed for almost 4 Years at Chandrakanta Girls' PG, we realized that it’s a home away from home. It provides very healthy and comfortable environment. Mr. And Mrs. Tawar are more like a guardian, always there in case of any help any time. The staff is very helpful and trustworthy. The security is par excellence. It's the safest place to live peacefully. We still miss living there, the most precious phase of our lives.",
  },
  {
    name: "Purvi",
    photo: "/images/testimonials/purvi.jpg",
    quote:
      "Chandrakanta Girls' PG is absolutely superb; the staff is friendly, helpful, full of local knowledge and go the extra mile. The facilities are cleaned daily, rooms are spacious, air conditioned, large rooms, wireless internet in the lounge, with a large screen TV (which was popular most evenings), lunch and dinner is good and a real bonus is when we get some extra snack, which can range from burger to some lovingly prepared rolls and kachoris. The PG is closed off every day between 10.00 PM and 2.00 PM for cleaning but the owners are very flexible on that rule, just inform them first if you need to get some stuff done, but anyway at that time you should be exploring the wonderful city of Florence. It's location is in the heart of Florence and it's an easy walk to get anywhere but it's on a side street, right opposite the cafes and a garden. I stayed in a 2 Bed Mixed and had no complaints whatsoever. Best uncle aunty, best infrastructure, environment and I really miss the place.",
  },
];
