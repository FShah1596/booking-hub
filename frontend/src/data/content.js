// Central content for the Coreacle Health website — easily editable.
export const CLINIC = {
  brand: "Coreacle Health",
  doctor: "Dr. Kavya Parekh (PT)",
  credential: "MSc Advanced Physiotherapy (UK)",
  headline: "UK-trained. HCPC licensed. Former NHS London physiotherapist.",
  tagline: "Move better. Heal gently. Live fully.",
  phone: "+91 80974 85556",
  phoneRaw: "+918097485556",
  rating: "5.0",
  experience: "6+",
  address:
    "Shop 7, Navratna, near Ramleela Ground, opp. BMC School, Maneklal Estate, Ghatkopar West, Mumbai, Maharashtra 400086",
  hours: "Mon – Sat · Opens 10:00 AM",
  instagram: "https://www.instagram.com/coreacle_physio/",
  instagramHandle: "@coreacle_physio",
  mapsUrl:
    "https://www.google.com/maps/place/Dr+Kavya+Parekh+(PT)/@19.0898932,72.8999399,17z",
};

// Headline stats shown in the hero
export const STATS = [
  { value: "6+", unit: "yrs", label: "of clinical physiotherapy experience across the UK & India" },
  { value: "3+", unit: "yrs", label: "of NHS & private physiotherapy experience in Manchester and London" },
  { value: "3+", unit: "yrs", label: "helping people build strength through Pilates & physiotherapy-led strength training" },
];

// Short prestige badges shown in the trust bar
export const CREDENTIAL_BADGES = [
  "Former NHS London Physiotherapist",
  "MSc Advanced Physiotherapy — UK",
  "HCPC Licensed (UK)",
  "Certified Pilates Instructor — APPI, UK",
  "6+ Years of Clinical Experience",
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1630835425197-50feeba99ecd?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  portrait:
    "https://images.unsplash.com/photo-1592621385645-e41659e8aabe?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000",
  patient:
    "https://images.unsplash.com/photo-1765896387377-e293914d1e69?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000",
  certificate:
    "https://images.pexels.com/photos/8112200/pexels-photo-8112200.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  awareness1:
    "https://images.unsplash.com/photo-1683056255281-e52a141924f0?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
  awareness2:
    "https://images.unsplash.com/photo-1552196527-bffef41ef674?crop=entropy&cs=srgb&fm=jpg&q=85&w=800",
};

export const SERVICES = [
  {
    icon: "HandHeart",
    title: "Advanced Manual Therapy",
    desc: "Precise, hands-on mobilisation to release stiffness, calm pain and restore natural movement.",
  },
  {
    icon: "Flower2",
    title: "Clinical Pilates (APPI, UK)",
    desc: "Guided, rehab-focused Pilates to rebuild core stability, control and long-term strength.",
  },
  {
    icon: "Syringe",
    title: "Dry Needling (CDNT)",
    desc: "Certified needling to deactivate stubborn trigger points and relieve deep muscular pain.",
  },
  {
    icon: "Ribbon",
    title: "Kinesio Taping (CKTP)",
    desc: "Certified taping techniques to support joints, reduce swelling and aid safe recovery.",
  },
  {
    icon: "Dumbbell",
    title: "Sports Injury Rehab",
    desc: "Evidence-based return-to-play programs for sprains, strains and overuse injuries.",
  },
  {
    icon: "Bone",
    title: "Ortho & Post-Surgical Rehab",
    desc: "Structured recovery after orthopaedic surgery to rebuild strength safely and confidently.",
  },
  {
    icon: "Brain",
    title: "Neuro Physiotherapy",
    desc: "Goal-based therapy and balance retraining for neurological conditions.",
  },
  {
    icon: "Activity",
    title: "Back & Neck Pain Care",
    desc: "Root-cause assessment and correction for posture-related and chronic spinal pain.",
  },
  {
    icon: "PersonStanding",
    title: "Ergonomics & Posture",
    desc: "Practical guidance for desk workers to protect the spine and prevent recurring pain.",
  },
  {
    icon: "HeartPulse",
    title: "Women's Health Physio",
    desc: "Sensitive, personalised care for pre/post-natal recovery and pelvic health.",
  },
];

// Extra options in the "Our Specialities" dropdown
export const HOME_VISIT_TEXT =
  "Dr. Kavya Parekh or her team (depending on your location) can visit you — if you are elderly or unable to move out of the house because of pain, or it is for post-surgical rehabilitation.";
export const VIRTUAL_ITEMS = [
  "Musculoskeletal Diagnosis",
  "Targeted Rehab Exercises",
  "Mat Pilates",
  "Clinical Pilates",
];

// Options for "Select your concern / service" in the booking form
export const CONCERNS = [
  "Low back pain",
  "Neck pain",
  "Shoulder pain",
  "Upper back pain",
  "Hand pain",
  "Wrist pain",
  "Elbow pain",
  "Hip pain",
  "Thigh pain",
  "Knee pain",
  "Calf pain",
  "Ankle and foot pain",
  "Mat Pilates",
];

// Country codes for the phone field (India first / default)
export const COUNTRY_CODES = [
  { code: "+91", name: "India" },
  { code: "+44", name: "United Kingdom" },
  { code: "+1", name: "USA / Canada" },
  { code: "+61", name: "Australia" },
  { code: "+64", name: "New Zealand" },
  { code: "+971", name: "UAE" },
  { code: "+966", name: "Saudi Arabia" },
  { code: "+974", name: "Qatar" },
  { code: "+965", name: "Kuwait" },
  { code: "+968", name: "Oman" },
  { code: "+65", name: "Singapore" },
  { code: "+60", name: "Malaysia" },
  { code: "+254", name: "Kenya" },
  { code: "+27", name: "South Africa" },
  { code: "+49", name: "Germany" },
  { code: "+33", name: "France" },
  { code: "+353", name: "Ireland" },
];

export const CERTIFICATES = [
  { title: "MSc Advanced Physiotherapy", org: "United Kingdom" },
  { title: "Licensed HCPC Physiotherapist", org: "Health & Care Professions Council, UK" },
  { title: "Former Physiotherapist for NHS London", org: "via private company for National Health Service, UK" },
  { title: "BPTH", org: "Maharashtra University of Health Sciences (MUHS)" },
  { title: "Certified Pilates Instructor", org: "APPI, United Kingdom" },
  { title: "MOTPT · CKTP · CDNT", org: "Manual Therapy · Kinesio Taping · Dry Needling" },
];

export const TESTIMONIALS = [
  {
    name: "Pranita Pawar",
    tag: "Spine Surgery Recovery",
    text: "I had my spine surgery (Laminectomy and Discectomy) a month ago. I was advised by my surgeon to undergo physiotherapy for my spine recovery. Dr Kavya has been instrumental in getting me back to my independent self. I remember walking in very slow to her clinic on Day 1 and today after 5-6 sessions, I walk normally and have almost achieved independent stair climbing as well. I am highly grateful to the way she has treated me. I have not seen her once that she would rush me even if she has patients before and after, and somehow she has always been quite punctual. She has been encouraging and always has suggested and set goals with me to achieve functional independence so the surgery has been made worth doing. Thank you so much...",
  },
  {
    name: "Anita Shivalkar",
    tag: "Post-Surgical Rehab",
    text: "I underwent spine surgery and initially did not undergo proper physiotherapy rehabilitation a month after the surgery. Although the surgery was successful, I started experiencing low back pain about two months later, which began affecting my daily activities and confidence in movement. I then consulted Dr. Kavya for post-surgical rehabilitation. From the very first session, she thoroughly assessed my condition, explained the possible reasons for my pain, and guided me through a structured rehabilitation program. To my surprise, after just two sessions, I experienced nearly 90% relief in my symptoms. What impressed me most was her ability to calm me down, help me understand how I could get better and provide targeted exercises and treatment rather than just temporary pain relief. Her expertise, clear explanations, and professional approach made me feel reassured throughout the process. I highly recommend Dr. Kavya to anyone recovering from spine surgery or dealing with persistent back pain. My experience has shown me how important proper physiotherapy rehabilitation is after surgery, and I am grateful for the significant improvement I achieved in such a short time.",
  },
  {
    name: "Shruti Parekh",
    tag: "Geriatric Care",
    text: "My mother has been taking physiotherapy sessions with Dr. Kavya Parekh for her varicose veins and leg strength issues, and the improvement we've seen within just three sessions has been very encouraging. She was experiencing discomfort and weakness in her legs, but with structured exercises and careful guidance, we can already notice better strength and overall comfort. What truly stands out is her patient and gentle approach. An added bonus is that she provides written exercises and instructions in Gujarati for patients who are more comfortable with the language. This small but thoughtful gesture makes it much easier for elderly patients to follow their routine correctly at home. We're grateful for the positive results and would highly recommend her.",
  },
  {
    name: "Ketan Ladgaonkar",
    tag: "Knee & Back Pain",
    text: "Two people me and my mother are grateful for - Dr. Kavya and her other past patient (who happens to be my friend) who recommended I take my mother to her. My mother had been struggling with knee and low back issues for almost three years, which had limited her mobility and left her feeling demotivated. With Dr. Kavya's constant encouragement and clear explanations of why each part of the treatment plan was included, my mom has made a remarkable recovery. She treated my mother like hers, even light-heartedly scolded her when she did not stick to her advice. She is now 90% better and hopefully more in the next couple of sessions! We need more physios like her in India. Thanks Dr Kavya..",
  },
  {
    name: "Smitesh Sheth",
    tag: "Chronic Pain",
    text: "Dr Kavya is extraordinary. No two words about the judgement of Dr Kavya. Have personally experienced it since last 6 to 7 sessions. Her approach is sharp, logical & addresses the core problematic area because of her international experience & exposure. I have been able to address my decade long issue under her guidance. Would 100% recommend Dr to whosoever needs a treatment in the area she specialises in.",
  },
];

export const AWARENESS = [
  {
    img: "awareness1",
    title: "Not all shoulder pain is a frozen shoulder",
    snippet:
      "Pain when lifting your arm may come from the neck, nerves, tendons or the rotator cuff. A proper assessment finds the real cause.",
  },
  {
    img: "awareness2",
    title: "Don't ignore pain that lingers",
    snippet:
      "Pushing through persistent pain can make things worse. Early, gentle intervention almost always means faster recovery.",
  },
  {
    img: "patient",
    title: "Posture is a habit, not a pose",
    snippet:
      "Small daily changes in how you sit and move protect your spine far more than one perfect stretch.",
  },
];

export const FAQS = [
  {
    q: "Do I need a doctor's referral to book?",
    a: "No referral is needed. You can book a physiotherapy assessment directly and we'll guide you from there.",
  },
  {
    q: "What should I expect in the first session?",
    a: "A thorough, unhurried assessment where we listen to your history, examine the area of concern, and explain a clear treatment plan.",
  },
  {
    q: "Do you offer clinical Pilates and home visits?",
    a: "Yes. As an APPI (UK) certified instructor, rehab-focused Pilates is available, along with home visits and guided virtual consultations.",
  },
  {
    q: "How many sessions will I need?",
    a: "It depends on your condition, but we always aim for the fewest sessions needed. We never over-treat.",
  },
];
