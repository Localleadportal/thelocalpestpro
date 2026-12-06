'use strict';

// ── Cortland, NY — city hub ──────────────────────────────────────────────────
// Fully localized, UNIQUE content. Rendered by views/city.ejs at
// /new-york/cortland/. `county` drives the LeadPortal contractor lookup —
// Cortland is the seat of CORTLAND County.
// Facts used: Cortland County seat; a college town with a student-rental
// market (college NOT named, per instructions); Homer is the neighbouring
// village; areas Homer, McGraw, Marathon, Cincinnatus; ZIP 13045. No streets,
// subdivisions, or invented specifics.

module.exports = {
  name: "Cortland",
  slug: "cortland",
  county: "Cortland County",
  region: "NY",
  zips: ["13045"],
  neighborhoods: [
    "Homer", "McGraw", "Marathon", "Cincinnatus",
  ],

  ogImage: "/images/og-default.jpg",

  metaTitle: "Pest Control Cortland NY — Exterminator & Rodent Control",
  metaDesc: "Pest control in Cortland, NY & Cortland County — bed bugs in student rentals, carpenter ants, mice and roaches in older homes. Licensed & insured. Call to ask about pricing and availability.",
  h1: "Pest Control in Cortland, NY",
  heroSub: "Cortland is a small college town in a rural county, and its pest pattern follows — bed bugs riding the student-rental turnover, carpenter ants in damp older wood, mice out of the surrounding countryside at first frost. Get a licensed, insured local crew that knows Cortland County homes.",

  overviewHeading: "Pest Control Built for Cortland & Cortland County",
  overview: [
    "Cortland's housing splits two ways. In the city, a college keeps a steady share of homes in student rentals, and that turnover — new tenants and new furniture every semester — is how bed bugs travel, while the city's older owner-occupied homes fight the standard upstate load: carpenter ants in damp wood, mice in stone and block foundations, roaches in the older multi-unit buildings.",
    "The county around it is rural, and Homer, McGraw, Marathon, and Cincinnatus share the farm-country version of the same problems: deer mice moving in from the fields each fall, cluster flies in farmhouse walls, and mosquitoes wherever low ground holds water. A recurring plan tuned to the academic calendar and the rural seasons beats chasing one infestation at a time.",
  ],

  sections: [
    {
      heading: "Why Cortland Homes Get Pest Pressure",
      paras: [
        "Turnover is the first reason in the city. Every semester change moves tenants, mattresses, and couches through the same rental stock, and bed bugs ride along unnoticed until someone starts getting bitten. Buildings that treat one unit at a time tend to treat the same building again.",
        "Age and countryside are the second. Cortland's older foundations crack and shift through freeze-thaw cycles, opening the quarter-inch gaps mice need, and a home at the edge of fields hosts a standing outdoor rodent population that tests it every fall. Damp basements — common in the county's older homes — feed carpenter ants and basement roaches the rest of the year.",
      ],
    },
    {
      heading: "Areas We Serve Around Cortland",
      paras: [
        "We cover Cortland and the surrounding Cortland County communities — the city neighborhoods and the areas below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: "What Happens When You Call",
      paras: [
        "Tell us what you are seeing — bites, droppings, sawdust piles, scratching in the walls — and whether the property is a single-family home, a student rental, or a farmhouse. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For landlords, ask about inspection and treatment at semester turnover, when units are empty and accessible. For homeowners, a recurring plan timed to the seasons covers the rest — and costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: "How much does pest control cost in Cortland?", a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: "Are you licensed and insured in New York?", a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: "I rent to students. When is the best time to treat for bed bugs?", a: "At semester turnover, when units are empty and accessible — that is when inspection of adjoining units and a proper treatment do the most good. Ask about a turnover program for your building when you call." },
    { q: "Why do mice get into my Cortland home every fall?", a: "The first frost is the trigger. House mice and deer mice that spent the summer in the surrounding fields move to warmth, and older foundations — stone, block, and cracked sills — offer plenty of gaps. Sealing entry points and a monitored program through the cold months is the durable fix." },
    { q: "Do you serve Homer and the rest of the county?", a: "Yes — we cover Cortland and the surrounding communities including Homer, McGraw, Marathon, and Cincinnatus. Call and we will confirm coverage for your address." },
  ],
  finalCtaHeading: "Get Pest Control in Cortland",

  pestPages: {
    "pest-control": {
      cardBlurb: "Village homes in Cortland and Homer, rentals that turn over yearly, rural lots at the county edge — recurring pest cover for ants, wasps, spiders and seasonal invaders.",
      metaTitle: "Pest Control Cortland NY — Homes & Rentals",
      metaDesc: "Pest service in Cortland, Homer and Cortland County: carpenter ants, wasps, spiders, stink bugs and cluster flies on a recurring plan for homes and rentals. Call to ask about pricing and availability.",
      h1: "Pest Control in Cortland, NY",
      breadcrumbName: "Pest Control",
      heroSub: "Cortland mixes village streets, a busy rental market and open country in every direction, and its pests follow that mix. Our recurring service keeps family homes, village doubles in Homer and rental properties ahead of the year's ant, wasp and invader seasons.",
      sections: [
        {
          heading: "A Valley Town's Pest Calendar",
          paras: [
            "Spring in the Tioughnioga valley wakes the carpenter ants first, working the damp porch wood and window trim of Cortland's older homes. Summer belongs to the wasps — paper wasps under every porch ceiling, yellowjackets in the ground by August — and to the pavement ants threading the cracks of drives and walks. Spiders settle the basements of the village housing stock and stay.",
            "Autumn is the invasion season: stink bugs and cluster flies crowd the south walls of houses from Cortland to Homer, looking for the wall void that will winter them. Rural lots add field-edge pressure of every kind, from earwigs in the mulch to wasp nests in the barn eaves.",
          ],
        },
        {
          heading: "Rentals: Where Prevention Pays Twice",
          paras: [
            "Cortland's rental homes and small blocks turn over with the academic year, and pest problems love a change of tenants — a kitchen left uncleaned for a month, a basement nobody enters, a sighting nobody reports. Landlords on a standing service plan get regular rounds of the kitchens, basements and exteriors, with problems logged and handled while they are small, and a clean bill to show incoming tenants.",
            "For tenants, the plan means a number to call that is answered by the company already servicing the building, rather than a fresh search at the worst moment.",
          ],
        },
        {
          heading: "How the Recurring Rounds Run",
          paras: [
            "Each property is serviced on a set cycle through the year. The rounds open with a full inspection and treatment of the active problem, settle into an exterior barrier maintained at the foundation, frames and eaves, and adjust with the seasons — ant work in spring, wasp prevention through summer, an invader barrier and gap check as autumn approaches, indoor attention in winter. After each visit you hear what was found and what was done, in plain terms.",
          ],
        },
      ],
      faqs: [
        { q: "What are the bugs swarming my porch light and siding in autumn?", a: "Most likely a mix of stink bugs, cluster flies and lady beetles gathering on the warm wall before slipping inside for winter. They neither bite nor breed indoors. An exterior treatment applied before the gathering peaks, plus sealing around frames, is the measure that works — indoor sprays in October are mostly theatre." },
        { q: "I own two rental houses in Cortland. Can they share a plan?", a: "Yes. Properties are commonly grouped under one arrangement with visits on the same round, and turnover visits can be timed between tenancies when the houses stand empty. Call with the addresses and we will set out the options." },
        { q: "Are carpenter ants a worry in Homer's older homes?", a: "They are the area's main wood pest. Look for coarse sawdust beneath window frames and porch wood, and for large black ants trailing after dark. Because they nest in damp timber, the inspection includes the moisture source — fixing both is what makes the treatment hold." },
        { q: "What do I need to do before a service visit?", a: "Very little for routine rounds: clear access to the foundation line, keep pets in during the exterior work, and tell us about any new activity you have noticed. If an interior treatment is planned, we will give you the short preparation list when the visit is booked." },
      ],
      finalCtaHeading: "Set Up Pest Service in Cortland",
    },

    "termite-control": {
      cardBlurb: "Valley-floor damp and older Cortland foundations give subterranean termites their openings. Careful inspections with barrier and bait options across Cortland County.",
      metaTitle: "Termite Control Cortland NY — Inspection & Treatment",
      metaDesc: "Termite inspection and treatment in Cortland and Homer, NY: eastern subterranean termites at damp foundations, porches and crawlspaces — barriers and bait stations. Call to ask about pricing and availability.",
      h1: "Termite Control in Cortland, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Cortland's termite risk is quiet but genuine. The valley floor keeps foundation soil damp, the housing stock is old, and porches and additions give colonies their wood-to-earth handshake. An inspection of the soil line is how a Cortland homeowner finds out which side of the line their house stands on.",
      sections: [
        {
          heading: "Why the Valley Floor Suits Them",
          paras: [
            "Eastern subterranean termites — the sole termite species established in New York — need three things: soil moisture, shelter and wood. Cortland County supplies the first generously along the Tioughnioga flats, where lots drain slowly and spring water tables run high. The second and third come from the houses themselves: sills close to grade, crawlspaces over bare earth, porch framing buried at the edges, firewood and old stumps near the walls.",
            "A colony commutes from the soil into the wood through mud tubes, eats the soft springwood and leaves the grain, and can work a sill for seasons before any sign surfaces in the rooms above. That silence is the argument for inspecting rather than waiting.",
          ],
        },
        {
          heading: "Reading the Signs, and the Inspection Itself",
          paras: [
            "Homeowners spot swarmers first — a brief flight of winged insects near a basement window in spring, wings shed on the sill afterward. Tubes of dried mud on foundation walls, wood that sounds hollow or probes soft, and paint blistering over a damp wall base complete the usual list. Each sign is easy to explain away; together or alone, they earn a professional look.",
            "The inspection works the cellar and crawlspace with light and probe — sill plate, joist ends, piers, the soil line outside — and finishes with a clear statement: activity or none, damage or none, and what we advise. For home sales, the same visit produces the wood-destroying-insect documentation lenders ask for.",
          ],
        },
        {
          heading: "Matching Treatment to a Cortland Foundation",
          paras: [
            "A non-repellent liquid worked into the soil around the foundation is the standard defence where digging is straightforward, forming a zone foraging termites cross and share with the colony. Bait stations set around the perimeter suit the houses where trenching fights patios, wells or shallow bedrock, and they double as monitored sentries between inspections.",
            "Houses that come back clear are not sent away and forgotten. An annual inspection keeps the verdict current — the sensible standing arrangement for older valley homes, and a modest one beside the cost of structural repair.",
          ],
        },
      ],
      faqs: [
        { q: "Do we really have termites in Cortland County?", a: "Yes — pressure is lighter than downstate or in the South, but eastern subterranean colonies are established here, and the homes they choose are the damp-founded older ones the county has in number. Swarmers in spring are the most common way owners discover them." },
        { q: "How is a termite inspection different from a home inspection?", a: "It concentrates entirely on wood-destroying insects: the inspector crawls the cellar and crawlspace, probes the sill and joists, and hunts tubes and damage rather than surveying the whole building's systems. For a purchase, it is the inspection a lender's WDI requirement refers to." },
        { q: "Our house has a dirt-floor crawlspace. Does that raise the risk?", a: "It raises both the moisture and the concealment, which is the combination termites prefer. It does not make an infestation certain — plenty of such houses inspect clean — but it puts the house in the group that benefits most from a regular inspection rhythm." },
        { q: "If treatment is needed, how disruptive is it?", a: "Most soil treatment is exterior work — trenching and treating around the foundation line, with some drilling where concrete abuts the house. The inspector will walk you through the scope for your foundation before anything is scheduled, so there are no surprises on the day." },
      ],
      finalCtaHeading: "Book a Cortland Termite Inspection",
    },

    "bed-bug-treatment": {
      cardBlurb: "Cortland's rental turnover keeps bed bugs circulating between flats, houses and shared living. Unit-plus-neighbour treatment, preparation support and verification visits.",
      metaTitle: "Bed Bug Treatment Cortland NY — Rentals & Family Homes",
      metaDesc: "Bed bug treatment in Cortland and Homer, NY: inspection, preparation guidance, harbourage treatment and follow-up verification for rentals and homes. Call to ask about pricing and availability.",
      h1: "Bed Bug Treatment in Cortland, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "A college town's housing never sits still — leases turn over every summer, furniture moves between houses, guests fill the spare beds. Bed bugs ride that motion in Cortland more than any other pest. We treat the infested rooms and the units around them, and we come back to prove it worked.",
      sections: [
        {
          heading: "Turnover Keeps Them Circulating",
          paras: [
            "Every summer Cortland reshuffles: students leave, new tenants arrive, landlords refurnish, and a lively trade in secondhand beds and sofas runs through it all. Bed bugs are built for exactly this — patient in a stored mattress, invisible in a bedstead's screw holes, ready to feed the first night a new tenant sleeps. Shared houses with several bedrooms and a common sofa are the richest habitat, because the bugs get multiple hosts within one set of walls.",
            "The first signs in a fresh tenancy are often misread — welts blamed on the summer's mosquitoes, specks on a seam overlooked during the rush of moving in. Catching them in the first weeks keeps the job to one or two rooms.",
          ],
        },
        {
          heading: "The Treatment Sequence",
          paras: [
            "We begin by mapping the infestation room by room: every bed, the upholstered furniture, the baseboards and the rooms sharing walls with the sleeping areas. Preparation instructions follow, scaled to the household — hot laundering and bagging of bedding and clothes, clearing around the beds, leaving the harbourages accessible rather than dismantling them.",
            "Treatment then works the map: the harbourages receive the combination of methods the rooms require, beds are encased where that helps, and monitors are placed to catch what the eye misses. The verification visit, timed after eggs present at treatment would have hatched, decides whether the job is finished or needs another round under the plan.",
          ],
        },
        {
          heading: "Landlords, Tenants and the Space Between",
          paras: [
            "In New York the landlord generally carries the duty to keep a rental free of infestation, so tenants should report in writing at the first suspicion — and landlords should treat a report as the cheapest call they will get on the subject. Treating one bedroom of a shared house while the sofa and the next bedroom go unchecked is the classic false economy in Cortland's rentals; we will always tell an owner honestly when the map says the job is bigger than one room.",
            "At turnover, an inspection between tenancies is the strongest habit a landlord can build. Empty rooms are quick to check, and a clean start is easier to keep than a problem is to chase.",
          ],
        },
      ],
      faqs: [
        { q: "We just moved in and found bed bugs. Were they already here?", a: "Quite possibly — bugs can wait months in an empty unit, and a fast turnover may never have exposed them. Report it to your landlord in writing straight away; that notice matters, and an inspection can usually judge from the harbourages and the spread whether the infestation predates your arrival." },
        { q: "Should our whole shared house be treated?", a: "The inspection map decides. Bed bugs concentrate where people sleep and lounge, so every bedroom and the shared living room get checked in a shared house. Treatment follows what the map shows — sometimes one room, sometimes several — rather than a blanket assumption either way." },
        { q: "Can we stay in the house during treatment?", a: "In most cases you can return once treated areas have dried and the technician clears the rooms — the exact interval is given on the day. Keep sleeping in your own beds afterward; moving to a friend's floor risks carrying the problem with you and spreads the map we just treated." },
        { q: "Is there anything that actually keeps them from coming back?", a: "Care with secondhand furniture is the big one — inspect seams and joints before anything upholstered crosses the threshold, and be wary of kerbside mattresses entirely. Encasements on the beds, and a quick seam check after travel, catch most reintroductions while they are still a single room's problem." },
      ],
      finalCtaHeading: "Get Bed Bug Treatment in Cortland",
    },

    "cockroach-control": {
      cardBlurb: "Roaches in Cortland concentrate in rental kitchens and shared houses. Bait-first cleanouts, building coordination and honest monitoring until the traps come up empty.",
      metaTitle: "Cockroach Control Cortland NY — Rental & Home Cleanouts",
      metaDesc: "Roach control in Cortland, NY: gel baiting, growth regulators and monitoring for German roaches in rental kitchens, shared houses and flats. Call to ask about pricing and availability.",
      h1: "Cockroach Control in Cortland, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "Cortland's roach work lives where its housing is densest — rental kitchens, divided village houses, small blocks where several households share a plumbing stack. German roaches breed in that warmth and connectivity. We clean them out with bait and follow-through, not with foggers and hope.",
      sections: [
        {
          heading: "The Shared-House Problem",
          paras: [
            "A German cockroach colony does not recognise a lease. In a Cortland house divided into flats, the pipes and cable runs between kitchens are open highways, and a colony based behind one tenant's stove forages through three homes. Turnover feeds the cycle: a departing tenant's infested small appliances, a kitchen left standing dirty for a month, a new household's boxes stored against the warm wall.",
            "The breeding pace does the rest. Sheltered egg cases, young maturing in weeks, harbourages in every appliance motor and hinge — a problem noticed as a handful of roaches at the summer's start is a building-wide population by the time the autumn tenants settle in.",
          ],
        },
        {
          heading: "Bait, Vacuum, Monitor — in That Order",
          paras: [
            "The cleanout opens with a harbourage survey: under sinks, behind stoves and fridges, inside the warm dark of appliance housings. Gel bait is placed in the cracks and joints where the colony actually feeds — roaches take it back to the cluster, which is how a bait outperforms a spray that only reaches the insects caught in the open. Growth regulators follow, so the young that hatch stop short of breeding.",
            "A vacuum extraction on the first visit removes live insects and egg cases outright, and sticky monitors placed around the kitchen convert the follow-ups into arithmetic: counts falling, then holding at zero across a hatch cycle, is what finished looks like. Foggers are excluded on principle — in shared housing they mostly evict roaches into the neighbours.",
          ],
        },
        {
          heading: "Holding the Line Afterward",
          paras: [
            "Landlords keep the result by treating the building as the unit: adjoining flats join the round, turnover includes a kitchen check, and tenants get simple written guidance — grease kept wiped, food sealed, cardboard out of the kitchen, sightings reported at once rather than sprayed at privately. Private sprays between our visits can sabotage fresh bait, so the guidance matters more than it sounds.",
            "Homeowners in Cortland and Homer get the same cleanout shaped to a single household, plus the cellar and drain check for the big American roaches that wander up from damp lower levels after wet weather.",
          ],
        },
      ],
      faqs: [
        { q: "My landlord sent someone who sprayed once and the roaches stayed. Why?", a: "A single spray cannot reach a colony living inside appliance housings and wall voids, and German roaches commonly tolerate the standard spray chemicals. Baiting reaches the cluster through the roaches' own feeding, and the programme's follow-up visits handle the egg cases hatching afterward. The method, not the effort, was the gap." },
        { q: "As a tenant, what should I do when I first see roaches?", a: "Write to your landlord — in New York, keeping the unit free of infestation is generally the landlord's duty — and note the date. Keep food sealed, wipe grease, and avoid your own sprays near where treatment will go. Early written notice is what turns a one-kitchen job into a building plan before the colony spreads." },
        { q: "Are roaches in a rental a health issue or just unpleasant?", a: "Both, honestly. German roach debris is a documented trigger for asthma and allergies, with children the most affected, and any roach crossing food surfaces is a contamination concern. That is why a breeding colony deserves prompt, thorough treatment rather than a cosmetic spray." },
        { q: "How many visits does a cleanout usually take?", a: "A light infestation may settle in a couple of visits; an established colony in a shared house takes a programme of rounds, with monitors guiding each one. We will give you the expected course after the first survey — and the counts at each visit show whether we are on it." },
      ],
      finalCtaHeading: "Clear Roaches From Your Cortland Kitchen",
    },

    "mosquito-control": {
      cardBlurb: "The Tioughnioga river valley, wet low lots and shaded village yards keep Cortland mosquitoes biting till October. Seasonal barriers and larvicide for homes in Cortland and Homer.",
      metaTitle: "Mosquito Control Cortland NY — Seasonal Yard Programme",
      metaDesc: "Mosquito control in Cortland and Homer, NY: barrier treatment of shaded resting cover plus larvicide for standing water, on a seasonal round of visits. Call to ask about pricing and availability.",
      h1: "Mosquito Control in Cortland, NY",
      breadcrumbName: "Mosquito Control",
      heroSub: "Cortland summers are porch summers, and the Tioughnioga valley works hard to spoil them — river flats that stay wet, yards that drain slowly, shade everywhere mosquitoes like to rest. Our seasonal programme defends your ground with barrier visits and larvicide from late spring to the first frosts.",
      sections: [
        {
          heading: "River Valley Arithmetic",
          paras: [
            "Mosquito numbers here are set by water and shade. The river flats and the drainage lines crossing Cortland's lower lots hold breeding water after every storm, and the valley's village yards — hedged, treed, fenced — offer the cool, still resting cover adults need through the day. Your own lot then adds its contribution: the gutter that sags, the tarp over the woodpile, the saucers and toys that fill with rain.",
            "The state health department's summer monitoring includes this region for West Nile virus most years, which makes a defended yard a health measure for the household — and for the dog, whose heartworm risk rides on the same bites.",
          ],
        },
        {
          heading: "How a Season of Visits Works",
          paras: [
            "The programme opens with a property walk: resting cover mapped, breeding water listed, the wet corners noted. Barrier treatment is applied to the shrubs, hedges, tree lines and under-deck spaces where adults spend the day, then renewed on a steady cycle — growth, rain and new arrivals from the flats all erode it, and even coverage is what keeps dusk tolerable.",
            "Standing water that cannot be tipped out — a swale, a drainage pocket — is larvicided so it raises nothing. What can be tipped, we tip on the visit and list for you between visits; on most Cortland lots, the household's own containers breed more mosquitoes than the river does.",
          ],
        },
        {
          heading: "Village Yards and Rural Lots Alike",
          paras: [
            "In the village, the defended ground is compact — a porch, a patio, a strip of garden — and responds quickly. Out on the rural roads toward Homer and beyond, lots border meadows and wet woods that no programme can empty, so the strategy defends the core where the family actually sits, ringed with treated cover. Either way the measure of success is the same: an evening outside without being driven in.",
          ],
        },
      ],
      faqs: [
        { q: "When should we start, and when does it end?", a: "Visits typically begin in May, ahead of the build-up, and run until the cold nights of October thin the last of them. The heavy weeks are July and August, especially after storms top up the valley's standing water — starting early is what keeps those weeks manageable." },
        { q: "How often do treatments happen?", a: "On a regular cycle through the season, because the barrier residue fades and mosquitoes drift in from untreated ground around you. The plan we set out at the first visit states the spacing, and we can plan an extra visit ahead of a big garden event if you ask in time." },
        { q: "Is it safe for the vegetable garden and our hens?", a: "Treatments target resting vegetation and shaded structures with EPA-registered products at label rates, steering clear of blooms and food beds, and the yard is used again once applications have dried — the technician confirms timing on the day. Mention gardens, hens or a pond when booking so the route is planned around them." },
        { q: "The low end of our lot is always wet. Can that be handled?", a: "Yes — persistent standing water on your property can be larvicided on the visit cycle so it produces nothing. If the wetness comes from drainage you could regrade, we will point that out too; a dry corner needs no treatment at all." },
      ],
      finalCtaHeading: "Spend Summer Evenings Outside in Cortland",
    },

    "rodent-control": {
      cardBlurb: "Rural Cortland County sends mice into village homes every autumn, and rats haunt the low ground by the river. A recurring programme of stations, monitoring and sealing.",
      metaTitle: "Rodent Control Cortland NY — Mice & Rats, Recurring Programme",
      metaDesc: "Rodent control in Cortland, Homer and Cortland County: ongoing baiting, monitoring and exclusion for house mice, deer mice and Norway rats in homes and rural properties. Call to ask about pricing and availability.",
      h1: "Rodent Control in Cortland, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "Cortland County is farm and village country, and its rodents commute between the two — mice out of the fields into Homer's and Cortland's older homes each autumn, rats along the low river ground all year. We manage them with a recurring programme: stations watched on schedule, pressure measured, entries sealed shut.",
      sections: [
        {
          heading: "The County's Autumn Tenants",
          paras: [
            "Deer mice and white-footed mice spend the growing season in the county's fields, hedgerows and wood edges, then trade that address for yours when the cold arrives. Village homes are not exempt — a Cortland house with a garden, a garage and a settled foundation offers the same welcome as a farmhouse, and the mice need only a quarter-inch of gap at a sill, a vent or a pipe entry to accept it.",
            "House mice, the year-round indoor breeders, fill the rest of the picture in the denser housing and rentals. Either way, winter signs are familiar: droppings in the cellar and the pantry, rustling in the walls after dark, a nest of shredded insulation discovered in the spring clean-out.",
          ],
        },
        {
          heading: "Rats Keep the Low Ground",
          paras: [
            "Norway rats hold the damper, denser corners — burrow systems under outbuildings and porches, runs along the riverbanks and drainage lines, colonies wherever waste food and undisturbed cover meet. They travel fixed routes, feed cautiously and learn quickly, so their control depends on mapped burrows, patient station placement and cutting off the food that sustains the colony: spilled feed, unsecured rubbish, pet food left out overnight.",
            "Left alone, a burrow system grows into the structure it shelters against. The survey stage — reading the burrows and runs before any station goes down — is what keeps a rat job proportionate.",
          ],
        },
        {
          heading: "The Programme's Moving Parts",
          paras: [
            "It starts with a survey of house, garage and outbuildings: entries, runs, burrows, harbourage. Locked bait stations follow, set on the travel lines and mapped. Return visits refresh the stations and read the consumption, which tells us whether pressure is falling, steady or rising — and the sealing list from the survey gets worked through alongside: mesh and sealant at penetrations, door sweeps, vent screens, mortar and trim repairs where weather has opened the way in.",
            "Rental properties fold into the same rhythm, with the monitoring record giving landlords a clear account of each building's state between tenancies.",
          ],
        },
      ],
      faqs: [
        { q: "Every autumn the mice arrive like clockwork. Can that actually be stopped?", a: "The migration cannot be stopped, but the welcome can. Stations intercept the arrivals and, more importantly, the sealing work closes the entries they have used for years. Houses that complete the exclusion list typically go from a yearly invasion to the occasional mouse caught at the perimeter." },
        { q: "I have found a burrow by the shed. Should I fill it in?", a: "Not before the survey — an occupied burrow system is information, and filling entrances can scatter the colony into new cover, sometimes the house. Keep pets away from it, note where the runs lead, and let the first visit map the system before anything is disturbed." },
        { q: "How safe is the bait around children, pets and livestock?", a: "Bait is only ever dispensed inside locked, tamper-resistant stations, sited on rodent runs away from where children, pets and farm animals go, and each station is mapped and serviced on the programme's schedule. Raise any specific animal concerns when you book and we will plan placements around them." },
        { q: "Something bigger is thumping in our attic. Is that covered?", a: "Loud daytime thumping usually means a squirrel, and raccoons and bats are also wildlife work rather than part of this mouse and rat programme. Describe the sounds and their timing when you call — we will tell you honestly which service you need." },
      ],
      finalCtaHeading: "Start Rodent Cover for Your Cortland Home",
    },
  },
};
