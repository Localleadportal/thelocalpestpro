'use strict';

// ── Rochester, NY — city hub ─────────────────────────────────────────────────
// Fully localized, UNIQUE content. Targets local intent ("pest control
// Rochester NY", "Rochester exterminator"). Rendered by views/city.ejs at
// /new-york/rochester/. `county` drives the LeadPortal contractor lookup —
// Rochester is the seat of MONROE County; the page falls back to the shared
// (844) line until a Monroe County 'Pest Control' contractor is active.
// Facts used: Genesee River and Lake Ontario shore (Charlotte); pre-war and
// balloon-frame housing stock; lake-effect snow; Erie Canal history; suburbs
// Greece, Irondequoit, Henrietta, Chili, Penfield, Webster, Fairport
// (Perinton), Brighton, Pittsford; ZIPs 14604/14607/14620. No streets,
// subdivisions, or invented specifics beyond these.

module.exports = {
  name: 'Rochester',
  slug: 'rochester',
  county: 'Monroe County',
  region: 'NY',
  zips: ['14604', '14607', '14620'],
  neighborhoods: [
    'Greece', 'Irondequoit', 'Henrietta', 'Penfield', 'Webster', 'Fairport',
    'Brighton', 'Pittsford', 'Chili', 'Corn Hill', 'Charlotte', 'Park Avenue',
  ],

  ogImage: '/images/og-default.jpg',

  metaTitle: 'Pest Control Rochester NY — Exterminator & Rodent Control',
  metaDesc: "Pest control in Rochester, NY & Monroe County — bed bugs, roaches, rodents, carpenter ants and mosquitoes in older homes and suburbs. Licensed & insured. Call to ask about pricing and availability.",
  h1: 'Pest Control in Rochester, NY',
  heroSub: "Rochester's pre-war houses, lake-effect winters, and humid Lake Ontario summers keep pests moving all year — bed bugs and roaches in older multi-unit buildings, mice pouring in at first frost, carpenter ants in damp wood. Get a licensed, insured local crew that knows Monroe County homes.",

  overviewHeading: 'Pest Control Built for Rochester & Monroe County',
  overview: [
    "Rochester is an older-housing city, and its pest problems follow the housing stock. Balloon-frame walls, stone and block foundations, and a century of additions give mice, roaches, and carpenter ants hidden highways through the walls of homes in Corn Hill, the Park Avenue area, and the city's older streetcar suburbs — while the post-war ranch and split-level suburbs in Greece, Irondequoit, and Henrietta fight attic mice, wasps, and mosquitoes off the lake plain.",
    "Lake effect shapes the calendar. The first hard frost sends house mice and deer mice looking for a way in; spring thaw and Genesee River moisture wake up carpenter ants and subterranean termites; and summer humidity off Lake Ontario drives mosquitoes, German roaches, and bed bugs in the city's multi-unit buildings. A recurring plan tuned to that calendar beats chasing one infestation at a time.",
  ],

  sections: [
    {
      heading: 'Why Rochester Homes Get Pest Pressure',
      paras: [
        "Age is the first reason. Much of Rochester was built before modern sealing and screening, and balloon-frame construction leaves open wall voids running from basement to attic — perfect protected runways for mice and roaches. Stone foundations crack and shift through freeze-thaw cycles, opening entry points at the sill that a mouse needs only a quarter-inch to use.",
        "Water is the second. The Genesee River, Lake Ontario shoreline at Charlotte, and lake-effect snow loads keep basements damp and wood wet — exactly what carpenter ants and subterranean termites look for. Wet springs and snowmelt against the foundation are when both do their quietest damage.",
      ],
    },
    {
      heading: 'Neighborhoods & Suburbs We Serve in Rochester',
      paras: [
        "We cover Rochester and the Monroe County suburbs across the metro — the city neighborhoods and the towns below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: 'What Happens When You Call',
      paras: [
        "Tell us what you are seeing — droppings, bites, wings on the windowsill, scratching in the walls — and where. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For ongoing problems — mice every fall, roaches in a multi-unit building, mosquitoes every summer — ask about a recurring plan. Most Rochester pest pressure is seasonal and predictable, and a plan timed to it costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: 'How much does pest control cost in Rochester?', a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: 'Are you licensed and insured in New York?', a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: 'Why do mice get into my Rochester home every fall?', a: "The first frost is the trigger. House mice and deer mice that spent the summer outside move to warmth, and older Rochester foundations — stone, block, and cracked sills — offer plenty of gaps. Sealing entry points and a monitored program through the cold months is the durable fix." },
    { q: 'Do you treat bed bugs in Rochester apartments and rentals?', a: "Yes — bed bugs are one of the most common calls in Rochester's older multi-unit housing. Treatment usually combines preparation, targeted treatment of the infested rooms, and a follow-up verification visit. Ask about what preparation is needed when you call." },
    { q: 'Can you handle carpenter ants as well as termites?', a: "Yes. Carpenter ants are the bigger wood pest in many Rochester homes — they excavate damp wood rather than eat it. The fix starts with finding the nest and the moisture problem feeding it, then treating and correcting the conditions." },
  ],
  finalCtaHeading: 'Get Pest Control in Rochester',

  pestPages: {
    'pest-control': {
      cardBlurb: "Carpenter ants, spiders, wasps, and seasonal invaders in Rochester's older homes — one recurring plan covers the everyday pests, timed to the lake-effect calendar.",
      metaTitle: 'Rochester NY Pest Control — General Pest Service',
      metaDesc: "General pest control in Rochester, NY — carpenter ants, spiders, wasps, silverfish and more, on a recurring plan for Monroe County homes. Call to ask about pricing and availability.",
      h1: 'General Pest Control in Rochester, NY',
      breadcrumbName: 'Pest Control',
      heroSub: "Carpenter ants in the window frames, spiders in the basement, wasps under the eaves, cluster flies every fall — Rochester homes get the full upstate rotation. A recurring general pest plan keeps a protective barrier in place as each pest's season arrives.",
      sections: [
        {
          heading: 'The Everyday Pests in Rochester Homes',
          paras: [
            "Carpenter ants lead the list. They do not eat wood — they excavate it to nest, preferring wood softened by moisture: window and door frames, porch columns, sill plates over damp foundations. A pile of coarse sawdust (frass) or big black ants trailing at night are the giveaways. Treating without finding the nest and the moisture source is why do-it-yourself attempts keep failing.",
            "Behind them come the regulars: spiders in basements and garages, paper wasps and yellowjackets by late summer, silverfish in bathrooms, and the fall wave of cluster flies and boxelder bugs that overwinter in the wall voids of older Rochester homes and emerge on warm winter days.",
          ],
        },
        {
          heading: 'How a Recurring Plan Works',
          paras: [
            "A general pest plan for a Rochester home typically runs on a recurring schedule through the year:",
          ],
          bullets: [
            "An initial inspection and treatment inside and out, focused on the active problem",
            "An exterior barrier around the foundation, windows, doors, and utility entry points",
            "De-webbing of eaves and treatment of wasp nesting spots",
            "Interior crack-and-crevice treatment where pests actually travel, not broadcast spraying of living areas",
            "Seasonal adjustments — spring ant pressure, summer wasps, fall overwintering invaders, winter indoor pests",
          ],
        },
        {
          heading: 'Why Rochester Rewards Prevention',
          paras: [
            "Upstate pests run on a strict calendar: ants and termites in spring, wasps and mosquitoes in summer, invaders and mice in fall, indoor pests all winter. A plan that refreshes the barrier ahead of each wave prevents most of it. Waiting for the infestation means treating a bigger problem at a worse time of year.",
          ],
        },
      ],
      faqs: [
        { q: 'What does a general pest plan cover?', a: "The everyday household pests — carpenter ants and nuisance ants, spiders, wasps and yellowjackets, silverfish, cluster flies, boxelder bugs, and similar invaders. Termites, bed bugs, roaches, mosquitoes, and rodents have dedicated programs with their own Rochester pages." },
        { q: 'How often is service in Rochester?', a: "Most homes are on a recurring schedule — commonly quarterly — with the timing weighted toward spring and fall when upstate pest pressure changes fastest. Your technician will recommend a cadence based on your home and its history." },
        { q: 'Are treatments safe around kids and pets?', a: "Treatments use EPA-registered products at label rates, applied to entry points, cracks, and the exterior perimeter rather than across living spaces. Ask about products, pets, and any re-entry interval when you call." },
        { q: 'I keep seeing big black ants. Is that carpenter ants?', a: "Quite possibly — carpenter ants are large, black, and common in Monroe County, especially near damp wood. Look for frass (coarse sawdust) below window frames or in the basement. An inspection can confirm whether there is a nest in the structure." },
      ],
      finalCtaHeading: 'Start a Pest Plan for Your Rochester Home',
    },

    'termite-control': {
      cardBlurb: "Eastern subterranean termites work Rochester's damp soil lines and older foundations. Inspections, liquid barriers, and bait systems matched to your home.",
      metaTitle: 'Rochester Termite Control — Inspection & Treatment',
      metaDesc: "Termite control in Rochester, NY — eastern subterranean termite inspections, liquid barriers and bait systems for Monroe County homes. Call to ask about pricing and availability.",
      h1: 'Termite Control in Rochester, NY',
      breadcrumbName: 'Termite Control',
      heroSub: "Eastern subterranean termites are quiet in upstate New York, but they are here — feeding where snowmelt and lake-effect moisture keep soil damp against Rochester's older foundations. An inspection is the only way to know whether they have found your home.",
      sections: [
        {
          heading: 'Termites in Rochester: Slower, Not Absent',
          paras: [
            "Upstate termite pressure is lower than the South's, but Monroe County sits within the eastern subterranean termite's range, and colonies forage year-round below the frost line. Older Rochester homes give them what they need: damp soil against stone or block foundations, wood-to-soil contact at porches and additions, and decades-old sill plates softened by moisture.",
            "Spring is when they announce themselves — winged swarmers on a warm day after rain, or piles of discarded wings on windowsills. Mud tubes on foundation walls or crawlspace piers are the other classic sign. Because the damage is hidden inside wood, the absence of signs is not proof of absence.",
          ],
        },
        {
          heading: 'Treatment Matched to the House',
          paras: [
            "After an inspection, treatment is matched to your foundation and soil:",
          ],
          cards: [
            { name: 'Liquid barrier', text: "A non-repellent termiticide applied in the soil around the foundation, creating a treated zone termites pass through and carry back to the colony. The standard for most Rochester slab, block, and stone foundations." },
            { name: 'Bait systems', text: "In-ground monitoring and bait stations around the perimeter — a good fit for homes where trenching is difficult or where ongoing monitoring is the priority." },
            { name: 'Annual inspections', text: "A yearly check of the soil line, sill, and basement keeps small problems from becoming structural ones — especially valuable in older homes with any moisture history." },
          ],
        },
        {
          heading: 'Buying or Selling in Monroe County?',
          paras: [
            "Wood-destroying-insect inspections come up in Rochester real-estate transactions, particularly with VA and FHA loans, which use the standard NPMA-33 inspection form. If you are buying, ask for the inspection early enough to act on the findings; if you are selling, ask about the timeline when you call so the visit fits your closing schedule.",
          ],
        },
      ],
      faqs: [
        { q: 'Are termites really a problem in Rochester, NY?', a: "Yes, though pressure is moderate compared with southern states. Eastern subterranean termites are established in Monroe County, and older homes with damp foundations are the usual targets. Swarmers in spring are the most common first sign." },
        { q: 'What are the signs of termites in my home?', a: "Mud tubes on foundation walls, winged swarmers or discarded wings in spring, wood that sounds hollow when tapped, and blistering or darkened wood near moisture. A professional inspection checks the places termites actually travel." },
        { q: 'Liquid treatment or bait stations — which is better?', a: "Both work; the right choice depends on your foundation type, soil, and how much trenching your lot allows. Your inspector will recommend one after seeing the house, and explain the monitoring that follows." },
        { q: 'Do I need a termite inspection to buy a home in Rochester?', a: "Many lenders — VA and FHA loans in particular — require a wood-destroying-insect inspection documented on the NPMA-33 form. Even when not required, it is inexpensive protection on an older home. Ask about scheduling when you call." },
      ],
      finalCtaHeading: 'Get a Termite Inspection in Rochester',
    },

    'bed-bug-treatment': {
      cardBlurb: "Bed bugs ride into Rochester's older multi-unit buildings, college rentals, and hotels — and spread unit to unit. Preparation, treatment, and verification, handled room by room.",
      metaTitle: 'Rochester Bed Bug Treatment — Exterminator',
      metaDesc: "Bed bug treatment in Rochester, NY — inspection, preparation guidance, targeted treatment and follow-up verification for homes, apartments and rentals. Call to ask about pricing and availability.",
      h1: 'Bed Bug Treatment in Rochester, NY',
      breadcrumbName: 'Bed Bug Treatment',
      heroSub: "Rochester's older multi-unit buildings and student rentals are prime bed bug habitat — the bugs move between units through wall voids and shared laundry rooms, and a single treated apartment rarely solves a building problem. We find them, treat them, and verify they are gone.",
      sections: [
        {
          heading: 'Why Bed Bugs Spread So Well in Rochester',
          paras: [
            "Bed bugs are hitchhikers, not a cleanliness problem. Rochester gives them constant rides: students moving in and out of rentals near the colleges, travelers through the airport and hotels, used furniture, and multi-unit buildings where a bug in one apartment is a short trip through a wall void from the next. Pre-war buildings with radiator pipes and shared chases make that trip easy.",
            "They hide where spray rarely reaches — mattress seams, box-spring corners, bed frames, baseboards, and behind outlet covers — and they can wait months between meals. That is why a proper program combines inspection, preparation, treatment, and a verification visit instead of a single spray.",
          ],
        },
        {
          heading: 'How Bed Bug Treatment Works',
          paras: [
            "A bed bug program for a Rochester home or unit typically runs:",
          ],
          bullets: [
            "Inspection of beds, upholstered furniture, baseboards, and adjoining rooms to map the infestation",
            "A preparation checklist — laundering and bagging, reducing clutter around beds, making rooms accessible — sent before the visit",
            "Targeted treatment of harbourages: heat, residual applications, or a combination matched to the rooms involved",
            "Mattress and box-spring encasements where recommended, and interceptors to monitor",
            "A follow-up verification visit to confirm the bugs are gone, with retreatment if activity persists",
          ],
        },
        {
          heading: 'Rentals and Multi-Unit Buildings',
          paras: [
            "In apartments, treating one unit while the neighbours go unchecked is the most common reason bed bugs 'come back.' If you are a tenant, tell your landlord promptly — New York landlords generally carry the duty to keep rentals free of infestations, and early reporting protects you. If you are a landlord, ask about inspecting adjoining units; it is almost always cheaper than a building-wide problem later.",
          ],
        },
      ],
      faqs: [
        { q: 'How do I know if I have bed bugs?', a: "Bites alone are not proof. Look for live bugs (apple-seed sized, reddish-brown) in mattress seams and box springs, dark spotting on bedding and bed frames, and shed skins. An inspection can confirm it before you spend money on treatment." },
        { q: 'What do I need to do before treatment?', a: "You will get a preparation checklist: hot-wash and bag bedding and clothing, clear the areas around beds and sofas, and make baseboards accessible. Good preparation is half the result — follow it closely and ask questions when you call." },
        { q: 'How many visits does bed bug treatment take?', a: "Most cases take at least two visits — the treatment and a follow-up verification — because eggs survive many treatments and hatch afterward. Heavier or multi-unit infestations can take more. The plan for your unit will be laid out after inspection." },
        { q: 'Should I throw out my mattress?', a: "Usually not. Most mattresses can be treated and sealed in a quality encasement, which traps any remaining bugs and makes future inspection easy. Throwing furniture out can also spread bugs through hallways and other units — ask before you move anything." },
      ],
      finalCtaHeading: 'Get Rid of Bed Bugs in Rochester',
    },

    'cockroach-control': {
      cardBlurb: "German roaches in Rochester kitchens and multi-unit buildings, American roaches up from damp basements. Species-first treatment — gel baiting, not foggers.",
      metaTitle: 'Rochester Cockroach Control — German Roach Exterminator',
      metaDesc: "Cockroach control in Rochester, NY — German roach cleanouts for kitchens, apartments and restaurants, plus basement and sewer roaches. Call to ask about pricing and availability.",
      h1: 'Cockroach Control in Rochester, NY',
      breadcrumbName: 'Cockroach Control',
      heroSub: "In Rochester, roach calls split two ways: German roaches breeding fast in kitchens and multi-unit buildings, and big American roaches wandering up from damp basements and drains. The treatments are completely different — and foggers make the first kind worse.",
      sections: [
        {
          heading: 'Two Different Roach Problems',
          paras: [
            "German cockroaches are the indoor emergency: small, tan, and breeding at a pace few pests match — one egg case carries dozens of young, and a kitchen can go from a few roaches to hundreds in a season. They live where it is warm, wet, and close to food: under sinks, behind refrigerators and stoves, inside cabinet hinges. In Rochester's older apartment buildings they travel between units along plumbing and wiring chases.",
            "American cockroaches — the big ones — are a basement problem. They live in damp lower levels, floor drains, and sewers, and wander upstairs, especially in older homes and after heavy rain. Brown-banded and smokybrown roaches turn up too, but the German/American split covers most Rochester calls.",
          ],
        },
        {
          heading: 'Treatment by Species',
          paras: [
            "Because the two problems live in different places, the fixes differ:",
          ],
          cards: [
            { name: 'German roaches', text: "Gel baiting in cracks, hinges, and harbourages where roaches actually feed, growth regulators to break the breeding cycle, vacuuming to remove egg cases, and sanitation guidance. Foggers scatter them deeper into walls and neighbouring units — do not use them." },
            { name: 'American / basement roaches', text: "Treatment of basements, drains, and utility areas, a perimeter barrier, and moisture and entry-point fixes so the basement stops producing them." },
            { name: 'Multi-unit buildings', text: "Coordinated treatment of affected and adjoining units with monitoring between visits — the only approach that holds in Rochester's older apartment stock." },
          ],
        },
        {
          heading: 'Keeping Them Out After the Cleanout',
          paras: [
            "Roaches follow food, water, and harborage. Fix the dripping trap, store food sealed, take cardboard storage out of the kitchen, and keep clutter off the floor around appliances. In rentals, report sightings early — a single-unit problem is far cheaper than a building problem, and prompt reporting is what makes coordinated treatment possible.",
          ],
        },
      ],
      faqs: [
        { q: 'Why do I still see roaches after spraying?', a: "German roaches hide where spray does not reach and many are resistant to common sprays; spraying can also scatter them. Gel bait works differently — roaches carry it back to the harborage. A program built on baiting, growth regulators, and follow-up monitoring is the standard fix." },
        { q: 'Are roaches a health risk?', a: "Yes. German roaches are a documented asthma trigger — a real concern in older housing — and any roach can contaminate food surfaces. That is why a breeding infestation is worth treating as a priority rather than a nuisance." },
        { q: 'I am a tenant. Who is responsible for roach treatment?', a: "In New York, landlords generally must keep rental units free of infestations. Report the problem in writing, keep food stored and the unit accessible, and treatment can be coordinated across units. If you are a landlord, call us about a building plan." },
        { q: 'How long until German roaches are gone?', a: "A light infestation may clear in one or two visits; a heavy one in a multi-unit building takes a series of visits over several weeks as egg cases hatch and monitoring confirms activity has stopped. Your technician will set expectations after the first inspection." },
      ],
      finalCtaHeading: 'Clear Roaches Out of Your Rochester Home',
    },

    'mosquito-control': {
      cardBlurb: "Lake Ontario humidity, the Genesee River, and shaded Rochester yards keep mosquitoes biting May through October. Barrier treatments and larvicide make the yard usable.",
      metaTitle: 'Rochester Mosquito Control — Yard Treatments',
      metaDesc: "Mosquito control in Rochester, NY — barrier treatments and standing-water larvicide for Monroe County yards, May through October. Call to ask about pricing and availability.",
      h1: 'Mosquito Control in Rochester, NY',
      breadcrumbName: 'Mosquito Control',
      heroSub: "Between Lake Ontario, the Genesee River, and a summer of standing water in every low yard and clogged gutter, Rochester mosquitoes get a long season — roughly May through October. Barrier treatments on your yard's resting spots, plus larvicide where water stands, give you the yard back.",
      sections: [
        {
          heading: 'Why Mosquitoes Thrive Around Rochester',
          paras: [
            "Mosquitoes need standing water to breed and shade to rest, and Rochester supplies both. The lake plain's flat, clay-heavy yards drain slowly; the river, creeks, and retention ponds hold water all season; and a bottle cap of water in a saucer or a sagging gutter is enough to raise a batch. Adults rest in shrubs, under decks, and in tree lines during the day, then feed at dusk.",
            "New York tracks mosquito-borne illness every summer — West Nile virus is the recurring concern in Monroe County — so reducing mosquitoes around your home is a health measure as well as a comfort one, and it also protects dogs from heartworm.",
          ],
        },
        {
          heading: 'How Yard Mosquito Control Works',
          paras: [
            "A seasonal program treats the places mosquitoes actually live:",
          ],
          cards: [
            { name: 'Barrier treatments', text: "A residual application to shrubs, tree lines, under decks, and other shaded resting areas, reapplied on a regular cycle through the season to knock down biting adults." },
            { name: 'Larviciding', text: "Treating standing water that cannot be drained — ponds, swales, and drainage areas — so larvae never become biters." },
            { name: 'Source reduction', text: "A walk-through of your yard's breeding spots: gutters, tarps, toys, saucers, and low spots, with a simple checklist for between visits." },
          ],
        },
        {
          heading: 'Lake and River Properties',
          paras: [
            "Homes near the Lake Ontario shore at Charlotte, along the Genesee, or on Irondequoit Bay get extra pressure from shoreline breeding habitat you cannot treat. On those lots the program leans harder on resting-area barriers and keeping your own yard's water sources at zero — and results, while real, are about making your yard comfortable rather than eliminating every mosquito on the shore.",
          ],
        },
      ],
      faqs: [
        { q: 'When is mosquito season in Rochester?', a: "Roughly May through October, peaking in the hot, wet stretch of July and August. Starting treatments in spring, before the population builds, gives the best season-long result." },
        { q: 'How often are treatments applied?', a: "Barrier treatments are typically reapplied every few weeks through the season, since the residual wears off and new mosquitoes move in from surrounding habitat. Your plan will spell out the schedule." },
        { q: 'Are mosquito treatments safe for kids, pets, and bees?', a: "Products are EPA-registered and applied at label rates to resting vegetation rather than blooms, and technicians avoid treating when bees are active. Let treated areas dry before kids and pets return — ask about the interval when you call." },
        { q: 'Can you treat the pond or creek behind my house?', a: "Standing water on your property can usually be larvicided; public waterways and wetlands are regulated and generally cannot be treated. Your technician will tell you honestly what can and cannot be done on your lot." },
      ],
      finalCtaHeading: 'Take Back Your Rochester Yard',
    },

    'rodent-control': {
      cardBlurb: "Mice at first frost, Norway rats around older Monroe County foundations and garages. A recurring program of baiting, monitoring, and sealing — not a one-time trapping visit.",
      metaTitle: 'Rochester Rodent Control — Mouse & Rat Program',
      metaDesc: "Rodent control in Rochester, NY — a recurring baiting, monitoring and exclusion program for house mice, deer mice and Norway rats in Monroe County homes. Call to ask about pricing and availability.",
      h1: 'Rodent Control in Rochester, NY',
      breadcrumbName: 'Rodent Control',
      heroSub: "Rochester rodents run on the lake-effect calendar: mice pour into older homes at the first frost and rats work the foundations, garages, and alleys of the city year-round. A recurring program — baiting, monitoring, and sealing the way in — is what actually ends the cycle.",
      sections: [
        {
          heading: 'The Rodent Calendar in Monroe County',
          paras: [
            "House mice and deer mice spend the warm months outside, then move in with the first cold nights — through gaps at the sill, utility penetrations, and garage door corners that a mouse can clear with a quarter-inch opening. Older Rochester homes, with stone and block foundations shifted by decades of freeze-thaw, offer more of those gaps than most. Once inside, mice breed in wall voids and attics all winter.",
            "Norway rats are the city's other rodent: burrowing along foundations, under porches and sheds, and around dumpsters and garages. They are wary, strong, and quick to learn — which is why casual trapping rarely dents a rat problem.",
          ],
        },
        {
          heading: 'A Program, Not a One-Off Visit',
          paras: [
            "Rodents are managed on a recurring program because new animals keep testing your home's defences:",
          ],
          bullets: [
            "An initial inspection to map entry points, travel routes, and harbourage — attic, basement, garage, and exterior",
            "Tamper-resistant bait stations placed where mice and rats actually travel, checked and refreshed on schedule",
            "Monitoring between visits so pressure is measured, not guessed",
            "Exclusion work: sealing gaps at the sill, around pipes and wires, and at garage and bulkhead doors",
            "Sanitation and harborage guidance — bird seed, pet food, woodpiles, and clutter against the foundation",
          ],
        },
        {
          heading: 'Why Sealing Matters as Much as Baiting',
          paras: [
            "Baiting without sealing is a subscription to the same problem: the population turns over and the gaps remain. The homes that stay rodent-free in Rochester are the ones where the entry points got closed — copper mesh and sealant at penetrations, door sweeps, screened vents, and repaired mortar at the soil line. Ask about the exclusion scope for your home when you call.",
          ],
        },
      ],
      faqs: [
        { q: 'I hear scratching in the walls at night. Is that mice?', a: "Very likely — mice are most active at night and travel inside wall voids in older Rochester homes. Droppings in the basement, attic, or kitchen cabinets confirm it. An inspection will map where they are getting in and where they are travelling." },
        { q: 'How long does a rodent program take to work?', a: "Most homes see activity drop within the first few weeks as stations intercept the resident population. The program continues on a recurring cycle because outdoor pressure — especially each fall — never fully stops in Monroe County." },
        { q: 'Is bait safe around my kids and dogs?', a: "Bait is placed in locked, tamper-resistant stations positioned where children and pets cannot access it, and the placement is mapped and monitored. Tell us about pets and any concerns when you call and the technician will walk you through the setup." },
        { q: 'Do you remove squirrels or raccoons from attics?', a: "This program covers mice and rats. Squirrels, raccoons, and other wildlife in attics are a wildlife-removal job — a different service with different licensing. Call and describe what you are hearing and we will point you the right way." },
      ],
      finalCtaHeading: 'Start a Rodent Program for Your Rochester Home',
    },
  },
};
