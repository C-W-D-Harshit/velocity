import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const sneakers = [
  {
    slug: "air-phantom-x",
    name: "Air Phantom X",
    tagline: "Vanish into velocity",
    description:
      "The Air Phantom X redefines lightweight performance with an ultra-responsive foam midsole and breathable knit upper. Engineered for runners who demand speed without sacrificing comfort on long distances.",
    price: 189.0,
    category: "Running",
    featured: true,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Triple Black", value: "#0a0a0a", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" },
      { name: "Bone White", value: "#f5f5dc", imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80" },
      { name: "Electric Blue", value: "#2563eb", imageUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80" },
    ],
  },
  {
    slug: "urban-drift-90",
    name: "Urban Drift 90",
    tagline: "Street-ready, stadium-tested",
    description:
      "Inspired by 90s basketball culture, the Urban Drift 90 features a chunky sole unit, premium suede overlays, and a padded collar for all-day street comfort. A lifestyle icon reimagined.",
    price: 159.0,
    category: "Lifestyle",
    featured: true,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Storm Grey", value: "#6b7280", imageUrl: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80" },
      { name: "Rust Orange", value: "#ea580c", imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80" },
    ],
  },
  {
    slug: "velocity-pro-carbon",
    name: "Velocity Pro Carbon",
    tagline: "Carbon-plated speed machine",
    description:
      "Built for race day. The carbon fiber plate provides explosive energy return, while the nitrogen-infused foam delivers cushioning that lasts the full 26.2 miles. Your new PR starts here.",
    price: 249.0,
    category: "Running",
    featured: true,
    sizes: [7, 8, 9, 10, 11, 12, 13, 14],
    colors: [
      { name: "Volt Green", value: "#84cc16", imageUrl: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80" },
      { name: "Midnight Navy", value: "#1e3a5f", imageUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80" },
      { name: "Pure White", value: "#ffffff", imageUrl: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80" },
    ],
  },
  {
    slug: "cloud-walker-elite",
    name: "Cloud Walker Elite",
    tagline: "Walk on nothing",
    description:
      "Maximum cushion, zero compromise. The triple-stack foam midsole absorbs every step while the engineered mesh upper keeps your feet cool during all-day wear. The ultimate comfort sneaker.",
    price: 179.0,
    category: "Lifestyle",
    featured: true,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Cloud White", value: "#fafafa", imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80" },
      { name: "Shadow Black", value: "#171717", imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80" },
      { name: "Dusty Rose", value: "#d4a0a0", imageUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80" },
    ],
  },
  {
    slug: "terra-grip-trail",
    name: "Terra Grip Trail",
    tagline: "Own the mountain",
    description:
      "Aggressive Vibram outsole lugs grip any terrain. The waterproof GORE-TEX liner keeps feet dry through streams and mud. Built for trail runners who don't stop for weather.",
    price: 199.0,
    category: "Trail",
    featured: true,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Earth Brown", value: "#78350f", imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80" },
      { name: "Forest Green", value: "#166534", imageUrl: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80" },
    ],
  },
  {
    slug: "neon-surge-v2",
    name: "Neon Surge V2",
    tagline: "Light the track",
    description:
      "Second generation of our most electrifying training shoe. Updated with a wider toe box, improved heel lockdown, and a glow-in-the-dark outsole. Designed for those who train after dark.",
    price: 169.0,
    category: "Training",
    featured: true,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Neon Yellow", value: "#facc15", imageUrl: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80" },
      { name: "Hot Pink", value: "#ec4899", imageUrl: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=800&q=80" },
      { name: "Cyber Lime", value: "#a3e635", imageUrl: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&q=80" },
    ],
  },
  {
    slug: "retro-court-77",
    name: "Retro Court 77",
    tagline: "Heritage never fades",
    description:
      "A faithful recreation of the 1977 court classic with modern comfort upgrades. Full-grain leather upper, vintage gum rubber outsole, and a memory foam insole. Timeless style that transcends trends.",
    price: 129.0,
    category: "Lifestyle",
    featured: true,
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Vintage White", value: "#fffbeb", imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80" },
      { name: "Navy/Red", value: "#1e3a5f", imageUrl: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&q=80" },
      { name: "Forest/Cream", value: "#166534", imageUrl: "https://images.unsplash.com/photo-1603787081207-362bcef7c144?w=800&q=80" },
    ],
  },
  {
    slug: "apex-basketball-1",
    name: "Apex Basketball 1",
    tagline: "Rise to the rim",
    description:
      "Court-ready with a full-length Zoom Air unit for responsive cushioning on every cut and jump. The herringbone traction pattern grips the hardwood, and the high-top design locks in your ankle.",
    price: 219.0,
    category: "Basketball",
    featured: true,
    sizes: [8, 9, 10, 11, 12, 13, 14],
    colors: [
      { name: "Bred Red", value: "#dc2626", imageUrl: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800&q=80" },
      { name: "Icy White", value: "#f8fafc", imageUrl: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=80" },
    ],
  },
  {
    slug: "stealth-slip-on",
    name: "Stealth Slip-On",
    tagline: "Zero laces, full style",
    description:
      "The laceless design features an elastic band system that adapts to your foot shape. Premium woven textile upper with a sleek silhouette makes this the go-to shoe for effortless style.",
    price: 119.0,
    category: "Lifestyle",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Charcoal", value: "#374151", imageUrl: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80" },
      { name: "Tan", value: "#d2b48c", imageUrl: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80" },
    ],
  },
  {
    slug: "flux-trainer-360",
    name: "Flux Trainer 360",
    tagline: "Every direction, every day",
    description:
      "Built for versatile gym training with a flat, wide base for stability during lifts and a flexible forefoot for cardio sessions. The multi-directional outsole pattern handles lateral movements with confidence.",
    price: 149.0,
    category: "Training",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Wolf Grey", value: "#9ca3af", imageUrl: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80" },
      { name: "Black/Red", value: "#0a0a0a", imageUrl: "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=800&q=80" },
      { name: "Arctic Blue", value: "#67e8f9", imageUrl: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80" },
    ],
  },
  {
    slug: "aero-glide-foam",
    name: "Aero Glide Foam",
    tagline: "Float through miles",
    description:
      "Our softest ride yet. The dual-density foam midsole transitions smoothly from heel strike to toe-off. The seamless knit upper moves with your foot for a sock-like fit that reduces irritation.",
    price: 169.0,
    category: "Running",
    featured: false,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Glacier Blue", value: "#bfdbfe", imageUrl: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80" },
      { name: "Coral Pink", value: "#fb7185", imageUrl: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=800&q=80" },
    ],
  },
  {
    slug: "summit-peak-gtx",
    name: "Summit Peak GTX",
    tagline: "Waterproof ascent",
    description:
      "Technical trail shoe with a GORE-TEX membrane, reinforced toe cap, and rock plate protection. The Megagrip outsole handles wet rock and loose gravel with authority. Conquer any summit.",
    price: 229.0,
    category: "Trail",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Slate Blue", value: "#475569", imageUrl: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&q=80" },
      { name: "Burnt Orange", value: "#c2410c", imageUrl: "https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=800&q=80" },
    ],
  },
  {
    slug: "heritage-suede-low",
    name: "Heritage Suede Low",
    tagline: "Classic reborn",
    description:
      "Premium pig suede upper with a vulcanized rubber sole. The padded tongue and collar provide old-school comfort while the slim profile keeps the silhouette clean. A wardrobe essential.",
    price: 109.0,
    category: "Lifestyle",
    featured: false,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Amber", value: "#d97706", imageUrl: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=800&q=80" },
      { name: "Olive Drab", value: "#4d7c0f", imageUrl: "https://images.unsplash.com/photo-1618677603286-0ec56cb948c5?w=800&q=80" },
      { name: "Burgundy", value: "#881337", imageUrl: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80" },
    ],
  },
  {
    slug: "tempo-sprint-elite",
    name: "Tempo Sprint Elite",
    tagline: "Explosive first step",
    description:
      "Designed for sprinters and speed trainers. The ultra-rigid plate transfers 100% of your force into forward motion. Minimal stack height keeps you connected to the track for maximum feedback.",
    price: 199.0,
    category: "Running",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Racing Red", value: "#b91c1c", imageUrl: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&q=80" },
      { name: "Carbon Black", value: "#18181b", imageUrl: "https://images.unsplash.com/photo-1581068505590-6849db0e279b?w=800&q=80" },
    ],
  },
  {
    slug: "zen-recovery-slide",
    name: "Zen Recovery Slide",
    tagline: "Post-run bliss",
    description:
      "Ultra-soft EVA foam contours to your foot for maximum recovery after intense sessions. The open-toe design lets feet breathe while the textured footbed stimulates circulation.",
    price: 59.0,
    category: "Recovery",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Onyx", value: "#27272a", imageUrl: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&q=80" },
      { name: "Sage", value: "#86efac", imageUrl: "https://images.unsplash.com/photo-1575456456278-936c89ccdb7b?w=800&q=80" },
    ],
  },
  {
    slug: "metro-knit-runner",
    name: "Metro Knit Runner",
    tagline: "City miles, zero weight",
    description:
      "Engineered for the urban commuter. The one-piece knit upper is machine washable, the foam midsole absorbs pavement shock, and reflective details keep you visible on evening runs through the city.",
    price: 139.0,
    category: "Running",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Asphalt Grey", value: "#52525b", imageUrl: "https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80" },
      { name: "Signal Yellow", value: "#eab308", imageUrl: "https://images.unsplash.com/photo-1578116922645-3976907a7671?w=800&q=80" },
      { name: "Midnight", value: "#0f172a", imageUrl: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80" },
    ],
  },
  {
    slug: "powerhouse-lift",
    name: "Powerhouse Lift",
    tagline: "Plant and pull",
    description:
      "Purpose-built for weightlifting with a raised heel, rigid TPU heel counter, and a flat outsole that grips the platform. Metatarsal strap locks your midfoot for heavy squats and cleans.",
    price: 179.0,
    category: "Training",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Gym Red", value: "#dc2626", imageUrl: "https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=800&q=80" },
      { name: "Iron Grey", value: "#6b7280", imageUrl: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=800&q=80" },
    ],
  },
  {
    slug: "nova-high-top",
    name: "Nova High-Top",
    tagline: "Elevate every fit",
    description:
      "Premium leather high-top with quilted collar padding and a thick platform sole. Bold proportions and luxe materials make this the statement piece your rotation needs.",
    price: 199.0,
    category: "Lifestyle",
    featured: false,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Cream", value: "#fffdd0", imageUrl: "https://images.unsplash.com/photo-1600181516264-3ea807ff44b9?w=800&q=80" },
      { name: "Obsidian", value: "#1c1917", imageUrl: "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80" },
    ],
  },
  {
    slug: "enduro-trail-max",
    name: "Enduro Trail Max",
    tagline: "Ultra distance, ultra grip",
    description:
      "Built for ultra-marathon trail runners. The 32mm stack height provides protection on the longest runs, while the gaiter attachment system keeps debris out. 100-mile ready.",
    price: 239.0,
    category: "Trail",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Trail Tan", value: "#a16207", imageUrl: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=80" },
      { name: "Pine Green", value: "#14532d", imageUrl: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=800&q=80" },
    ],
  },
  {
    slug: "prism-react-360",
    name: "Prism React 360",
    tagline: "React to everything",
    description:
      "The React foam wraps around your entire foot for 360 degrees of responsive cushioning. Flyknit upper with targeted support zones adapts to your foot's natural movement throughout the day.",
    price: 179.0,
    category: "Running",
    featured: false,
    sizes: [6, 7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Multi-Color", value: "#8b5cf6", imageUrl: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&q=80" },
      { name: "Platinum", value: "#e5e7eb", imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80" },
      { name: "Lava Red", value: "#ef4444", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" },
    ],
  },
  {
    slug: "boardwalk-canvas",
    name: "Boardwalk Canvas",
    tagline: "Summer in a shoe",
    description:
      "Organic cotton canvas upper with a waxed finish for light water resistance. The rope-wrapped midsole nods to classic espadrille construction while the rubber outsole provides modern traction.",
    price: 89.0,
    category: "Lifestyle",
    featured: false,
    sizes: [6, 7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Washed Blue", value: "#60a5fa", imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80" },
      { name: "Sun Bleached", value: "#fef3c7", imageUrl: "https://images.unsplash.com/photo-1603787081207-362bcef7c144?w=800&q=80" },
    ],
  },
  {
    slug: "blitz-court-low",
    name: "Blitz Court Low",
    tagline: "Quick feet, clean looks",
    description:
      "Low-profile court shoe with a perforated leather upper for breathability. The herringbone outsole provides multidirectional traction for tennis, pickleball, or everyday wear.",
    price: 129.0,
    category: "Court",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "White/Green", value: "#ffffff", imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80" },
      { name: "White/Navy", value: "#f8fafc", imageUrl: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&q=80" },
    ],
  },
  {
    slug: "shadow-knit-mid",
    name: "Shadow Knit Mid",
    tagline: "Dark energy, soft landing",
    description:
      "Mid-cut knit collar provides ankle support without bulk. The blacked-out aesthetic features tonal branding and a matte finish on every component. For those who keep a low profile with high standards.",
    price: 169.0,
    category: "Lifestyle",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12],
    colors: [
      { name: "Triple Black", value: "#0a0a0a", imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80" },
      { name: "Dark Smoke", value: "#3f3f46", imageUrl: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80" },
    ],
  },
  {
    slug: "fusion-hybrid-x",
    name: "Fusion Hybrid X",
    tagline: "Run, train, repeat",
    description:
      "The hybrid that does it all. Enough cushion for a 5K, enough stability for deadlifts, enough style for brunch. The segmented outsole flexes naturally in every plane of motion.",
    price: 159.0,
    category: "Training",
    featured: false,
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colors: [
      { name: "Cool Grey", value: "#9ca3af", imageUrl: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80" },
      { name: "Electric Purple", value: "#7c3aed", imageUrl: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=800&q=80" },
      { name: "White/Gum", value: "#fafafa", imageUrl: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80" },
    ],
  },
];

async function main() {
  console.log("Clearing existing data...");
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.colorVariant.deleteMany();
  await prisma.product.deleteMany();

  console.log(`Seeding ${sneakers.length} products...`);

  for (const sneaker of sneakers) {
    const { colors, ...productData } = sneaker;
    await prisma.product.create({
      data: {
        ...productData,
        colors: {
          create: colors,
        },
      },
    });
    console.log(`  Created: ${sneaker.name}`);
  }

  console.log(`\nSeeded ${sneakers.length} products successfully.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
