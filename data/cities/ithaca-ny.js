'use strict';

// ── Ithaca, NY — city hub ────────────────────────────────────────────────────
// Fully localized, UNIQUE content. Rendered by views/city.ejs at
// /new-york/ithaca/. `county` drives the LeadPortal contractor lookup —
// Ithaca is the seat of TOMPKINS County.
// Facts used: Tompkins County seat; south end of Cayuga Lake; two colleges
// drive a large student-rental market (colleges NOT named, per instructions);
// gorges and waterfalls; areas Dryden, Lansing, Trumansburg, Groton, Cayuga
// Heights; ZIP 14850. Lead angle: bed bugs in student rentals. No streets,
// subdivisions, or invented specifics.

module.exports = {
  name: "Ithaca",
  slug: "ithaca",
  county: "Tompkins County",
  region: "NY",
  zips: ["14850"],
  neighborhoods: [
    "Dryden", "Lansing", "Trumansburg", "Groton", "Cayuga Heights",
  ],

  ogImage: "/images/og-default.jpg",

  metaTitle: "Pest Control Ithaca NY — Exterminator & Bed Bug Treatment",
  metaDesc: "Pest control in Ithaca, NY & Tompkins County — bed bugs in student rentals, carpenter ants, mice and mosquitoes around Cayuga Lake. Licensed & insured. Call to ask about pricing and availability.",
  h1: "Pest Control in Ithaca, NY",
  heroSub: "Ithaca's student rentals turn over every semester, its older homes climb hillsides above Cayuga Lake, and its gorges keep everything damp — bed bugs in the rental market, carpenter ants in wet wood, mice at first frost. Get a licensed, insured local crew that knows Tompkins County homes.",

  overviewHeading: "Pest Control Built for Ithaca & Tompkins County",
  overview: [
    "Ithaca's pest pattern starts with its rental market. Two colleges keep a large share of the city's housing in student rentals, and that turnover — new tenants, new furniture, new moves every semester — is exactly how bed bugs travel. Older rental houses divided into units, plus purpose-built apartment buildings, give the bugs wall voids and shared laundry rooms to spread through, and a problem in one unit is rarely only in one unit.",
    "The landscape adds the rest. Ithaca sits at the south end of Cayuga Lake, cut by gorges and waterfalls that keep hillsides and basements damp — carpenter ant and termite conditions at the soil line — while lake-shore and seasonal homes toward Lansing and Trumansburg fight mosquitoes all summer and mice moving into empty houses each fall. A recurring plan tuned to the academic calendar and the lake seasons beats chasing one infestation at a time.",
  ],

  sections: [
    {
      heading: "Why Ithaca Homes Get Pest Pressure",
      paras: [
        "Turnover is the first reason. Every semester change moves thousands of tenants, mattresses, and couches through the city's rentals, and bed bugs ride along unnoticed until a new tenant starts getting bitten. Buildings that treat one unit at a time tend to treat the same building again and again.",
        "Water is the second. Gorge streams, steep wet hillsides, and lake-effect moisture keep foundations and sill plates damp across Ithaca's older housing, and damp wood is the invitation carpenter ants excavate and subterranean termites need. In fall, the first frost sends house mice and deer mice into homes, rentals, and lake houses alike.",
      ],
    },
    {
      heading: "Areas We Serve Around Ithaca",
      paras: [
        "We cover Ithaca and the surrounding Tompkins County communities — the city neighborhoods and the areas below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: "What Happens When You Call",
      paras: [
        "Tell us what you are seeing — bites, droppings, sawdust piles, scratching in the walls — and whether the property is a single-family home, a student rental, or a lake house. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For landlords and property managers, ask about building-wide and turnover programs — inspecting and treating at semester change is when bed bug work does the most good. For homeowners, a recurring plan timed to the seasons covers the rest.",
      ],
    },
  ],

  faqs: [
    { q: "How much does pest control cost in Ithaca?", a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: "Are you licensed and insured in New York?", a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: "I manage student rentals. Can you treat at turnover?", a: "Yes — semester turnover is the best window for bed bug inspection and treatment in student housing, because units are empty and accessible. Ask about a turnover program for your building when you call, including adjoining-unit inspection." },
    { q: "Why do mice get into my Ithaca home every fall?", a: "The first frost is the trigger. House mice and deer mice that spent the summer outside move to warmth, and older foundations — stone, block, and cracked sills — offer plenty of gaps. Seasonal and lake homes left empty are hit hardest. Sealing entry points and a monitored program is the durable fix." },
    { q: "Do you treat lake and seasonal homes near Cayuga Lake?", a: "Yes — we cover homes in Lansing, Trumansburg, and around the south end of Cayuga Lake. Seasonal homes need a plan that accounts for empty months: mosquito work in summer, rodent monitoring through the closed season. Ask about options when you call." },
  ],
  finalCtaHeading: "Get Pest Control in Ithaca",

  pestPages: {
    "pest-control": {
      cardBlurb: "Ithaca pest work splits between year-round homes in the gorges' shade and lake cottages opened each spring. Carpenter ants, spiders and seasonal cover for Tompkins County.",
      metaTitle: "Pest Control Ithaca NY — Homes, Rentals & Lake Cottages",
      metaDesc: "Pest service in Ithaca and Tompkins County: carpenter ants in shaded damp wood, spiders, wasps and cottage opening checks on a recurring plan. Licensed and insured — call to ask about pricing and availability.",
      h1: "Pest Control in Ithaca, NY",
      breadcrumbName: "Pest Control",
      heroSub: "Ithaca homes live in tree shade, gorge damp and lake weather, and the housing churns with renters every year. Our recurring service covers both Ithacas — the family streets and the high-turnover rentals, the winterised house and the Cayuga Lake cottage that sits empty till May.",
      sections: [
        {
          heading: "Shade, Damp and Carpenter Ants",
          paras: [
            "The gorges keep Ithaca beautiful and its timbers damp. Houses tucked under heavy canopy near the creeks hold moisture in their sills, decks and window trim long after rain, and carpenter ants find that softened wood reliably. A satellite nest indoors often means a parent colony in a stump or tree outside — our inspections look at both, because treating the kitchen trail alone leaves the colony intact.",
            "Spiders thrive in the same shade, webbing basement windows and cottage eaves, while wasps colonise porch ceilings and the undersides of lake-house decking through the summer. Autumn brings the usual upstate invaders hunting wall voids, worst in the older housing on the hills.",
          ],
        },
        {
          heading: "Cottages and Seasonal Openings",
          paras: [
            "A cottage closed in October and opened in May has hosted six months of undisturbed tenants: spiders in the corners, wasp nests in the shutters, mice in the drawers, sometimes worse in the bedding store. Our spring opening visit clears and treats before the family arrives, checks the screens and seals that failed over winter, and sets the cottage up for the season instead of spending its first weekend on pest surprises.",
            "Year-round lake homes get a different rhythm — heavier exterior attention through the humid months, and a careful autumn close-down visit so winter guests, feathered or furred, find the doors shut.",
          ],
        },
        {
          heading: "Rentals Need a Standing Plan, Not Emergencies",
          paras: [
            "Landlords and managers of Ithaca's rental housing know the pattern: a pest call ignored in a shared house becomes three calls by mid-semester. A standing service plan across a rental property — kitchens and basements on a regular round, problems logged between tenants — costs less than emergency visits and keeps units lettable at turnover, when a single sighting can sour a signing.",
          ],
        },
      ],
      faqs: [
        { q: "Can you open up our lake cottage in spring?", a: "Yes — that is a standard Tompkins County job. We clear overwintering pests, treat inside and out, check screens, seals and the bedding store, and flag anything that needs a repair hand. Book it a little ahead of your first weekend so the place is ready when you are." },
        { q: "There are large black ants in a tree by the house and now in the kitchen. Connected?", a: "Very possibly. Carpenter ants run colonies in damp trees and stumps and plant satellite nests in nearby damp house wood. The inspection covers the trees and the structure together, and treating both ends is what ends the kitchen trails." },
        { q: "I manage student rentals. Can service run between tenancies?", a: "It can, and turnover is the smartest time for it — empty units are easy to inspect and treat thoroughly. Many landlords pair a turnover visit with the cleaning and changeover work. Call to talk through your properties and the academic calendar you work to." },
        { q: "What about ticks around our wooded lot?", a: "Tick pressure is real in Tompkins County's leaf litter and wood edges. Yard-focused advice — clearing litter, mowing the edge, keeping play areas in the open — plus targeted treatments of the shaded border can cut numbers. Ask when you book and we will look at your lot's layout." },
      ],
      finalCtaHeading: "Arrange Pest Service in Ithaca",
    },

    "termite-control": {
      cardBlurb: "Tompkins County termite pressure is modest but real, concentrated in damp crawlspaces, gorge-shaded foundations and lake-house timbers. Inspections first, treatment where it is warranted.",
      metaTitle: "Termite Control Ithaca NY — Crawlspace & Foundation Inspections",
      metaDesc: "Termite inspection and treatment in Ithaca, NY: eastern subterranean termites in damp crawlspaces and older foundations — barriers, bait stations, annual checks. Call to ask about pricing and availability.",
      h1: "Termite Control in Ithaca, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Ithaca is not termite country the way the South is — but eastern subterranean colonies do work Tompkins County soil, and they pick the dampest foundations: crawlspaces that never dry, gorge-shaded sills, lake cottages sitting low near the shore. Inspection tells you whether your house is on their list.",
      sections: [
        {
          heading: "Where Ithaca Termites Actually Show Up",
          paras: [
            "The pattern here is moisture-led. Houses with vented crawlspaces over bare earth, cottages closed up damp all winter, and older homes whose sills sit close to grade in heavy shade are the recurring addresses. The colony lives in the soil and commutes upward through mud tubes, feeding on sill plates, joist ends and the subfloor around plumbing leaks — a slow, hidden diet that can run for years before a floor feels soft.",
            "Spring swarmers drifting from a basement window well or a cottage porch are the usual first announcement, and they are easily mistaken for flying ants. The distinction matters, and catching a swarmer for identification is the cheapest diagnostic in pest control.",
          ],
        },
        {
          heading: "An Inspection Suited to Local Construction",
          paras: [
            "Tompkins County housing mixes stone foundations, low crawlspaces and cottage piers, so the inspection adapts: under-floor work where access allows, probing of sill and joist ends, a search for shelter tubes on piers and foundation walls, and a moisture reading of the whole picture — gutters, grading, plumbing — because fixing the damp is part of fixing the risk.",
            "Buyers and sellers use the same visit for the wood-destroying-insect inspection lenders often require. You receive the findings in writing, with treatment recommended only where evidence or risk genuinely supports it.",
          ],
        },
        {
          heading: "Treatment and Watchfulness, in Proportion",
          paras: [
            "An active colony near the structure calls for a soil barrier of non-repellent liquid around the foundation, or bait stations where the ground cannot be trenched — rocky gorge-side lots and tight cottage plots often favour stations. Both approaches aim at the colony, not just the feeders you can see.",
            "For the many Ithaca homes with no activity, the proportionate answer is an annual inspection on the calendar. Colonies move slowly; a yearly look at the soil line catches an arrival while it is still a small, localised job.",
          ],
        },
      ],
      faqs: [
        { q: "Are termites common enough in Ithaca to bother inspecting?", a: "Common enough that damp, low, shaded foundations deserve a look — and rare enough that plenty of houses get a clean verdict. The inspection is the point: it converts a worry into a fact about your particular house, either way." },
        { q: "Our cottage sits empty all winter. Is it at more risk?", a: "Somewhat. A closed cottage holds damp, nobody notices a spring swarm indoors, and tubes on the piers go unseen for months. Adding the cottage to an annual inspection round — often paired with the spring opening visit — covers the gap neatly." },
        { q: "How can I tell a termite swarmer from a flying ant?", a: "Termites hold four equal wings, a broad waist and straight antennae; ants have pinched waists, bent antennae and longer front wings. If swarmers appear indoors, save a few in a sealed jar and call — identification decides everything that follows." },
        { q: "What does treatment involve for a crawlspace house?", a: "Usually a soil treatment around the perimeter and, where needed, treatment of piers and soil inside the crawlspace, with access arranged beforehand. The inspector will explain the exact scope for your foundation after seeing it, along with the monitoring that follows." },
      ],
      finalCtaHeading: "Get Your Ithaca Home Inspected for Termites",
    },

    "bed-bug-treatment": {
      cardBlurb: "Ithaca's rental turnover makes bed bugs the city's signature pest call — furnished flats, August changeovers and shared housing. Building-aware treatment with verification.",
      metaTitle: "Bed Bug Treatment Ithaca NY — Rentals, Flats & Homes",
      metaDesc: "Bed bug treatment in Ithaca, NY: inspection, preparation, treatment and verification for rental flats, shared houses and family homes in Tompkins County. Call to ask about pricing and availability.",
      h1: "Bed Bug Treatment in Ithaca, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "If one pest defines Ithaca, it is this one. Two colleges' worth of rental turnover, furnished flats, sublets and moving vans every August — bed bugs ride that churn expertly. We treat units, adjoining units and whole houses, and we verify the result before calling it done.",
      sections: [
        {
          heading: "Turnover Is the Transmission Belt",
          paras: [
            "Every changeover shuffles the risk: a mattress collected from a kerb, a furnished sublet taken sight unseen, a friend's spare room after travel. Bed bugs exploit each hop, settling into bed frames, sofa folds and baseboards in the new place within days. Ithaca's compact rental districts — where flats stack above shops and houses divide into units — let a single infested room seed a building across one semester.",
            "None of this reflects on housekeeping. The cleanest flat in Tompkins County is one infested suitcase away from a problem, which is why our inspections stay factual and our advice stays practical.",
          ],
        },
        {
          heading: "Treating a Unit — and Its Neighbours",
          paras: [
            "The work starts with mapping: beds, upholstered pieces, and the rooms sharing a wall or a ceiling with the sleeping area. Preparation follows — hot laundry, bagging, clearing the treatment zones — with the list adapted for furnished rentals, where half the harbourages belong to the furniture that came with the lease.",
            "Treatment targets the harbourage map, encasements seal the beds, and monitors go down to testify afterwards. Where the map shows spread, we talk to the landlord about inspecting the flats around yours. In multi-unit Ithaca housing, that conversation is the difference between a solved problem and a recurring one.",
          ],
        },
        {
          heading: "Students, Tenants and Landlords: Who Does What",
          paras: [
            "Tenants: report promptly, in writing, and resist the urge to self-treat with bombs or to drag the mattress out — both scatter bugs into shared spaces. New York landlords generally bear the responsibility for keeping rentals free of infestation, and early reporting protects your deposit, your sleep and your neighbours.",
            "Landlords: turnover is your inspection window. A check between tenancies, and a fast response when a tenant reports, keeps one unit's problem from becoming a building's reputation. Ask us about building-wide arrangements when you call.",
          ],
        },
      ],
      faqs: [
        { q: "I am moving into a new flat. Can it be checked first?", a: "Yes, and turnover is the ideal moment — empty rooms inspect quickly and thoroughly. If the previous tenancy left furniture behind, that furniture gets the closest look. Book the check before your belongings move in, not after." },
        { q: "My roommate brought them in. Do all our rooms need treatment?", a: "Possibly not all, but the honest answer comes from the inspection map. Bed bugs concentrate near where people sleep and sit for long stretches; rooms sharing walls with an infested bedroom get checked carefully, and treatment follows the evidence rather than a guess." },
        { q: "Can I just replace the mattress and be done?", a: "Rarely. The mattress is one harbourage among many — frames, baseboards, sofas and bedside furniture usually share the infestation — and an unbagged mattress dragged through the halls can seed the building. Treatment plus an encasement saves most mattresses and solves the wider problem." },
        { q: "How many visits should I expect?", a: "Plan on at least the treatment visit and a verification visit, because eggs hatch on their own timetable after treatment. Heavier infestations, and buildings where several units are involved, take more rounds. We will lay out the expected course after the inspection, not before it." },
      ],
      finalCtaHeading: "Solve Bed Bugs in Your Ithaca Home",
    },

    "cockroach-control": {
      cardBlurb: "Shared kitchens in Ithaca's divided houses and flats breed German roaches fast. Bait-led cleanouts, unit coordination and monitoring for rentals and homes alike.",
      metaTitle: "Cockroach Control Ithaca NY — German Roach Cleanouts",
      metaDesc: "Roach control in Ithaca, NY: gel baiting and growth regulators for German roaches in rental kitchens, shared houses and flats — plus drain roach work. Call to ask about pricing and availability.",
      h1: "Cockroach Control in Ithaca, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "Ithaca's roach map is drawn by its housing: older houses split into flats, kitchens plumbed back to back, several households sharing walls and waste lines. German roaches thrive in exactly that geometry. We clean them out with bait, patience and coordination between units.",
      sections: [
        {
          heading: "Why Divided Houses Breed Roaches",
          paras: [
            "A German roach needs warmth, water, food and a crack — and a converted Ithaca house offers all four in every unit, connected by plumbing chases and shared voids. Treat one kitchen while the flat above keeps breeding and the roaches simply rotate. High tenant turnover adds reintroductions: a roach colony can arrive inside a used microwave, a box of kitchen gear, or a grocery delivery stored overnight.",
            "The arithmetic is unforgiving. One egg case hatches dozens; a female produces several cases in her life. A sighting of two roaches in June is a colony of hundreds by September if the harbourages go untreated.",
          ],
        },
        {
          heading: "The Cleanout, Properly Done",
          paras: [
            "Our visits start with identification and a harbourage hunt — behind and beneath appliances, inside hinge barrels, under sinks, along the warm runs of pipe. Gel bait goes precisely into those places, where the colony feeds; growth regulator follows to break the breeding cycle; a vacuum removes bugs and egg cases on the spot. Fogging is left off the plan deliberately: it flushes roaches into the walls and the neighbours, and Ithaca's divided houses are the worst possible place for it.",
            "Sticky monitors placed at the first visit turn the follow-ups into measurement. When the counts fall to zero and stay there across a hatch cycle, the cleanout is complete — not before.",
          ],
        },
        {
          heading: "Keeping a Shared House Clear",
          paras: [
            "After the cleanout, the building's habits decide whether it holds. Grease films behind stoves, pet bowls left down overnight, recycling stored indoors and cardboard kept in kitchens all subsidise a comeback. For landlords we recommend a simple written routine for tenants at move-in; for tenants, reporting the first roach in writing triggers the landlord's duty to act while the job is still small.",
            "Restaurants, cafes and food shops around the city run on the same principles with a service rhythm of their own — ask about commercial arrangements when you call.",
          ],
        },
      ],
      faqs: [
        { q: "The flat upstairs has roaches and now I do. What should happen?", a: "Both units — and ideally the ones between and beside — need treatment in the same round, because the colony treats the building as one habitat. Tell your landlord in writing; coordinating the units is the landlord's side of the job, and we can schedule the visits together." },
        { q: "Are the products all right in a house with small children?", a: "Gel bait is placed inside cracks, hinges and voids where children cannot reach it, which is one reason baiting suits family housing better than broadcast spraying. Your technician will explain placements and any precautions for your household on the day." },
        { q: "I just moved in and found roaches. Did I bring them?", a: "Not necessarily — an established colony in the harbourages is more likely, especially in a unit that turned over quickly. Either way, report it to your landlord at once; a colony found in week one is the cheapest kind to clear, and early written notice documents that it predates you." },
        { q: "Why do I see more roaches right after the first treatment?", a: "Baiting disturbs the harbourages and draws roaches out to feed, so a brief rise in sightings is common and usually a good sign. The monitors tell the real story over the following weeks. If numbers are not falling by the follow-up, the plan adjusts." },
      ],
      finalCtaHeading: "Clean Roaches Out of Your Ithaca Kitchen",
    },

    "mosquito-control": {
      cardBlurb: "Cayuga Lake's south shore, the inlet flats and gorge creeks give Ithaca a long mosquito season. Barrier visits and larvicide for yards, rentals and lake homes.",
      metaTitle: "Mosquito Control Ithaca NY — Lake & Yard Season Service",
      metaDesc: "Mosquito control in Ithaca, NY: barrier treatment of shaded resting cover and larvicide for standing water around Cayuga Lake's south end and the inlet flats. Call to ask about pricing and availability.",
      h1: "Mosquito Control in Ithaca, NY",
      breadcrumbName: "Mosquito Control",
      heroSub: "Ithaca summers are spent outdoors — gorge trails, lake evenings, porches above the inlet — and mosquitoes know it. Between Cayuga Lake's marshy south end and the creek flats, breeding water is everywhere. A season of barrier visits defends your own ground, yard by yard.",
      sections: [
        {
          heading: "The Lake Flats Set the Baseline",
          paras: [
            "The low ground where the inlet meets Cayuga Lake stays wet through the season, and floodwater mosquitoes hatch from that soil in waves after summer storms. Add the creeks threading the gorges, the shaded seeps on the hillsides and every domestic puddle — plant saucers, tarps, a forgotten bucket behind the garage — and Ithaca's baseline pressure is high before your yard contributes anything.",
            "Adults rest through the day in the cool, still air of shrubs, ivy and under-deck spaces, then feed from dusk. New York's health department tracks West Nile virus in Tompkins County most summers, so thinning the crowd around your home is a sensible precaution as well as a comfort.",
          ],
        },
        {
          heading: "Defending Your Own Ground",
          paras: [
            "The programme treats what your property controls. Barrier applications coat the resting vegetation and shaded structures, renewed through the season as growth and weather wear them. Standing water that cannot be emptied — a swale, a drainage pocket, the low corner by the drive — gets larvicide so it produces nothing. And the first visit includes a breeder hunt around the house, because the bucket behind the garage outproduces the lake shore, per square foot, by a wide margin.",
            "Lake cottages and seasonal homes join the same round, timed to the weeks the property is actually occupied, so the deck is defended when the family is there to use it.",
          ],
        },
        {
          heading: "Rental Yards and Shared Spaces",
          paras: [
            "Landlords in the city's rental districts use the service differently: the goal is a yard and porch tenants can use without complaint through the summer, maintained on the same visit rhythm as the rest of the property's pest plan. Shared courtyards and the green strips behind divided houses respond well, since the resting cover is usually one hedge and one shaded wall.",
          ],
        },
      ],
      faqs: [
        { q: "When does Ithaca's mosquito season run?", a: "From May into October, peaking with the heat and humidity of July and August and spiking after storms swell the inlet flats. Enrolling before the peak — ideally in spring — keeps numbers suppressed instead of chasing them later." },
        { q: "Can you treat the marshy ground near the lake?", a: "Public and regulated shoreline cannot be treated, and we will say so plainly. What we can do is defend your lot: barrier-treated resting cover and zero breeding water on your own ground makes a yard noticeably calmer even beside the flats." },
        { q: "We only use the cottage six weeks a year. Is a season plan worth it?", a: "It can be arranged around occupancy — visits concentrated in the weeks you are there, with the property checked as part of the round. Tell us your dates when you call and we will shape the schedule to them." },
        { q: "How soon after a visit can we use the yard?", a: "Once treated foliage has dried, which your technician will confirm on the day — typically a short interval. Applications avoid blooms and are timed with pollinators in mind; mention gardens, hives or a pond when you book." },
      ],
      finalCtaHeading: "Enjoy an Ithaca Summer With Fewer Mosquitoes",
    },

    "rodent-control": {
      cardBlurb: "Deer mice invade Cayuga Lake cottages over winter and house mice work Ithaca's older rentals all year. A recurring programme of stations, monitoring and sealing.",
      metaTitle: "Rodent Control Ithaca NY — Mice in Homes & Cottages",
      metaDesc: "Rodent control in Ithaca and Tompkins County: an ongoing baiting, monitoring and exclusion programme for deer mice and house mice in homes, rentals and lake cottages. Call to ask about pricing and availability.",
      h1: "Rodent Control in Ithaca, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "Ithaca's signature rodent is the deer mouse, and its signature victim is the empty house — the lake cottage in February, the rental between tenancies, the spare room nobody opens. Our recurring programme keeps stations watched and gaps sealed in occupied and empty homes alike.",
      sections: [
        {
          heading: "Deer Mice and the Empty-House Problem",
          paras: [
            "Deer mice — two-toned, big-eyed, and thoroughly at home in Tompkins County's woods — move indoors when cold sets in and breed quietly wherever a house sits undisturbed. Cottages discover the damage at spring opening: nests in drawer linens, droppings along the kitchen counters, seed caches in the sofa. Because deer mice can carry hantavirus in their droppings, cottage clean-ups deserve care — ventilate first, wet down droppings rather than sweeping them dry, and glove up.",
            "In town, house mice run the older rentals and divided houses, commuting through the voids between units and turning up wherever a tenancy changes and the cleaning missed the cupboard backs.",
          ],
        },
        {
          heading: "A Programme That Watches Empty Houses",
          paras: [
            "The recurring structure is what makes this work for seasonal and rental properties. Stations are placed and mapped at the opening survey — cottage kitchens, cottage crawlspaces, rental basements, utility chases — then checked and refreshed on schedule whether or not anyone is living there. The monitoring record shows when pressure rises, so a problem building toward winter is caught in autumn.",
            "Sealing is scheduled into the same rounds: gaps at cottage sills and pipe entries, screens on vents, sweeps where doors have settled. For a cottage, the autumn close-down visit doubles as the rodent-proofing visit, and the spring opening visit reads the monitors before the family unpacks.",
          ],
        },
        {
          heading: "Rats Are the Exception Here — and Handled Straightforwardly",
          paras: [
            "Norway rats appear in Ithaca mainly around dense housing, food businesses and waste storage near the flats. The approach is the same programme discipline applied harder: burrow mapping, station placement along their runs, and honest work on the food and shelter drawing them — dumpsters, compost, pet food. Where a property's waste arrangements are the root cause, we will say so and help you fix the arrangement, not just the rats.",
          ],
        },
      ],
      faqs: [
        { q: "We opened the cottage to mouse droppings everywhere. What first?", a: "Air the place out before cleaning, avoid dry sweeping, and dampen droppings with disinfectant before wiping them up, wearing gloves. Then call us: the opening visit clears the current evidence, sets stations, and finds the entries so next winter's opening is a different story." },
        { q: "Can you service a cottage we are absent from most of the year?", a: "Yes — that is precisely what the recurring programme is for. Stations are checked on schedule regardless of occupancy, and we report what the monitors show. Pair it with the autumn close-down sealing visit for the full effect." },
        { q: "I keep mice out for a month and they return. What is missing?", a: "Almost always the sealing. Baiting reduces the population; only closing the entries — a gap at the sill, an unscreened vent, a pipe hole — stops the replacements. Our surveys list the gaps and the programme closes them in order of importance." },
        { q: "Are deer mice dangerous?", a: "Their droppings can carry hantavirus, which is uncommon but serious, so clean-ups should follow the ventilate-and-wet method rather than dry sweeping or vacuuming. Day to day, the bigger issues are contaminated food stores and gnawed wiring — both good reasons to keep them out rather than tolerate them." },
      ],
      finalCtaHeading: "Protect Your Ithaca Home or Cottage From Mice",
    },
  },
};
