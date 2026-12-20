import bcryptjs from "bcryptjs";

export const isDemoMode = () => !process.env.MONGO;

export const JWT_SECRET =
  process.env.JWT_SECRET || "vision-estate-portfolio-demo-secret-2026";

const now = Date.now();
const daysAgo = (n) => new Date(now - n * 86400000).toISOString();

const SEED_USERS = [
  {
    _id: "demo-user-1",
    username: "demouser",
    email: "demo@visionestate.com",
    password: bcryptjs.hashSync("demo1234", 10),
    avatar:
      "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
    createdAt: daysAgo(30),
    updatedAt: daysAgo(1),
  },
];

const SEED_LISTINGS = [
  {
    _id: "listing-1",
    name: "Modern Glass Villa with Pool",
    description:
      "Stunning contemporary villa featuring floor-to-ceiling windows, an infinity pool, chef's kitchen, and panoramic hillside views.",
    address: "742 Evergreen Terrace, Beverly Hills, CA",
    regularPrice: 1250000,
    discountPrice: 1125000,
    bathrooms: 4,
    bedrooms: 5,
    furnished: true,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(2),
  },
  {
    _id: "listing-2",
    name: "Sunlit Suburban Family Home",
    description:
      "Spacious two-story home with a landscaped backyard, open-concept living area, newly renovated bathrooms, and quiet cul-de-sac location.",
    address: "118 Maple Grove Lane, Austin, TX",
    regularPrice: 685000,
    discountPrice: 649000,
    bathrooms: 3,
    bedrooms: 4,
    furnished: false,
    parking: true,
    type: "sale",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(4),
  },
  {
    _id: "listing-3",
    name: "Waterfront Luxury Residence",
    description:
      "Architectural masterpiece right by the water with private patio, high ceilings, smart home controls, and abundant natural light.",
    address: "290 Harbor Point Drive, Miami, FL",
    regularPrice: 4800,
    discountPrice: 4200,
    bathrooms: 3,
    bedrooms: 3,
    furnished: true,
    parking: true,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(6),
  },
  {
    _id: "listing-4",
    name: "Minimalist Downtown Residence",
    description:
      "Sleek modern apartment with designer finishes, spacious balcony, walk-in closets, and convenient access to cafes and transit.",
    address: "450 Mercer Street, Seattle, WA",
    regularPrice: 3100,
    discountPrice: 2850,
    bathrooms: 2,
    bedrooms: 2,
    furnished: true,
    parking: false,
    type: "rent",
    offer: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(8),
    updatedAt: daysAgo(8),
  },
  {
    _id: "listing-5",
    name: "Scandinavian Garden Retreat",
    description:
      "Bright timber-and-glass residence surrounded by lush greenery, offering peaceful indoor-outdoor living and a private study.",
    address: "83 Pine Ridge Road, Portland, OR",
    regularPrice: 790000,
    discountPrice: 0,
    bathrooms: 3,
    bedrooms: 3,
    furnished: false,
    parking: true,
    type: "sale",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(10),
    updatedAt: daysAgo(10),
  },
  {
    _id: "listing-6",
    name: "Contemporary Courtyard Estate",
    description:
      "Generous corner-lot estate with wraparound courtyard, chef-grade stainless appliances, dual living rooms, and three-car garage.",
    address: "1602 Oakmont Avenue, Denver, CO",
    regularPrice: 940000,
    discountPrice: 0,
    bathrooms: 4,
    bedrooms: 4,
    furnished: true,
    parking: true,
    type: "sale",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(12),
    updatedAt: daysAgo(12),
  },
  {
    _id: "listing-7",
    name: "Charming Parkview Townhouse",
    description:
      "Classic exterior with refreshed modern interiors, hardwood floors, bright kitchen nook, and steps away from the central park.",
    address: "27 Linden Place, Chicago, IL",
    regularPrice: 2700,
    discountPrice: 0,
    bathrooms: 2,
    bedrooms: 3,
    furnished: false,
    parking: true,
    type: "rent",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(14),
    updatedAt: daysAgo(14),
  },
  {
    _id: "listing-8",
    name: "Cozy Craftsman Bungalow",
    description:
      "Inviting bungalow featuring a welcoming front porch, custom built-ins, updated kitchen, and sunny fenced garden.",
    address: "619 Cedar Street, Nashville, TN",
    regularPrice: 2150,
    discountPrice: 0,
    bathrooms: 2,
    bedrooms: 2,
    furnished: true,
    parking: true,
    type: "rent",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(16),
    updatedAt: daysAgo(16),
  },
  {
    _id: "listing-9",
    name: "Executive Hillside Residence",
    description:
      "Expansive hillside home with manicured lawns, outdoor dining terrace, home theater, and private guest suite.",
    address: "330 Summit Crest Way, San Diego, CA",
    regularPrice: 1480000,
    discountPrice: 0,
    bathrooms: 5,
    bedrooms: 5,
    furnished: true,
    parking: true,
    type: "sale",
    offer: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    ],
    userRef: "demo-user-1",
    createdAt: daysAgo(18),
    updatedAt: daysAgo(18),
  },
];

export function getDemoStore() {
  if (!globalThis.__visionEstateDemo) {
    globalThis.__visionEstateDemo = {
      users: SEED_USERS.map((u) => ({ ...u })),
      listings: SEED_LISTINGS.map((l) => ({
        ...l,
        imageUrls: [...l.imageUrls],
      })),
      nextUserId: 2,
      nextListingId: 10,
    };
  }
  return globalThis.__visionEstateDemo;
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: Boolean(process.env.VERCEL),
  };
}
