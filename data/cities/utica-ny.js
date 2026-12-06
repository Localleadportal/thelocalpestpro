'use strict';

// ── Utica, NY — city hub ─────────────────────────────────────────────────────
// Fully localized, UNIQUE content. Targets local intent ("pest control
// Utica NY", "Utica exterminator"). Served by views/city.ejs at
// /new-york/utica/. Utica is the seat of ONEIDA County.
// Facts used: Mohawk River and Erie Canal corridor; older housing stock;
// heavy snow; Rome is the county's second city; suburbs and villages Rome,
// New Hartford, Whitestown, Clinton, Yorkville, New York Mills; ZIP 13501.
// No streets, subdivisions, or invented specifics beyond these.

module.exports = {
  name: 'Utica',
  slug: 'utica',
  county: 'Oneida County',
  region: 'NY',
  zips: ['13501'],
  neighborhoods: [
    'Rome', 'New Hartford', 'Whitestown', 'Clinton', 'Yorkville',
    'New York Mills',
  ],

  ogImage: '/images/og-default.jpg',

  metaTitle: 'Pest Control Utica NY — Exterminator & Rodent Control',
  metaDesc: "Pest control in Utica, NY & Oneida County — rodents, roaches, bed bugs and carpenter ants in older Mohawk Valley homes. Licensed & insured. Call to ask about pricing and availability.",
  h1: 'Pest Control in Utica, NY',
  heroSub: "Utica's older housing stock sits in the Mohawk River and Erie Canal corridor, where heavy snow and river-valley moisture keep basements damp and pests active — rodents working old foundations, carpenter ants in wet wood, roaches and bed bugs in older multi-unit buildings. Get a licensed, insured local crew that knows Oneida County homes.",

  overviewHeading: 'Pest Control Built for Utica & Oneida County',
  overview: [
    "Utica is an older-housing city in a river valley, and its pest problems follow both facts. Generations-old homes across the city — and out through Yorkville, New York Mills, and Whitestown — carry the stone and block foundations, balloon-frame wall voids, and damp basements that mice, rats, roaches, and carpenter ants travel and nest in, while newer homes in New Hartford and Clinton fight the suburban rotation of attic mice, wasps, and mosquitoes.",
    "The Mohawk River and the Erie Canal corridor keep the valley floor damp, and Oneida County's heavy snow loads sit against foundations for months before melting into them each spring. That moisture cycle drives the local calendar: basement pests and carpenter ants in the wet seasons, mosquitoes through the summer, and rodents pushing inside at the first frost — in Utica and in Rome, the county's second city, alike.",
    "A recurring plan tuned to that calendar — sealing and monitoring before the cold, moisture pests in the spring, biting pests through the summer — is what keeps a Mohawk Valley home ahead of its pests instead of chasing them.",
  ],

  sections: [
    {
      heading: 'Why Utica Homes Get Pest Pressure',
      paras: [
        "Age is the first reason. Much of Utica was built long before modern sealing and screening, and older construction leaves open wall voids running from basement to attic — protected runways for mice and roaches — while stone and block foundations crack and shift through freeze-thaw cycles, opening entry points at the sill that a mouse needs only a quarter-inch to use.",
        "Water is the second. The Mohawk River and canal corridor hold moisture in the valley, snowmelt presses against foundations every spring, and older basements stay damp — exactly what carpenter ants and subterranean termites look for in wood, and where big American roaches live year-round.",
      ],
    },
    {
      heading: 'Neighborhoods & Communities We Serve in Utica',
      paras: [
        "We cover Utica and the surrounding Oneida County communities — the city and the towns and villages below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: 'What Happens When You Call',
      paras: [
        "Tell us what you are seeing — droppings along a damp basement wall, scratching in the walls, bites in a rental unit, big black ants near a wet window frame — and where. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For ongoing problems — mice every fall, roaches in a multi-unit building, mosquitoes every summer — ask about a recurring plan. Most Utica pest pressure is seasonal and predictable, and a plan timed to it costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: 'How much does pest control cost in Utica?', a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: 'Are you licensed and insured in New York?', a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: 'Why is my Utica basement always damp — and does it matter for pests?', a: "The Mohawk Valley floor, a high water table near the river and canal corridor, and spring snowmelt all push moisture into older basements. It matters a great deal: damp wood draws carpenter ants, damp soil lines draw termites, and damp basements are where American roaches live. Drying the basement and treating the pests together is the durable fix." },
    { q: 'Do you serve Rome and the rest of Oneida County?', a: "Yes — Rome is the county's second city and part of our regular coverage, along with New Hartford, Whitestown, Clinton, Yorkville, and New York Mills. Tell us where you are when you call and we will confirm coverage for your address." },
    { q: 'Can you handle carpenter ants as well as termites?', a: "Yes. Carpenter ants are the bigger wood pest in many Utica homes — they excavate damp wood rather than eat it. The fix starts with finding the nest and the moisture problem feeding it, then treating and correcting the conditions." },
  ],
  finalCtaHeading: 'Get Pest Control in Utica',

  pestPages: {
    'pest-control': {
      cardBlurb: "Canal-era Utica homes collect overwintering insects in their tall walls, carpenter ants in river-damp timber and wasps in every porch. General pest care for the Mohawk Valley, timed to its seasons.",
      metaTitle: "Pest Control in Utica, NY | General Service for Oneida County Homes",
      metaDesc: "Everyday pest management in Utica — carpenter ants, overwintering invaders, spiders, wasps and silverfish in older Mohawk Valley housing. Licensed and insured. Ring us for costs and availability.",
      h1: "General Pest Control in Utica, NY",
      breadcrumbName: "Pest Control",
      heroSub: "Utica's housing was built for a canal town: tall, timber-framed and standing in a damp river valley. Pests read that as shelter, moisture and a hundred unsealed seams. Our recurring service works through the valley's pest year room by room and season by season.",
      sections: [
        {
          heading: "Canal-Era Houses, Modern Invaders",
          paras: [
            "Homes raised in Utica's canal and mill era share a build style — deep basements, high ceilings, layered additions — that gives overwintering insects superb winter quarters. Each autumn, cluster flies, boxelder bugs and multicoloured lady beetles gather on the warm brick and clapboard of these houses, then vanish into attic and wall spaces, reappearing at windows on sunny February afternoons.",
            "Because the insects are dormant inside the structure, the productive moment to act is early autumn on the building's exterior, before the gatherings disperse inward. Our autumn visit is scheduled with that flight window in mind, and includes checking the attic vents and chimney flashing the invaders use as doors.",
          ],
        },
        {
          heading: "Damp Timber and the Ants That Mine It",
          paras: [
            "The Mohawk Valley floor keeps Utica basements humid, and humid basements soften the bottom plates, stair stringers and bathroom subfloors that carpenter ants prefer to excavate. Their galleries run with the grain and stay eerily clean, so the evidence is outside the wood: a small heap of shavings on the cellar floor, or winged ants emerging indoors in spring from a nest that has outgrown its space.",
            "We locate galleries by following night-time foraging trails — carpenter ants work the late shift — then treat the nest directly and identify the moisture source, whether that is a sweating cold-water line, a failed cellar window or soil banked too high against the siding.",
          ],
        },
        {
          heading: "The Rest of the Valley Cast",
          paras: [
            "Beyond those two headliners, a Utica service visit routinely deals with paper wasps under porch roofs in New Hartford, yellowjackets nesting in the ground of Clinton lawns by August, silverfish in the humid bathrooms of older homes, and spiders clearing out cellar corners in Rome. Each gets handled on the same visit where practical, and anything unusual is identified rather than sprayed on suspicion.",
          ],
        },
      ],
      faqs: [
        { q: "Winged ants appeared inside in April. Are they termites?", a: "In Oneida County they are more often carpenter ant swarmers from an indoor nest, but the two insects look alike at a glance. Ants have bent antennae and a narrow waist; termites do not. Save a specimen if you can and we will identify it during the visit." },
        { q: "Can anything be done about flies in the attic all winter?", a: "Once cluster flies are inside the walls, options are limited to catching those that emerge. The effective work happens the following autumn — exterior treatment timed to their gathering flights, plus sealing. We will note your home for that window rather than sell you a winter spray that cannot reach them." },
        { q: "Do you cover Rome and the villages as well as Utica itself?", a: "Yes — Rome, New Hartford, Whitestown, Clinton, Yorkville and New York Mills are all part of the regular round. Mention your village when you call and we will confirm the schedule for your area." },
        { q: "What does the first visit involve?", a: "A walk of the property inside and out, identification of whatever is active, treatment of the problems found, and a written note of conditions worth fixing — a dripping trap, a vent screen, a woodpile against the wall. After that the recurring rhythm takes over." },
      ],
      finalCtaHeading: "Start Regular Pest Care for Your Utica Home",
    },

    'termite-control': {
      cardBlurb: "Along the Mohawk River corridor, older Utica foundations sit in soil that rarely dries. Termite inspections focused on river-valley moisture, with liquid and bait protection options.",
      metaTitle: "Utica, NY Termite Control | River-Corridor Inspections and Treatment",
      metaDesc: "Eastern subterranean termites exploit damp foundations along the Mohawk River and canal corridor. Utica inspections, soil treatment and bait systems — call to arrange a visit and hear pricing.",
      h1: "Termite Control in Utica, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Utica will never be termite capital of New York, but the river corridor gives the eastern subterranean termite what it requires: old foundations, buried wood and soil kept moist by the Mohawk and the canal. An inspection separates genuine risk from background worry.",
      sections: [
        {
          heading: "The River Corridor Sets the Risk Map",
          paras: [
            "Termite findings in Oneida County are not spread evenly. They concentrate where the ground stays wet — properties along the Mohawk floodplain, low streets near the canal corridor, and older homes in Utica and Rome whose cellars have been damp for generations. On higher, well-drained ground in New Hartford or Clinton, colonies are genuinely uncommon.",
            "Within a risky property, the targets repeat: sill timbers over stone cellar walls, posts and stairs touching soil, and the buried remnants of old fences, stumps and formwork that give a colony a food bridge to the house itself.",
          ],
        },
        {
          heading: "Reading a Stone Cellar",
          paras: [
            "Many Utica cellars are stone, and stone changes inspection technique. Termites travel the mortar joints, so the inspector works those lines with a light, probes the sill where it meets the wall, and checks behind anything stored against the foundation that could hide a mud tube. Efflorescence, crumbling mortar and a musty, wet-earth smell all raise attention.",
            "You will hear plainly at the end of the visit which category your home falls into: active infestation, past activity, or conditions inviting trouble without insects yet. Each leads to a different recommendation, and only the first demands treatment straight away.",
          ],
        },
        {
          heading: "Protection Fitted to a Valley Property",
          paras: [
            "Where treatment is justified, a liquid barrier in the soil around the foundation remains the workhorse for stone and block construction, while bait stations suit properties where patios, wells or additions make trenching awkward, and provide ongoing detection as a side benefit. For homes near the floodplain we also talk honestly about drainage — moving roof water away and lowering soil against the wall does as much long-term work as any product.",
          ],
        },
      ],
      faqs: [
        { q: "Does living near the Mohawk River mean I probably have termites?", a: "No — it means the conditions suit them, so an inspection is worthwhile, particularly in an older home. Many river-corridor properties check out clean; the inspection exists to find out which kind yours is." },
        { q: "What time of year do Utica termites swarm?", a: "Typically on warm days in late spring, often after rain. A swarm rising from soil beside the foundation or from a basement corner is the classic trigger for booking an inspection, and keeping a few insects for identification helps." },
        { q: "I am buying an older home in Rome. Is a termite inspection part of the process?", a: "Frequently. VA and FHA mortgages commonly require a wood-destroying-insect inspection on the NPMA-33 form, and buyers of older Oneida County homes often request one regardless of lender. Tell us the closing date when you call." },
        { q: "Will treating the soil affect my well or garden?", a: "Tell the inspector where wells, cisterns and garden beds sit. Products are placed in the ground tight to the foundation following label directions, and bait systems are offered where a property's layout makes them the more comfortable choice." },
      ],
      finalCtaHeading: "Arrange a Termite Inspection in the Mohawk Valley",
    },

    'bed-bug-treatment': {
      cardBlurb: "Utica bed bugs concentrate in older multi-unit buildings and along the hotel corridor — places where people and luggage constantly change. Thorough inspection, room-by-room treatment, verified results.",
      metaTitle: "Bed Bug Treatment in Utica, NY | Multi-Unit Buildings and Homes",
      metaDesc: "Bed bug work in Utica for apartments, older conversions and family homes: inspection of adjoining rooms, preparation guidance, treatment and a return verification. Call to talk through your case.",
      h1: "Bed Bug Treatment in Utica, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "Wherever beds change occupants often — Utica's older multi-unit buildings, its hotel corridor, rentals between tenants — bed bugs get their chances. We respond with careful detective work first, then treatment matched to the rooms actually affected.",
      sections: [
        {
          heading: "Hotels, Conversions and Constant Luggage",
          paras: [
            "Utica sits at a crossroads of the Thruway and the valley, and its hotel corridor hosts a nightly rotation of travellers — the single most efficient bed bug distribution system ever devised. At home, the risk concentrates in the city's older converted buildings, where a grand old house may now hold four flats sharing walls, halls and a laundry room.",
            "Neither setting implies poor housekeeping. Bed bugs are transport parasites; they care about sleeping bodies and hiding seams, not cleanliness. What both settings share is the need for speed — a report acted on within days stays a one-room problem.",
          ],
        },
        {
          heading: "Inspection Before Any Treatment Is Sold",
          paras: [
            "We begin by confirming the insect. In Utica homes the suspects that turn out to be something else are numerous: bat bugs are not expected here, but carpet beetle larvae, fleas and even lint in a mattress seam have all triggered panicked calls. Our inspection lifts and examines mattresses, dismantles bed frames where needed, and checks sofas and the chairs nearest the bed.",
            "In a multi-unit building we also ask the uncomfortable but essential question — may we look at the flats sharing a wall or floor with this one? Experience across Oneida County says the source is as often next door as it is in the complaining unit.",
          ],
        },
        {
          heading: "Treatment Day and the Fortnight After",
          paras: [
            "Preparation is deliberately modest and specific: hot laundering of bedding and the clothes stored nearest the bed, floors cleared, beds stripped, access opened to skirting and sockets. Treatment then targets the harbourages the inspection mapped, with encasements fitted to mattresses and box springs so the bed itself becomes monitored territory. A verification visit follows once eggs present at treatment have had their chance to hatch, and interceptor traps bridge the gap between visits.",
          ],
        },
      ],
      faqs: [
        { q: "I stayed in a hotel and now I am worried I brought bed bugs home. What should I do?", a: "Unpack luggage in a garage or bath rather than on the bed, hot-wash and hot-dry what you can, and inspect your mattress seams over the following weeks. If you find spotting, cast skins or a live insect, call then — treatment without evidence of an established infestation is rarely money well spent." },
        { q: "My tenant reported bed bugs. What is my responsibility as a landlord?", a: "New York landlords are generally responsible for keeping rentals free of infestation. Respond promptly, arrange inspection of the affected and adjoining units, and give tenants the preparation list in writing. We coordinate access and scheduling with owners and managers regularly." },
        { q: "Can I just replace the bed and be finished?", a: "Rarely. Bugs harbour in frames, skirting, upholstered furniture and even behind picture frames, so a new bed placed in an untreated room is recolonised quickly — and moving the old one through shared halls can seed other flats. Treat first; replace afterwards if you still wish to." },
        { q: "How disruptive is treatment to daily life?", a: "Most households are back in their rooms the same evening once surfaces dry. The bigger disruption is preparation — laundry and clearing — which is why the checklist arrives when you book, not on the day." },
      ],
      finalCtaHeading: "Deal With Utica Bed Bugs at the First Sign",
    },

    'cockroach-control': {
      cardBlurb: "German roaches in Utica's older apartment kitchens, American roaches in its canal-damp cellars. Identification first, then gel bait programmes or cellar treatment as the species demands.",
      metaTitle: "Cockroach Control in Utica, NY | Kitchens, Apartments and Cellars",
      metaDesc: "Roach treatment in Utica begins with species identification: bait programmes for German roaches in multi-unit kitchens, moisture and drain work for American roaches in cellars. Ring for scope and cost.",
      h1: "Cockroach Control in Utica, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "A Utica roach call is a tale of two buildings: upstairs, German cockroaches are quietly raising generations inside kitchen appliances; downstairs, in cellars kept damp by the canal corridor, big American roaches patrol the drains. We identify which building you have before treating either.",
      sections: [
        {
          heading: "Upstairs: the German Roach Economy",
          paras: [
            "German cockroaches run on warmth, water and crumbs, and an older Utica kitchen supplies all three within a square yard — the compressor heat of the refrigerator, condensation on the sink trap, grease behind the range. Females carry their egg cases with them, so the population is protected from casual spraying and grows in overlapping generations until cupboards are opened to a scatter of tan insects at midday.",
            "In converted multi-unit buildings the economy expands along shared plumbing. A kitchen treated in isolation while the flat behind the wall breeds on is a kitchen that will be re-treated by Christmas, which is why building coordination features in nearly every Utica cleanout we run.",
          ],
        },
        {
          heading: "Downstairs: Roaches of the Damp Cellar",
          paras: [
            "The American cockroach is a cellar and drain insect that only blunders into living rooms. Canal-era Utica cellars — stone-walled, earth-floored in places, threaded with old drains — are ideal habitat, and sightings upstairs spike after heavy rain pushes them up from flooded runs.",
            "Management here is housekeeping of a structural kind: traps kept wet so drains seal, disused drains capped, cellar harbourages treated, and the gaps around soil pipes closed. No bait programme in the kitchen will influence an insect that never visits the kitchen.",
          ],
        },
        {
          heading: "How the Kitchen Cleanout Proceeds",
          paras: [
            "For German roaches we place gel bait precisely — inside hinge barrels, beneath drawer boxes, along the warm seams of appliances — and pair it with a growth regulator so surviving juveniles never breed. A thorough vacuum of harbourages removes egg cases and gives the bait a head start. Monitors then audit progress at each return visit, and we keep coming until the monitors stay empty, because an egg case hatching in week three is biology, not failure.",
          ],
        },
      ],
      faqs: [
        { q: "How can I tell German roaches from the big cellar kind?", a: "German roaches are small — about half an inch — light brown with two dark stripes behind the head, and they live in kitchens and bathrooms. American roaches are two inches or more, reddish and usually seen singly near drains or in cellars. The distinction decides the entire treatment." },
        { q: "Why do I see more roaches right after treatment starts?", a: "Baiting and vacuuming disturb harbourages, and flushing agents in some products drive roaches into the open for a day or two. A brief rise in sightings, followed by a steady fall, is the normal shape of a cleanout. A rise that continues is worth a call." },
        { q: "What preparation makes the biggest difference?", a: "Access and restraint: clear the under-sink area and the cupboards beside the stove, and afterwards leave the bait alone — no spraying, no strong-smelling cleaners near placements, since repellents steer roaches away from the very spots they must feed." },
        { q: "We run a small restaurant. Can you treat commercial kitchens?", a: "Yes. Commercial work follows the same species-first logic, scheduled around your hours, with documentation of placements and findings for your records and any inspector who asks. Call to discuss the premises." },
      ],
      finalCtaHeading: "End the Roach Problem in Your Utica Kitchen",
    },

    'mosquito-control': {
      cardBlurb: "The Mohawk floodplain and the still ponds of the canal corridor breed mosquitoes all summer in Oneida County. Barrier treatments and larvicide for Utica yards, from city lots to Rome acreage.",
      metaTitle: "Mosquito Control in Utica, NY | Floodplain and Canal-Side Yards",
      metaDesc: "Seasonal mosquito programmes for Utica and Oneida County: barrier treatment of resting vegetation, larvicide for floodplain pools and canal-side standing water on your land. Call about timing and pricing.",
      h1: "Mosquito Control in Utica, NY",
      breadcrumbName: "Mosquito Control",
      heroSub: "Utica's mosquitoes are born in still water — the Mohawk's floodplain pools, the canal's quiet pounds, and every undrained corner of a valley yard. Our seasonal programme treats the water on your land and the shade your biters rest in, so summer evenings belong to you again.",
      sections: [
        {
          heading: "A River Valley Breeds in Waves",
          paras: [
            "Floodplain mosquitoes work on the river's timetable. When the Mohawk rises and falls back, it leaves meadow pools and ditch water across the low ground from Utica to Rome; eggs laid in the damp soil hatch together, and a week of warm weather later the air over nearby yards is full. That pulsing pattern is why valley residents swear the mosquitoes arrive all at once — they do.",
            "Homes on the hills in New Hartford escape the worst of it, while low lots in Whitestown and Yorkville take each hatch in turn. Knowing which pattern your property follows shapes how we schedule and where we concentrate the larvicide.",
          ],
        },
        {
          heading: "Canal Ponds and the Water You Own",
          paras: [
            "The canal corridor leaves a legacy of still pounds, feeder channels and ornamental water on private land. Where that water is yours, a biological larvicide — a product targeting mosquito larvae specifically — can be applied through the season so each hatch dies in the water. Where water is public or regulated, we will say so plainly and lean on the barrier side of the programme instead.",
            "The same visit audits the accidental water every yard collects: the sump pit overflow, the hollow stump, the wheelbarrow that has held rainwater since May. Emptying those weekly is unglamorous and remarkably effective.",
          ],
        },
        {
          heading: "Barrier Work for the Evening Hours",
          paras: [
            "Adult mosquitoes spend the day in cool vegetation — the lilac hedge, the hosta bed, the underside of the deck — and emerge as the light fades. Residual treatment of that resting cover, refreshed on a regular cycle, is what converts a treated yard from a brief respite into a season-long improvement, even with floodplain hatches arriving from beyond the fence line.",
          ],
        },
      ],
      faqs: [
        { q: "Our property backs onto canal land. What can actually be treated?", a: "Everything on your side of the boundary: resting vegetation, your own ponds and standing water, and the structures mosquitoes shelter under. The canal itself is regulated water and off limits, but reducing your lot's contribution and its resting population still changes evenings noticeably." },
        { q: "When does the Utica season start?", a: "Treatments usually begin in May as vegetation leafs out and the first hatches appear, then repeat through the summer until cooler September nights slow the cycle. After a wet spring, starting early pays for itself." },
        { q: "Will larvicide harm the frogs and fish in my pond?", a: "The biological larvicides used in ornamental ponds target mosquito and blackfly larvae and are widely used in sensitive settings. Tell us what lives in your pond when booking and the technician will confirm the product choice for it." },
        { q: "Does mowing help, or is that a myth?", a: "It genuinely helps at the margins. Mosquitoes rest in tall grass and dense ground cover by day, so shorter grass around seating and play areas removes shelter exactly where your family spends time — a useful partner to treatment, not a substitute on floodplain lots." },
      ],
      finalCtaHeading: "Take Your Utica Yard Back From the Mosquitoes",
    },

    'rodent-control': {
      cardBlurb: "Utica's rodent story has two casts: house mice in canal-era homes and deer mice walking in from the farm edges of Oneida County. A baiting, monitoring and exclusion programme for both.",
      metaTitle: "Rodent Control in Utica, NY | House Mice, Deer Mice and Rats",
      metaDesc: "Rodent management in Utica as a continuing programme — secured bait stations, scheduled monitoring and exclusion work for city homes and farm-edge properties alike. Call for an assessment and pricing.",
      h1: "Rodent Control in Utica, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "Oneida County rodents arrive from two directions: the city mouse that has lived off Utica's older housing for generations, and the deer mouse that walks in from the fields and hedgerows at the county's rural edge. Our programme intercepts both, then seals the building against the next arrival.",
      sections: [
        {
          heading: "Two Mice, Two Habits",
          paras: [
            "The house mouse is a commensal — it lives with people, nests in wall voids and appliance insulation, and rarely travels far from its food. The deer mouse, white-bellied and large-eyed, is a field animal that treats a farm-edge house in Clinton or the rural roads outside Rome as winter quarters, caching seeds in attics and wall spaces and ranging further each night.",
            "The distinction matters practically: deer mouse country calls for wider perimeter station coverage and care with droppings, since deer mice are the species linked to hantavirus. We will talk you through safe clean-up of an infested attic rather than leaving you to sweep it dry.",
          ],
        },
        {
          heading: "Older Homes Leak Warm Air — and Mice Follow It",
          paras: [
            "Mice locate entry points by the warm air escaping through them, and a canal-era Utica home leaks from a dozen places: the cellar bulkhead, the coal chute long since sealed with timber, pipe entries from every era of plumbing, the gap where a porch roof abuts the wall. Our survey works the envelope systematically with those historic features in mind, including the roof line — mice climb brick and ivy readily and enter at eaves and vents.",
            "Rome's older stock and the farmhouses scattered through the county get the same survey, plus a look at outbuildings: a grain-fed barn population will reseed a sealed house all winter if the source is ignored.",
          ],
        },
        {
          heading: "The Programme, Season After Season",
          paras: [
            "Stations go down on the routes the survey identifies, secured and mapped; scheduled checks record what each station is doing, so we can watch pressure fall — or catch a new route opening after a storm shifts a bulkhead or a contractor cuts a fresh hole. Exclusion work is folded in as the data points to the entries that matter, from mortar patching on stone cellars to screening the louvres mice use to reach the attic. It is deliberately unglamorous, cumulative work, and it is what keeps a valley home quiet through February.",
          ],
        },
      ],
      faqs: [
        { q: "How do I know if mine are deer mice or house mice?", a: "Deer mice have a sharp two-tone coat — brown above, white below, including the tail — and are likelier in homes bordering fields or woods. House mice are uniformly grey-brown. Droppings and seed caches in the attic are deer mouse signatures. Identification during the survey settles it." },
        { q: "We have a barn and a house. Which do you treat?", a: "Often both need attention, in sequence: stations around the barn reduce the reservoir population while the house is intercepted and sealed. We will assess the whole property and recommend an order of work that fits how you use the buildings." },
        { q: "Is it safe to run a bait programme with livestock and pets around?", a: "Stations are locked, anchored and placed out of animal reach, and their locations are mapped and reviewed with you. Tell us about dogs, cats, poultry or livestock when booking so placement accounts for them from the start." },
        { q: "A mouse died somewhere in the wall. How long does the smell last?", a: "Typically days to a couple of weeks depending on temperature and the animal's size. We can help locate accessible carcasses and advise on odour control meanwhile. Station placement in intercept locations — rather than deep wall voids — is designed to make this uncommon." },
      ],
      finalCtaHeading: "Quiet Your Utica Home With a Rodent Programme",
    },
  },
};
