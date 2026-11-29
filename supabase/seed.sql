insert into public.site_content (key, value)
values (
  'general',
  '{
    "brandName": "PAVAN INTERIORS",
    "tagline": "Transforming Spaces Into Beautiful Living Experiences.",
    "phone": "",
    "whatsapp": "",
    "email": "",
    "address": "Warangal, Telangana, India (temporary location)",
    "businessHours": "",
    "mapEmbedUrl": "",
    "aboutIntro": "PAVAN INTERIORS is presented here as a premium interior design experience for homes of every scale. This website is a demonstration build: the studio story, photographs, prices and figures below are sample content until the real business details and portfolio are supplied.",
    "designPhilosophy": "We believe a beautiful home is one that quietly fits the way you live. Every layout balances proportion, daylight, material honesty and lasting comfort — never trend for its own sake.",
    "qualityCommitment": "Detailed drawings, transparent material choices and careful site coordination are the foundation of our process. Final specifications, measurements and pricing are always confirmed in writing before work begins.",
    "whyChooseUs": [
      "Personalised design concepts rather than catalogue packages",
      "3D visualisation before any material or construction decision",
      "Transparent, configurable estimates with no hidden assumptions",
      "One coordinated team from concept drawing to final styling"
    ],
    "process": [
      {"title": "Discover", "description": "We listen to your routine, preferences, property constraints and budget before drawing a single line."},
      {"title": "Design", "description": "Layouts, mood boards and 3D views translate your brief into a space you can see and refine."},
      {"title": "Detail", "description": "Materials, finishes, lighting and hardware are documented with drawings and a clear specification."},
      {"title": "Deliver", "description": "Site coordination and final styling bring the approved design to life, followed by a careful handover."}
    ],
    "stats": [
      {"label": "Projects Completed", "value": "Demo", "note": "Sample portfolio projects — not verified commissions"},
      {"label": "Happy Clients", "value": "Demo", "note": "Sample content — not a verified client count"},
      {"label": "Years of Experience", "value": "—", "note": "Awaiting verification — no claim made"},
      {"label": "Design Concepts", "value": "Sample", "note": "Demonstration concepts only"}
    ]
  }'::jsonb
)
on conflict (key) do nothing;

insert into public.pricing (key, label, category, unit, basic, standard, premium, luxury) values
  ('base_rate', 'Base interior rate', 'base', 'sq ft', 1250, 1850, 2750, 4200),
  ('modular_kitchen', 'Modular kitchen add-on', 'addon', 'project', 95000, 165000, 280000, 450000),
  ('false_ceiling', 'False ceiling add-on', 'addon', 'project', 45000, 85000, 145000, 240000),
  ('lighting', 'Lighting scheme add-on', 'addon', 'project', 35000, 75000, 135000, 225000),
  ('storage', 'Additional storage add-on', 'addon', 'project', 40000, 85000, 150000, 260000),
  ('furniture', 'Furniture package', 'addon', 'project', 120000, 240000, 420000, 750000)
on conflict (key) do nothing;

insert into public.services (title, description, icon, image) values
  ('Residential Interior Design', 'Complete concept, layout, material and styling design for homes.', 'Home', '/images/img-02.jpg'),
  ('Modular Kitchen Design', 'Ergonomic layouts, durable finishes and detailed modular drawings.', 'CookingPot', '/images/img-32.jpg'),
  ('Bedroom Interiors', 'Restful master bedrooms, kids rooms and wardrobe solutions.', 'BedDouble', '/images/img-04.jpg'),
  ('Living Room Interiors', 'Seating plans, feature walls, lighting and joinery that bring people together.', 'Sofa', '/images/img-01.jpg'),
  ('Bathroom Interiors', 'Practical wet-room planning with safe, elegant material choices.', 'Bath', '/images/img-35.jpg'),
  ('TV Unit Designs', 'Integrated media walls with concealed wiring and useful storage.', 'Tv', '/images/img-10.jpg'),
  ('False Ceiling Designs', 'Gypsum planes, coves and lighting layouts that change how a room feels.', 'Layers', '/images/img-27.jpg'),
  ('Complete Home Interiors', 'One cohesive design language across every room of your home.', 'Building2', '/images/img-22.jpg'),
  ('3D Interior Visualization', 'Walk through colours, materials and lighting before committing.', 'Box', '/images/img-23.jpg'),
  ('Renovation & Consultation', 'Practical advice for remodelling, refreshes and material selection.', 'Ruler', '/images/img-03.jpg')
on conflict (lower(title)) do nothing;

insert into public.property_types (slug, name, description, image, rooms, budget_range) values
  ('1bhk', '1 BHK', 'Compact, clever interiors that make every square foot work beautifully.', '/images/img-15.jpg', array['Living', 'Bedroom', 'Kitchen', 'Bathroom'], 'Indicative estimate in studio'),
  ('2bhk', '2 BHK', 'Warm, efficient homes with smart storage and an effortless flow.', '/images/img-02.jpg', array['Living', 'Master Bedroom', 'Kitchen', 'Bathroom'], 'Indicative estimate in studio'),
  ('3bhk', '3 BHK', 'Balanced family living with distinct zones and layered materials.', '/images/img-03.jpg', array['Living', 'Dining', '3 Bedrooms', 'Kitchen', 'Bathrooms'], 'Indicative estimate in studio'),
  ('4bhk', '4 BHK', 'Generous interiors with statement details and refined material palettes.', '/images/img-12.jpg', array['Living', 'Dining', '4 Bedrooms', 'Kitchen', 'Bathrooms'], 'Indicative estimate in studio'),
  ('independent-house', 'Independent Houses', 'End-to-end interiors shaped around a home that is entirely your own.', '/images/img-22.jpg', array['All rooms', 'Staircase', 'Storage'], 'Indicative estimate in studio'),
  ('villa', 'Villas', 'Layered, luxurious spaces with a seamless indoor-outdoor connection.', '/images/img-23.jpg', array['All rooms', 'Balcony', 'Pooja', 'Home Office'], 'Indicative estimate in studio'),
  ('duplex', 'Duplex Homes', 'Double-height moments and cohesive design across two levels.', '/images/img-10.jpg', array['Two levels', 'Living', 'Bedrooms', 'Kitchen'], 'Indicative estimate in studio'),
  ('luxury-apartment', 'Luxury Apartments', 'Contemporary elegance with bespoke joinery and premium finishes.', '/images/img-19.jpg', array['All rooms', 'Wardrobes', 'False Ceiling'], 'Indicative estimate in studio')
on conflict (slug) do nothing;

insert into public.studio_materials (id, name, category, color, roughness, metalness, texture, accent, price, unit) values
  ('acrylic-white', 'Acrylic White', 'shutter', '#f4f1ea', 0.220, 0.020, null, null, 3200, 'sq m'),
  ('walnut-laminate', 'Walnut Laminate', 'shutter', '#6d4830', 0.580, 0.020, 'wood', null, 4700, 'sq m'),
  ('sage-pu', 'Sage PU', 'shutter', '#879b82', 0.360, 0.020, null, null, 5100, 'sq m'),
  ('graphite-matte', 'Graphite Matte', 'shutter', '#3f4345', 0.780, 0.040, null, null, 4300, 'sq m'),
  ('light-oak', 'Light Oak', 'shutter', '#c9a77b', 0.620, 0.020, 'wood', null, 4900, 'sq m'),
  ('teak-veneer', 'Teak Veneer', 'shutter', '#9b6b3f', 0.480, 0.020, 'wood', null, 6200, 'sq m'),
  ('ivory-matte', 'Ivory Matte', 'shutter', '#e8dfd0', 0.720, 0.010, null, null, 3600, 'sq m'),
  ('cashmere-grey', 'Cashmere Grey', 'shutter', '#aaa49b', 0.660, 0.020, null, null, 4100, 'sq m'),
  ('olive-green', 'Olive Green', 'shutter', '#69704b', 0.550, 0.020, null, null, 4600, 'sq m'),
  ('navy-blue', 'Navy Blue', 'shutter', '#2c3d56', 0.420, 0.030, null, null, 4800, 'sq m'),
  ('terracotta-lacquer', 'Terracotta Lacquer', 'shutter', '#b46c50', 0.340, 0.020, null, null, 5400, 'sq m'),
  ('glossy-black', 'Glossy Black', 'shutter', '#1c1d1d', 0.120, 0.080, null, null, 5600, 'sq m'),
  ('white-quartz', 'White Quartz', 'countertop', '#f1eee8', 0.240, 0.030, 'stone', null, 6800, 'sq m'),
  ('statuario-marble', 'Statuario Marble', 'countertop', '#f5f2ec', 0.180, 0.020, 'marble', '#9d9a93', 11200, 'sq m'),
  ('black-granite', 'Black Granite', 'countertop', '#343433', 0.320, 0.050, 'stone', null, 5600, 'sq m'),
  ('calacatta-gold', 'Calacatta Gold', 'countertop', '#f2ede3', 0.200, 0.030, 'marble', '#b59a62', 13800, 'sq m'),
  ('nero-marquina', 'Nero Marquina', 'countertop', '#242526', 0.220, 0.030, 'marble', '#a7a7a2', 12600, 'sq m'),
  ('kashmir-beige', 'Kashmir Beige', 'countertop', '#c9b79d', 0.360, 0.020, 'marble', '#8f7f68', 9400, 'sq m'),
  ('concrete-grey', 'Concrete Grey', 'countertop', '#85837e', 0.720, 0.020, 'concrete', null, 5200, 'sq m'),
  ('terrazzo', 'Terrazzo', 'countertop', '#e6e1d6', 0.380, 0.020, 'terrazzo', null, 8900, 'sq m'),
  ('oak-wood', 'Oak Wood', 'countertop', '#a87a4c', 0.500, 0.010, 'wood', null, 6100, 'sq m'),
  ('black-profile', 'Black Profile', 'handle', '#1d1d1c', 0.360, 0.650, null, null, 650, 'running m'),
  ('brushed-brass', 'Brushed Brass', 'handle', '#b99651', 0.300, 0.850, null, null, 1450, 'running m'),
  ('chrome', 'Chrome', 'handle', '#c9ced0', 0.140, 0.950, null, null, 780, 'running m'),
  ('rose-gold', 'Rose Gold', 'handle', '#c58b79', 0.250, 0.860, null, null, 1650, 'running m'),
  ('gunmetal', 'Gunmetal', 'handle', '#565b5d', 0.340, 0.780, null, null, 980, 'running m'),
  ('handleless', 'Handleless', 'handle', '#d6d1c7', 0.400, 0.100, null, null, 0, 'running m'),
  ('warm-oak-floor', 'Warm Oak', 'flooring', '#b48d65', 0.620, 0.010, 'wood', null, 4200, 'sq m'),
  ('walnut-floor', 'Walnut', 'flooring', '#755137', 0.550, 0.010, 'wood', null, 5200, 'sq m'),
  ('travertine-floor', 'Travertine Look', 'flooring', '#d5c7b1', 0.480, 0.020, 'stone', null, 5600, 'sq m'),
  ('concrete-floor', 'Concrete Grey', 'flooring', '#8b8882', 0.750, 0.020, 'concrete', null, 3800, 'sq m'),
  ('ivory-tile-floor', 'Ivory Vitrified Tile', 'flooring', '#e4ded4', 0.350, 0.030, 'tiles', null, 3400, 'sq m'),
  ('terrazzo-floor', 'Terrazzo', 'flooring', '#ddd7ca', 0.420, 0.020, 'terrazzo', null, 5900, 'sq m')
on conflict (id) do nothing;

insert into public.studio_rates (key, label, amount, unit, category) values
  ('kitchen_carcass', 'Kitchen carcass rate', 5200, 'sq m', 'kitchens'),
  ('bedroom_carcass', 'Bedroom joinery rate', 3800, 'sq m', 'bedrooms'),
  ('wardrobe_carcass', 'Wardrobe carcass rate', 4600, 'sq m', 'wardrobes'),
  ('tv_carcass', 'TV unit carcass rate', 4200, 'sq m', 'tv-units'),
  ('living_carcass', 'Living room joinery rate', 3600, 'sq m', 'living-rooms'),
  ('bathroom_carcass', 'Bathroom fit-out rate', 4800, 'sq m', 'bathrooms'),
  ('dining_carcass', 'Dining joinery rate', 4000, 'sq m', 'dining-rooms'),
  ('pooja_carcass', 'Pooja unit rate', 4400, 'sq m', 'pooja-rooms'),
  ('contingency', 'Contingency allowance', 8, 'percent', 'studio'),
  ('installation', 'Installation base rate', 1400, 'sq m', 'studio')
on conflict (key) do nothing;
