export type ServiceOption =
  | 'Junk Removal'
  | 'Landscaping'
  | 'Lawn Mowing'
  | 'Winter Membership';

export const CONTACT_INFO = {
  phoneDisplay: '+1 (403) 923-8699',
  phoneHref: 'tel:+14039238699',
  smsHref: 'sms:+14039238699',
  email: 'novairepropertyservices@gmail.com',
  emailHref: 'mailto:novairepropertyservices@gmail.com',
  instagramUrl: 'https://www.instagram.com/novairepropertyservices/',
  instagramHandle: '@novairepropertyservices',
  facebookUrl: 'https://www.facebook.com/people/Novaire-Property-Services/61593654964817/',
};

export const NOVAIRE_MAPS_URL =
  'https://www.google.com/maps/place/Novaire+Property+Services/@51.0156572,-114.1105566,11z/data=!4m15!1m8!3m7!1s0x8fcb22d8dfb83e35:0xe43074ea3f1f4827!2sNovaire+Property+Services!8m2!3d51.0125833!4d-114.1485956!10e5!16s%2Fg%2F11zf21yj_q!3m5!1s0x8fcb22d8dfb83e35:0xe43074ea3f1f4827!8m2!3d51.0125833!4d-114.1485956!16s%2Fg%2F11zf21yj_q?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

export const NOVAIRE_LOCATION = {
  lat: 51.0125833,
  lng: -114.1485956,
};

export const SERVICE_AREA_VIEWPORTS = {
  calgary: {
    center: { lat: 51.0156572, lng: -114.1105566 },
    zoom: 11,
  },
  nearby: {
    center: { lat: 51.0447, lng: -114.0719 },
    zoom: 9,
  },
};

export const NOVAIRE_MAPS_EMBED_URLS = {
  calgary:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m12!1m8!1m3!1d160652.34699740214!2d-114.1485956!3d51.0125833!3m2!1i1024!2i768!4f13.1!2m1!1sNovaire+Property+Services,+Calgary,+AB!6i11',
  nearby:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m12!1m8!1m3!1d642164.26537596365!2d-114.0719!3d51.0447!3m2!1i1024!2i768!4f13.1!2m1!1sNovaire+Property+Services,+Calgary,+AB!6i9',
};

export const IMAGES = {
  heroProperty:
    'https://lh3.googleusercontent.com/aida/ALJJyrBNNuPeCGoIfJByR_f5PQJLzCpj0hacYopepGT89lZPf24TskGhM_McJtWIAvkThl1zOUwiBms7j4G_8-LPLPWCZiBxhK-20mDktzjRWhS4cHbQKoMBs7umK6JwemSu2_4LAnjT8Gq1pEI2zlPzKgD-OleF5mLZklK89AoWsbVc7wb6x9UDImIJmPyLq0nBlHAUAXWZCWvBR75UT-HjFMjOFGT0C9vYei-v4TuutEllrvpa6F_uTdUCGm6i9yQaCw',
  logoWhite:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxG9OqmUw9TN_Az1plcZ9u9y_o8QQzmBTQf8zo35UDDCmfMYWZcoPkL4ejpIOIfwVmdyWLahCx33fECHWzraR9CRw_KrGzhG0JO26jSOLlOnf5Xcxwkq428zaKlySaoy8eGA893NW63d5IAP_Vh-bqZ4jT9CQoH0cqiJpF1gS6atzeuBPJKbOtFShBQMH4YUeMFbQ9HilxwuNq37JhyiR_euoDZjDqlTiIs_wc0iPp2SCQuFJt822KNwNS',
  aboutCrewHauling:
    'https://lh3.googleusercontent.com/aida/ALJJyrCdch9wztgTf2Xf2MglguvQlfjhLStUADvfd9fUp_MyO9znE09RB_EGlt9yTuh-T6gI7jhTr0dRsYzkOSToA1y0XovhhkqBjkSKodA84MKpME_BhYxuguRCVDx-ZAhdeDjUA6y0m7l20KY-qaGC60bz7mKRYS5srltCnqYbqhQqjakIXXEhfQnc6x5B_Scmz8nU5Rimis7FjEBuIWbFQP3jl2C-xCCmy-JrW2LchbHSk1xATTKFCFdIfg2JzOY',
  serviceJunkRemoval:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-5nt8lM14Mei6lPV8LTZmKOpth0Obt6gVgfzYlRD0PDU8_4fCbAf0_SY1jU1rdGrXt_mvLZxdoGTc2SrxXoaG9-l7VI9ipzdbQoZF4-sGnE2ESEOWHCI7zF9YZXT43MW2ZeIfWYbheb24mMwyC6ENQb4Sqhx3UkkNZ8kUm0eIN7U_dG-Yo-OgJ9LiwY3D48NNRv6vCsC_a1UQ5n-EIIZuLHS5ym2Co66KBaja0mdflxf6O117MS1qeH62poCung',
  serviceLandscaping:
    'https://lh3.googleusercontent.com/aida/ALJJyrDa-V5tzhCbixNcqP8dn8z2c0qV3Hdh1BPO07pQAUVszf0-JH32kOSSCZSauwpWR0dxk85fe94dt8aWznNJChqMhwe3mzKCwG7QIfQd1vyHpOhTKkDkUzMZ8bYDO_daBD71AX61iSRw7RaP33KQv9p5Ask95hf0_n4GQFKqJWZMbTvBc5zAmkWrKgp5YxHECjJI-sQhTvKX75z2OFCYvdcVHLlG8BR7uoylZA_Z2DBR11106ZsiogKIUXnAX_Q',
  serviceLawnMowing:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrfQm1ay9-BnHKLEHxrVNw0zGGuB1SovUqMNro6ik2cjw43LvyrWRoHQZWwR8ub_gCT_V-egAGUagBhuI4V8-Q28UME4tVaH_fQ7aI78EbCY39MR_Qk3nV7N66gLf7GOk2wQwxoCVUZl8moqNiJplpMpz8y-p4pk2V_O4ZvcxLHrMIscnLSZckYEs0ZvUTEm47rbJpjTOx9Y1nF6ggPvMpIZjJNKUEycyp2GJbKK3LbILW6LqLHx1SFAST76zH',
  serviceWinterMemberships:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_aQJp4R5FHJdq-dqWKNAnX-xo9d08oYfGrQzgWgehBavSKBhtVER__eBUWy73cYwQInjZBFb3fxJCawgSKS3EcwZyOPqq_TwYYV8QPva_Op3O0J8HGMTtz7HrKjgpOXDaklhrgRkvL66MRjPIn-qxCf-l5tGR9tL983yAKgOQTcUuuH1BPV413v_IMTlTUJO5LNRxs3jTlv8qmrUH4lBS8X-nrvd2QBwMZw686kenU0fWAv-BXRRfbmJUBjeRBwvPlTghrw',
  bannerSpaceBack:
    'https://lh3.googleusercontent.com/aida/ALJJyrBfBKAZdR9ht75QByhBTv1UoIgtU0wMu1eYoUraAce3l0A1096JAswAB6AdQRHUYhDmSvuLfjMV2w8uiPRQXe-BkhkMYFLh6iUbwYhvw_dB9GoZ-EXtcr8KZdyLTlVlnqSt0B7_VtJ_T1lEgygqLWNVcrWKKp_QRHIzjouTvQSUfL__qR72f5F5FjZCOrJnEKwLaVRZrBbA_wzelTw2o8vpRE8r0UURGp-EoARpdU7n0KRvj6iH-A5f4FDZ4Q',
  calgaryServiceMap:
    'https://lh3.googleusercontent.com/aida/ALJJyrDMxZV-pwCMdLWjQbGV0JQo0wcY0UpOBf4Pz3n0ww3xmB2_KExaBx4YOKRamS9kzS1hmeRvyyApUIlfAfr66AP201-YjJarzdMXoo130HEFhQW4OrNrsz5asDXU1ZDbu22YG5gEzCetfa-q5HDcnZMPvmXbWCKvd65veUSON_3KNwlnoqnXK8Fxrvu6Qn8Zc0rriNUw9H4Yi8RYDpyAdjq-xIwmslx9k4tQ4MaOS4A5rBCVqyjsOeOQjnPtd_A',
  junkGarageBefore: '/src/assets/images/junk_garage_before_1797315162992.jpg',
  junkGarageAfter: '/src/assets/images/junk_garage_after_1797315162707.jpg',
  junkYardBefore: '/src/assets/images/junk_yard_before_1797315163125.jpg',
  junkYardAfter: '/src/assets/images/junk_yard_after_1797315162689.jpg',
};

export interface BeforeAfterWorkItem {
  id: string;
  title: string;
  location: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  flipAfterHorizontal?: boolean;
}

export const BEFORE_AFTER_WORKS: BeforeAfterWorkItem[] = [
  {
    id: 'garage-cleanout',
    title: 'Two-Car Garage Cleanout',
    location: 'NW Calgary',
    summary:
      'Removed worn furniture, mattresses, stacked moving boxes, scrap lumber, and finished with a full floor sweep.',
    beforeImage: IMAGES.junkGarageBefore,
    afterImage: IMAGES.junkGarageAfter,
    beforeAlt:
      'Two-car residential garage in Calgary packed with old furniture, cardboard boxes, mattress, and clutter before junk removal',
    afterAlt:
      'Completely cleared and freshly swept two-car residential garage in Calgary after junk removal',
  },
  {
    id: 'driveway-reno-debris',
    title: 'Driveway & Renovation Debris',
    location: 'SW Calgary',
    summary:
      'Hauled away torn-out cabinetry, construction scrap wood, contractor bags, and leftover patio clutter.',
    beforeImage: IMAGES.junkYardBefore,
    afterImage: IMAGES.junkYardAfter,
    beforeAlt:
      'Calgary residential driveway piled with torn-out cabinets, contractor bags, and renovation scrap wood before removal',
    afterAlt:
      'Spotless cleared concrete driveway and tidy side yard in Calgary after Novaire junk removal',
    flipAfterHorizontal: true,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Our Work', href: '#on-the-job' },
  { label: 'Contact', href: '#contact' },
];

export const MARQUEE_ITEMS: { icon: string; label: string; service?: ServiceOption }[] = [
  { icon: 'local_shipping', label: 'Junk Removal', service: 'Junk Removal' },
  { icon: 'park', label: 'Landscaping', service: 'Landscaping' },
  { icon: 'grass', label: 'Lawn Mowing', service: 'Lawn Mowing' },
  { icon: 'ac_unit', label: 'Winter Memberships', service: 'Winter Membership' },
  { icon: 'inventory_2', label: 'Estate Cleanouts', service: 'Junk Removal' },
];

export const QUOTE_CHECKLIST = [
  'Free, no-obligation on-site and photo estimates before any work starts.',
  'Residential, commercial, and estate cleanouts handled by one local crew.',
  'Full-season landscaping, lawn mowing, and winter snow memberships available.',
  'Responsible sorting, donation drop-offs, and proper Calgary disposal.',
];

export const COVERAGE_CARDS = [
  {
    kicker: 'Primary Service Area',
    badge: null,
    title: 'Calgary',
    description: 'NW, NE, SW, and SE residential neighbourhoods and commercial properties.',
    cta: 'View Coverage',
    href: '#service-area',
  },
  {
    kicker: 'Surrounding Region',
    badge: 'Regional',
    title: 'Nearby Communities',
    description: 'Airdrie, Cochrane, Okotoks, Chestermere, and surrounding acreages.',
    cta: 'See Communities',
    href: '#service-area',
  },
  {
    kicker: 'Upfront Estimates',
    badge: 'No Obligation',
    title: 'Free Quotes',
    description: 'Clear estimates based on what needs to be hauled or maintained—never guesswork.',
    cta: 'Request Quote',
    href: '#quote',
  },
];

export const CORE_HIGHLIGHTS = [
  {
    title: 'Junk Removal',
    subtitle: 'Residential, garage & commercial hauling',
  },
  {
    title: 'Free Quotes',
    subtitle: 'No-obligation estimates before we lift',
  },
  {
    title: 'Calgary',
    subtitle: 'Locally operated across all quadrants',
  },
];

export const SERVICES: {
  title: string;
  serviceValue: ServiceOption;
  description: string;
  image: string;
  alt: string;
}[] = [
  {
    title: 'Junk Removal',
    serviceValue: 'Junk Removal',
    description:
      'Furniture, appliances, garage cleanouts, renovation debris, and yard waste hauling.',
    image: IMAGES.serviceJunkRemoval,
    alt: 'Calgary junk removal crew loading a work truck',
  },
  {
    title: 'Landscaping',
    serviceValue: 'Landscaping',
    description:
      'Sod installation, garden bed refreshes, mulch, rock work, and seasonal yard cleanups.',
    image: IMAGES.serviceLandscaping,
    alt: 'Freshly mulched garden beds and stone edging',
  },
  {
    title: 'Lawn Mowing',
    serviceValue: 'Lawn Mowing',
    description:
      'Scheduled residential mowing, string trimming, edging, and clean clippings removal.',
    image: IMAGES.serviceLawnMowing,
    alt: 'Freshly mowed striped residential lawn',
  },
  {
    title: 'Winter Memberships',
    serviceValue: 'Winter Membership',
    description:
      'Recurring residential snow shoveling and walkway clearing plans for Calgary winters.',
    image: IMAGES.serviceWinterMemberships,
    alt: 'Cleared concrete residential driveway after Calgary snowfall',
  },
];

export const HAUL_ITEMS = [
  'Furniture & Mattresses',
  'Appliances & E-Waste',
  'Garage & Shed Cleanouts',
  'Renovation Debris',
  'Yard Waste & Branches',
  'Estate Cleanouts',
  'Office & Retail Junk',
  'Cardboard & Packaging',
];

export const SERVICE_AREA_DETAILS = {
  calgary: {
    label: 'All Calgary Quadrants',
    summary:
      'Daily routes across NW, NE, SW, and SE Calgary neighbourhoods including Beltline, Tuscany, Mahogany, Signal Hill, and Bridgeland.',
  },
  nearby: {
    label: 'Nearby Communities',
    summary:
      'Scheduled full-load hauling and seasonal property maintenance in Airdrie, Cochrane, Okotoks, Chestermere, and Springbank acreages.',
  },
};

export const REVIEW_CARDS = [
  {
    name: 'Wada Terefe',
    timeframe: '1 week ago',
    category: 'Property Services',
    quote:
      'Very satisfied with the service from them. Great pricing and super friendly people. Easy to deal with and overall a great experience. Definitely recommend!',
  },
  {
    name: 'Yuftahie Fessehazion',
    timeframe: '2 months ago',
    category: 'Verified Client',
    quote:
      'Really happy with the work they did. They were quick, did a solid job, and the price was fair. No complaints at all. I’d definitely recommend them and use them again.',
  },
  {
    name: 'Senait Negash',
    timeframe: '2 months ago',
    category: 'Summer Plan',
    quote:
      'Wonderful time working with these gentlemen. I’ve been on their summer plan for a few months now and every time they never disappoint, coming on time every scheduled appointment and doing a phenomenal job. Will definitely call them back for next summer!',
  },
  {
    name: 'Firdos Ayambic',
    timeframe: '2 months ago',
    category: 'Yard Care',
    quote:
      'Absolutely amazing service! These guys did an incredible job transforming my yard. They were able to come on short notice, gave me a fair quote, and got the work done quickly and efficiently. You can tell they take pride in what they do.',
  },
  {
    name: 'Cabin Nova',
    timeframe: '2 months ago',
    category: 'Landscaping',
    quote:
      'Really happy with the work! The crew was professional, showed up on time, and did a great job with the landscaping. Everything was cleaned up nicely afterward, and the final result turned out better than expected. Would definitely recommend them to anyone looking for reliable landscaping work.',
  },
  {
    name: 'Yousef Jacob',
    timeframe: '2 months ago',
    category: 'Mulch & Landscaping',
    quote:
      'Had them install 6 yards of mulch. Crew showed up on time, did clean work, and the finished product looks sharp. Fair price, zero hassle. Highly recommend.',
  },
  {
    name: 'Nehan Zahid',
    timeframe: '3 months ago',
    category: 'Lawn & Landscaping',
    quote:
      'I called these guys to get some grass work done, and they ended up doing an amazing job. They were professional, hardworking, and made everything look way better than I expected. I’m super happy with how everything turned out and would definitely recommend them to anyone looking for landscaping work!',
  },
  {
    name: 'Leah Yoseph',
    timeframe: '3 days ago',
    category: 'Junk Removal',
    quote:
      'Great and fair pricing on junk removal. Will definitely hire them again in the future.',
  },
  {
    name: 'Shahvez A',
    timeframe: '2 months ago',
    category: 'Property Services',
    quote:
      'Great experience with Novaire Property Services! The team was professional, friendly, and did a great job. Everything was handled smoothly and efficiently. I would definitely recommend them to anyone looking for reliable property services!',
  },
  {
    name: 'Aaron Begzada',
    timeframe: '3 months ago',
    category: 'Yard Care',
    quote:
      'This company transformed my yard, came on a short notice. 100 percent recommend these guys as they are very efficient and did work with ease; good quotes, and they are great at what they do.',
  },
  {
    name: 'Urwa Kazmi',
    timeframe: '2 months ago',
    category: 'Verified Client',
    quote:
      'Very reasonable price and amazing work done! I recommend this highly, very exceptional work. Well done!',
  },
  {
    name: 'Nahum Yoseph',
    timeframe: '3 months ago',
    category: 'Landscaping',
    quote:
      'Every other landscaping company was over charging and these guys gave me a good price and finished the job very well. Would highly recommend.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What items do you take for junk removal?',
    answer:
      'We haul household furniture, mattresses, appliances, electronics, garage clutter, renovation debris, yard waste, and commercial junk. Hazardous chemicals and wet paint are excluded.',
  },
  {
    question: 'Do I need to move items to the curb first?',
    answer:
      'No. Our crew removes items from garages, basements, backyards, or commercial suites and sweeps up the area once loaded.',
  },
  {
    question: 'How do estimates work?',
    answer:
      'Request a free estimate online or by phone. We confirm the scope and provide an upfront quote before we begin any hauling.',
  },
  {
    question: 'Which Calgary areas do you serve?',
    answer:
      'We serve all four quadrants of Calgary as well as nearby communities including Airdrie, Cochrane, Okotoks, and Chestermere.',
  },
  {
    question: 'Can I bundle junk removal with yard or winter care?',
    answer:
      'Yes. Many Calgary clients pair a garage or yard cleanout with seasonal landscaping, lawn mowing, or a winter snow membership.',
  },
];
