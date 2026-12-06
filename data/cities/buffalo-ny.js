'use strict';

// ── Buffalo, NY — city hub ───────────────────────────────────────────────────
// Fully localized, UNIQUE content. Targets local intent ("pest control
// Buffalo NY", "Buffalo exterminator"). Served by views/city.ejs at
// /new-york/buffalo/. Buffalo is the seat of ERIE County.
// Facts used: Lake Erie and Niagara River shore; among the heaviest
// lake-effect snow in the US (about 90+ inches a year); large stock of
// pre-war balloon-frame homes with stone foundations; older multi-unit
// buildings; suburbs and neighborhoods Amherst, Cheektowaga, Tonawanda,
// Hamburg, West Seneca, Lancaster, Orchard Park, Lackawanna, Elmwood
// Village, North Buffalo, South Buffalo; ZIPs 14203/14201/14213.
// No streets, subdivisions, or invented specifics beyond these.

module.exports = {
  name: 'Buffalo',
  slug: 'buffalo',
  county: 'Erie County',
  region: 'NY',
  zips: ['14203', '14201', '14213'],
  neighborhoods: [
    'Amherst', 'Cheektowaga', 'Tonawanda', 'Hamburg', 'West Seneca',
    'Lancaster', 'Orchard Park', 'Lackawanna', 'Elmwood Village',
    'North Buffalo', 'South Buffalo',
  ],

  ogImage: '/images/og-default.jpg',

  metaTitle: 'Pest Control Buffalo NY — Exterminator & Rodent Control',
  metaDesc: "Pest control in Buffalo, NY & Erie County — mice, rats, bed bugs, roaches and carpenter ants in pre-war homes and older buildings. Licensed & insured. Call to ask about pricing and availability.",
  h1: 'Pest Control in Buffalo, NY',
  heroSub: "Buffalo's pre-war housing stock, stone foundations, and lake-effect winters are a standing invitation to pests — mice and rats working old foundations, bed bugs in older multi-unit buildings, carpenter ants in damp wood. Get a licensed, insured local crew that knows Erie County homes.",

  overviewHeading: 'Pest Control Built for Buffalo & Erie County',
  overview: [
    "Buffalo's pest problems start with its houses. A large share of the city was built before the Second World War — balloon-frame walls, stone foundations, and generations of additions and repairs. Those open wall voids and shifting stone foundations give mice, rats, roaches, and carpenter ants protected routes through a house that newer construction simply does not offer, from Elmwood Village and North Buffalo to South Buffalo and Lackawanna.",
    "Lake Erie sets the calendar. Buffalo takes some of the heaviest lake-effect snow in the country — 90 inches and more in a typical year — and the freeze-thaw cycles that come with it crack mortar, heave sills, and open new gaps at the foundation every single winter. Spring melt pushes moisture against those same foundations, and the first hard frost sends house mice and deer mice looking for a way inside.",
    "A recurring plan tuned to that cycle — sealing and monitoring before the cold, moisture pests in the spring, biting pests through the summer — is what keeps a Buffalo home ahead of its pests instead of chasing them room to room.",
  ],

  sections: [
    {
      heading: 'Why Buffalo Homes Get Pest Pressure',
      paras: [
        "Construction is the first reason. Balloon-frame walls leave open voids running from basement to attic, and stone foundations — common across Buffalo's pre-war stock — shift and lose mortar through decades of freeze-thaw. A mouse needs a quarter-inch gap; a century-old stone foundation offers plenty, and rats need only a little more.",
        "Water is the second. Lake Erie and the Niagara River keep the air and soil damp, snow loads sit against foundations for months, and spring melt finds every crack. Damp wood and damp soil lines are exactly what carpenter ants and eastern subterranean termites look for, and damp basements are where big American roaches live.",
      ],
    },
    {
      heading: 'Neighborhoods & Suburbs We Serve in Buffalo',
      paras: [
        "We cover Buffalo and the Erie County suburbs across the metro — the city neighborhoods and the towns below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: 'What Happens When You Call',
      paras: [
        "Tell us what you are seeing — droppings along the basement wall, scratching in the ceiling, bites after a night in a rental unit, wings on a spring windowsill — and where. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For ongoing problems — mice every fall, roaches in a multi-unit building, mosquitoes every summer off the lake — ask about a recurring plan. Most Buffalo pest pressure is seasonal and predictable, and a plan timed to it costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: 'How much does pest control cost in Buffalo?', a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: 'Are you licensed and insured in New York?', a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: 'Why do mice get into my Buffalo home every winter?', a: "The first hard frost and the first big lake-effect snow are the triggers. Mice that spent the warm months outside move to heat, and pre-war stone foundations shifted by freeze-thaw offer gaps at the sill and around pipes. Sealing those entry points and running a monitored program through the cold months is the durable fix." },
    { q: 'Do you treat bed bugs in Buffalo apartments?', a: "Yes — bed bugs are one of the most common calls in Buffalo's older multi-unit buildings, where the bugs move between units through wall voids and pipe chases. Treatment usually combines preparation, targeted treatment of the infested rooms, and a follow-up verification visit. Ask about what preparation is needed when you call." },
    { q: 'Can you handle carpenter ants as well as termites?', a: "Yes. Carpenter ants are the bigger wood pest in many Buffalo homes — they excavate damp wood rather than eat it. The fix starts with finding the nest and the moisture problem feeding it, then treating and correcting the conditions." },
  ],
  finalCtaHeading: 'Get Pest Control in Buffalo',

  pestPages: {
    'pest-control': {
      cardBlurb: "Cluster flies rattling out of balloon-frame walls, carpenter ants tunnelling damp sills, wasps in the eaves — Buffalo general pest service built around the lake-effect year.",
      metaTitle: "Pest Control in Buffalo, NY | Everyday Pest Service for Erie County Homes",
      metaDesc: "Ongoing pest service for Buffalo houses: carpenter ants, cluster flies, spiders, silverfish and stinging insects handled on a seasonal rhythm. Licensed and insured — phone us to discuss cost and scheduling.",
      h1: "Everyday Pest Control for Buffalo Homes",
      breadcrumbName: "Pest Control",
      heroSub: "A pre-war Buffalo house hosts a rotating cast: ants after the thaw, wasps by midsummer, flies and lady beetles crowding the sunny walls in October. Our recurring service stays ahead of that rotation instead of reacting to whichever pest just appeared.",
      sections: [
        {
          heading: "Cluster Flies and the Balloon-Frame Problem",
          paras: [
            "Ask Buffalo homeowners which pest baffles them most and many name the slow, buzzy flies that materialise at upstairs windows in midwinter. Cluster flies spend autumn squeezing into the open stud cavities of balloon-frame houses — construction common across Elmwood Village, North Buffalo and the West Side — then wander indoors whenever a bright, mild day warms the wall. They are not breeding in the house; they are wintering in its bones.",
            "Treating them well means working the exterior in early fall, before the flights begin, and sealing the siding gaps and attic vents they use. Spraying the flies you see in January does nothing about the hundreds still dormant behind the plaster, which is why timing matters more than product here.",
          ],
        },
        {
          heading: "Carpenter Ants Follow the Moisture",
          paras: [
            "Where lake-effect snow piles against a stone foundation and spring melt soaks the sill, carpenter ants find softened timber to hollow out. Unlike termites they discard what they excavate, so look for gritty, shredded-wood debris beneath window frames, porch posts and bathroom floors where a slow leak has done years of quiet damage.",
            "Our technicians trace ant activity back toward the parent colony — often in a stump, fence line or woodpile outdoors, with satellite nests indoors — then treat the nest sites and flag the plumbing leak, failed flashing or clogged gutter that invited them. Correct the wet wood and the ants lose their reason to stay.",
          ],
        },
        {
          heading: "What a Seasonal Visit Covers",
          paras: [
            "Each scheduled visit adjusts to what Erie County is doing that month:",
          ],
          bullets: [
            "Spring: exterior treatment at the foundation line as ants and spiders become active after the thaw",
            "Summer: wasp and yellowjacket nest work around eaves, decks and play equipment",
            "Early fall: a defensive pass aimed at cluster flies, boxelder bugs and other overwintering guests",
            "Winter: interior attention to silverfish, drain flies and spiders in stone basements",
            "Any visit: webs cleared, entry gaps noted, and conditions like standing water or firewood stacked against siding pointed out",
          ],
        },
      ],
      faqs: [
        { q: "Why do flies appear at my windows in the middle of winter?", a: "Those are almost certainly cluster flies that entered the wall voids last fall. Warm spells wake them and they head toward light, ending up at windows. Fall exterior treatment and sealing are the real remedy; winter spraying only kills the few you can see." },
        { q: "Can you stop wasps nesting under my porch roof?", a: "Yes. Nests are treated and removed where reachable, and the sheltered spots wasps favour — porch ceilings, shutters, eave corners — are checked on summer visits. Tell us about any sting allergies in the household when you call." },
        { q: "Do I have to leave the house during treatment?", a: "Usually not. Most work happens outside, and interior applications go into cracks, voids and other out-of-the-way spots. Your technician will explain any short re-entry wait for a specific product before starting." },
        { q: "What if a pest shows up between scheduled visits?", a: "Call and describe it. Many issues can be identified from a photo or a good description, and the next visit can be adjusted — or brought forward — depending on what it is. Ask how between-visit problems are handled when you set up the plan." },
      ],
      finalCtaHeading: "Put Your Buffalo Home on a Seasonal Pest Plan",
    },

    'termite-control': {
      cardBlurb: "Stone foundations, rotting sills and soil that stays wet into June — Buffalo termite inspections and treatment shaped for older Erie County houses.",
      metaTitle: "Buffalo, NY Termite Control | Inspections for Stone-Foundation Homes",
      metaDesc: "Eastern subterranean termites target damp sills and soil lines in Buffalo's older housing. Inspections, soil treatment and bait monitoring — phone for details on cost and booking.",
      h1: "Termite Control in Buffalo, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Buffalo is not famous termite country, yet colonies quietly work the wet soil pressed against stone foundations all over Erie County. The damage stays hidden inside sills and joists, so a careful inspection — not guesswork — decides what your house needs.",
      sections: [
        {
          heading: "Sill Rot Is the Invitation",
          paras: [
            "Eastern subterranean termites live in the ground and commute into wood that touches or nearly touches damp soil. In Buffalo's pre-war stock that commute is short: a sill plate resting on a stone foundation wall, wicking meltwater every spring for a hundred years, becomes soft, dark and easy to feed on. Porch posts set straight into the earth and old form boards left buried beside the foundation are other classic bridges.",
            "Freeze-thaw makes it worse. Mortar crumbles out of stone joints, hairline cracks open at the footing, and each gap is a covered highway termites can use without ever showing themselves outdoors. By the time a homeowner notices, the colony may have been commuting for several seasons.",
          ],
        },
        {
          heading: "Signs Buffalo Homeowners Actually See",
          paras: [
            "Most people meet termites as a cloud of small winged insects boiling out of a basement corner on the first warm spring afternoon, or as a drift of shed wings along the sill beneath. Others find pencil-thin mud shelter tubes climbing a foundation wall, or a baseboard that crumbles when the vacuum bumps it.",
            "Do not confuse swarmers with flying ants — termite wings are equal in size and their bodies lack the pinched waist ants have. If you can, save a few insects in a jar; identification changes the whole treatment plan, and our inspector will confirm the species before recommending anything.",
          ],
        },
        {
          heading: "Two Ways We Protect a House",
          paras: [
            "Following inspection, protection generally takes one of these forms:",
          ],
          cards: [
            { name: "Soil-applied treatment", text: "A liquid product placed in the ground hugging the foundation, so foraging termites cross it and spread it through the colony. Suits most stone, block and poured foundations around Buffalo." },
            { name: "Station monitoring", text: "Bait stations set into the yard around the perimeter, inspected on a schedule and loaded with bait when termites begin feeding. A strong option where digging is limited by patios, gardens or additions." },
            { name: "Wood treatment add-ons", text: "Borate applications to exposed basement framing during renovation can harden raw timber against both termites and decay fungi." },
          ],
        },
      ],
      faqs: [
        { q: "My foundation is fieldstone. Can it still be treated?", a: "Yes, though fieldstone takes more care — the irregular joints mean the inspector maps moisture and entry routes closely and may combine soil treatment with monitoring stations. Stone does not stop termites; they travel the mortar lines." },
        { q: "We found wings but no live insects. Should we still call?", a: "Yes. A spring swarm means a mature colony is close — often inside the structure or just outside it. Wings alone justify an inspection, because feeding continues out of sight after the swarm ends." },
        { q: "Does a home sale in Erie County need a termite inspection?", a: "Often. VA and FHA lending commonly calls for a wood-destroying-insect inspection documented on the NPMA-33 form. Mention your closing date when you call so the appointment and paperwork can be timed properly." },
        { q: "How is a carpenter ant problem different from termites?", a: "Ants hollow damp wood to live in it and push debris out; termites consume wood and keep their workings sealed with mud. The treatments differ, which is why the inspection and insect identification come first." },
      ],
      finalCtaHeading: "Book a Termite Inspection for Your Buffalo Home",
    },

    'bed-bug-treatment': {
      cardBlurb: "In Buffalo's older doubles and apartment blocks, bed bugs travel with tenants, guests and secondhand sofas. We inspect adjoining rooms, prep carefully and check back.",
      metaTitle: "Bed Bug Treatment in Buffalo, NY | Apartments, Doubles and Family Homes",
      metaDesc: "Bed bugs in a Buffalo rental or multi-unit building need building-aware treatment: inspection, prep coaching, targeted work and a return check. Call to talk through cost and timing.",
      h1: "Bed Bug Removal in Buffalo, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "Rental turnover is constant in Buffalo, and every move is a chance for bed bugs to arrive in a suitcase, a mattress or a curbside couch. In older multi-unit buildings they then slip along radiator lines into the next unit — so we treat the building pattern, not just one bedroom.",
      sections: [
        {
          heading: "Turnover, Travel and Secondhand Furniture",
          paras: [
            "Buffalo's housing includes a huge number of upper-and-lower doubles, converted houses and older apartment blocks, especially around the West Side, the East Side and the streets near the medical corridor. Tenants change, relatives visit, furniture changes hands — and bed bugs, which survive for months without feeding, ride along patiently through all of it.",
            "The riskiest object in the city may be a discarded mattress or upholstered chair left at the curb. Dragging one home can infest a clean unit overnight. If a piece of furniture has an unknown history, leaving it outside is the cheapest pest decision you will ever make.",
          ],
        },
        {
          heading: "What Happens Before We Treat",
          paras: [
            "Preparation decides whether treatment succeeds, so we walk you through it plainly:",
          ],
          bullets: [
            "Bedding and clothing washed hot and dried on high heat, then sealed in bags until treatment is done",
            "Beds pulled slightly from walls and fitted with encasements after treatment, so the sleeping area becomes a trap rather than a refuge",
            "Clutter lifted off bedroom floors so baseboards, bed frames and sofa seams can be reached",
            "Vacuum passes along mattress piping and skirting boards, with the vacuum emptied outdoors straight away",
            "Neighbouring rooms — and where possible the unit next door — checked, because bugs ignore lease lines",
          ],
        },
        {
          heading: "After the First Treatment",
          paras: [
            "Eggs resist many products, so a follow-up visit is built into the plan once hatching has had time to occur. Between visits, interceptor cups under bed legs quietly tell us whether anything is still moving. Keep sleeping in the same bed — moving to the couch tends to spread the problem into a second room — and report any fresh bites or sightings rather than spraying on your own, since household sprays can drive bugs deeper into the walls of a balloon-frame house.",
          ],
        },
      ],
      faqs: [
        { q: "My landlord says bed bugs are my problem. Is that right?", a: "In New York, keeping a rental habitable — which includes dealing with infestations — generally falls on the landlord. Report the problem in writing, keep your message, and cooperate with preparation. We regularly coordinate scheduling with property managers across Erie County." },
        { q: "Can bed bugs really move between apartments?", a: "Yes. Shared walls, pipe chases and hallway traffic let them spread, particularly in converted older houses. That is why we ask about activity in adjoining units and recommend checking them even when only one unit has complained so far." },
        { q: "Is heat or chemical treatment better for my place?", a: "Each fits different situations — heat reaches harbourages in cluttered rooms, while residual products keep working after the visit. The inspector will recommend an approach, or a mix, based on the rooms, the building and who lives there." },
        { q: "How soon can I sleep in the bed again?", a: "Usually the same night, once treated surfaces have dried and encasements are on. Your technician will give exact instructions for your household, including for children and anyone with respiratory sensitivities." },
      ],
      finalCtaHeading: "Talk to Us About Bed Bugs in Your Buffalo Home",
    },

    'cockroach-control': {
      cardBlurb: "German roaches multiplying behind Buffalo kitchen appliances, and big American roaches climbing from stone-basement drains — two pests, two very different cleanouts.",
      metaTitle: "Cockroach Control in Buffalo, NY | German Roach Cleanouts and Basement Roaches",
      metaDesc: "Roach work in Buffalo starts with the species: gel bait programmes for German roaches in kitchens and rentals, drain and basement treatment for American roaches. Call for cost and scheduling.",
      h1: "Cockroach Control in Buffalo, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "Tell us the size and the room and we can nearly name the species. Small tan roaches scattering across a kitchen counter are German cockroaches breeding indoors; the big mahogany ones near a basement drain are Americans visiting from below. Buffalo has both — and they demand opposite responses.",
      sections: [
        {
          heading: "German Roaches: the Kitchen Breeding Machine",
          paras: [
            "A female German cockroach carries her egg case until it is nearly ready to hatch, protecting dozens of offspring from most sprays. Around the motor warmth of a refrigerator, the hinge of a dishwasher or the underside of a coffee maker, generations overlap until a cupboard opened at night seems to move. Older Buffalo apartment buildings give them a further advantage: shared plumbing walls let them colonise vertically, floor over floor.",
            "Because they live tucked against food preparation areas, the workhorse treatment is bait — small placements of gel inside hinges, cracks and appliance voids, where roaches feed and carry the active ingredient back to the group. Insect growth regulators added to the programme stop juveniles maturing into breeders.",
          ],
        },
        {
          heading: "American Roaches Come Up From Below",
          paras: [
            "The two-inch American cockroach belongs to Buffalo's underworld of damp stone basements, floor drains, steam tunnels and sewers. It rarely breeds in living spaces; instead, individuals wander up through dry drain traps and foundation gaps, especially after heavy rain or during spring snowmelt when underground spaces flood.",
            "So the fix is environmental as much as chemical: keep drain traps filled with water, screen or cap unused drains, treat the basement harbourages, and seal the pipe openings where they climb. Killing the one you saw in the bathtub without addressing the drain below it changes nothing.",
          ],
        },
        {
          heading: "Why the Bug Bomb Backfires",
          paras: [
            "Total-release foggers are the most common mistake we inherit. The mist barely penetrates the cracks German roaches live in, but it irritates them enough to scatter — deeper into the walls and, in a multi-unit building, into the neighbour's kitchen. Weeks later the population rebounds in more rooms than before. If you have already fogged, tell us; it changes where we place bait and how long the cleanout is likely to run.",
          ],
        },
      ],
      faqs: [
        { q: "I only see roaches at night. How bad is it really?", a: "Roaches are nocturnal, so a few visible at night usually means many more hidden by day. Seeing them in daylight, or in rooms away from the kitchen, suggests crowding in the harbourages. An inspection with monitors gives a truer count." },
        { q: "What should I clear out before a German roach visit?", a: "Empty the cupboard under the sink, clear countertop clutter and pull stored items away from appliances if you can. Do not scrub away bait placements afterwards or use strong cleaners and sprays near them — they compete with the bait. We will give you a short prep list when booking." },
        { q: "Do roaches in one apartment mean the whole building needs treatment?", a: "For German roaches, usually the affected unit plus its immediate neighbours is the sensible starting scope, widened if monitoring shows more. Coordinated access is the hard part in Buffalo rentals, and we will work with the building owner to arrange it." },
        { q: "Are the big basement roaches a sign of a dirty house?", a: "No. American roaches reflect moisture and access from below, not housekeeping. spotless homes over old stone basements get them. Drain maintenance and sealing matter far more than extra cleaning." },
      ],
      finalCtaHeading: "Get the Right Cleanout for Your Buffalo Roach Problem",
    },

    'mosquito-control': {
      cardBlurb: "Lake Erie humidity, Niagara River backwaters and shady older streets — Buffalo mosquito service that treats the shrubs your yard's biters actually rest in.",
      metaTitle: "Mosquito Control in Buffalo, NY | Yard Service Along the Lake and River",
      metaDesc: "Seasonal mosquito treatments for Buffalo and Erie County yards: resting-site barrier work, larvicide for standing water and a breeding-spot audit. Licensed and insured — call about cost and start dates.",
      h1: "Mosquito Control for Buffalo Yards",
      breadcrumbName: "Mosquito Control",
      heroSub: "Buffalo evenings should smell of grills, not citronella. Between Lake Erie, the Niagara River and the deep shade of the city's mature tree canopy, mosquitoes here rest close and bite hard from late spring until the first real frost — unless the yard itself is treated.",
      sections: [
        {
          heading: "Shade Is Where the Biters Wait",
          paras: [
            "Daytime is when we find them: adults sheltering from sun and wind on the undersides of leaves, inside dense hedges, beneath raised decks and along the north side of fences. Buffalo's older neighbourhoods, with their big maples and layered plantings from Amherst to Hamburg, offer acres of that shelter in every block. A treatment that only fogs open lawn misses the population almost entirely.",
            "Our barrier work coats that resting vegetation with a residual product, so mosquitoes that land there between visits pick up a lethal dose before they ever find you on the patio.",
          ],
        },
        {
          heading: "The Breeding Audit Comes First",
          paras: [
            "Before treating, we walk the property hunting water:",
          ],
          bullets: [
            "Gutters sagging after winter ice, holding a permanent larval pool above your head",
            "Rain barrels, buckets, plant saucers and toys in suburbs from Cheektowaga to Tonawanda",
            "Low lawn patches where lake-effect melt and summer storms leave puddles for a week",
            "Catch basins, ditch lines and ornamental ponds that can take a larvicide instead of being drained",
            "Tires, tarps and boat covers — the classic forgotten nurseries",
          ],
        },
        {
          heading: "Living Beside the Water, Honestly",
          paras: [
            "A yard on the Lake Erie shore or the Niagara River will always have reinforcements arriving on the evening breeze from habitat nobody may treat. What a programme can do — and does — is collapse the population that breeds and rests on your own lot, so dinner outside becomes comfortable rather than a negotiation. We will be straight with waterfront owners about that distinction before anyone signs up for a season.",
          ],
        },
      ],
      faqs: [
        { q: "When should Buffalo mosquito service start and finish?", a: "Treatments typically begin in May, once leaves are out and mosquitoes are active, and continue on a repeating cycle until hard frost — often October. Starting before the population peaks in July gives noticeably better evenings." },
        { q: "Will treatment bother my vegetable garden or the bees?", a: "Applications target ornamental resting vegetation, not flowering plants or edibles, and technicians time work to avoid active pollinator periods. Point out gardens, hives or a fish pond when booking so they are flagged on the visit notes." },
        { q: "My yard is small. Is a programme still worthwhile?", a: "Often yes, because mosquitoes rest rather than roam — a small, shady yard can hold a surprising share of the block's biters. The audit visit will tell us whether your lot is producing them or merely hosting passers-by." },
        { q: "What can I do myself between visits?", a: "Tip out standing water weekly, keep gutters flowing, trim the densest hedge interiors if you can, and run a fan on the deck — mosquitoes are weak fliers and moving air genuinely disrupts them at ankle level." },
      ],
      finalCtaHeading: "Enjoy a Buffalo Summer With Fewer Mosquitoes",
    },

    'rodent-control': {
      cardBlurb: "Norway rats burrowing along Buffalo's old foundations and mice flooding in with the first lake-effect blast — handled as a standing baiting, monitoring and sealing programme.",
      metaTitle: "Rodent Control in Buffalo, NY | Rat and Mouse Programme for Erie County",
      metaDesc: "Buffalo rodent work is a programme, not a single visit: secured bait stations, scheduled monitoring and exclusion sealing for mice and Norway rats. Phone to discuss your property and pricing.",
      h1: "Rodent Control in Buffalo, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "The first lake-effect storm is Buffalo's rodent deadline. Mice that summered in the hedgerow head for your sill plate, and Norway rats are already tunnelling along the foundation. Our programme intercepts them with baiting and monitoring, then closes the building so the cycle stops repeating.",
      sections: [
        {
          heading: "Norway Rats Own the Ground Floor",
          paras: [
            "Buffalo's rat is a burrower. Norway rats dig warrens beneath porch slabs, garage aprons and shed floors, run the same fence lines nightly, and gnaw through wood, soft mortar and even thin concrete to reach food. Older districts with rear alleys, shared dumpsters and century-old combined drains give them food, water and cover within a few yards of each other.",
            "Rats are also deeply suspicious of anything new. A trap set naively may sit untouched for weeks while the colony feeds around it, which is why our approach relies on secured stations placed on established runways and left in service long enough for the animals to accept them.",
          ],
        },
        {
          heading: "Mice Arrive With the Cold",
          paras: [
            "House mice need a gap barely wider than a pencil. In a Buffalo pre-war home, freeze-thaw supplies those gaps generously — at the sill, around the gas and water lines, where the porch roof meets the wall. Once inside, a mouse family uses the balloon-frame voids as a vertical motorway between a warm attic and a kitchen crumb supply, breeding through the winter while snow buries the foundation outside.",
            "Deer mice, recognisable by their white undersides, join them in homes backing onto fields and parkland in places like Orchard Park and Lancaster, and they are the species more associated with hantavirus in droppings — one more reason attic clean-up after an infestation should be discussed rather than swept dry.",
          ],
        },
        {
          heading: "How the Programme Runs",
          paras: [
            "Rodent work here is a standing programme with three moving parts:",
          ],
          cards: [
            { name: "Intercept", text: "Locked, tamper-resistant stations positioned on runways indoors and out, baited and mapped so every check is recorded against the last." },
            { name: "Measure", text: "Scheduled monitoring visits track bait take and droppings, telling us whether pressure is falling, stable or arriving from a new direction." },
            { name: "Exclude", text: "Sealing with copper mesh, mortar repair, door sweeps and vent screening, prioritised by what the monitoring shows the animals actually use." },
          ],
        },
      ],
      faqs: [
        { q: "There are burrow holes by my garage. Are they rats?", a: "Burrows about three to four inches across with smooth, swept entrances along a foundation or slab edge are characteristic of Norway rats, especially with greasy rub marks nearby. Skunks and groundhogs dig too, so the inspection confirms the culprit before stations go down." },
        { q: "Why not just set traps once and be done?", a: "Traps can catch individuals, but Buffalo's outdoor population replaces them, and unsealed entry points stay open. A monitored programme combined with exclusion is what changes the long-term picture rather than the weekly count." },
        { q: "I have children and a dog. How is bait kept safe?", a: "All bait sits inside locked stations that resist children and pets, anchored in places animals travel but families do not. We map every station, review the layout with you, and remove stations when the programme ends." },
        { q: "Will sealing really keep mice out of a 100-year-old house?", a: "No old house becomes a submarine, but mice use a handful of favourite routes. Closing those — the sill gaps, pipe entries and garage corners the inspection identifies — cuts invasions dramatically, and monitoring catches the exceptions early." },
      ],
      finalCtaHeading: "Start Rodent Protection Before the Snow Flies",
    },
  },
};
