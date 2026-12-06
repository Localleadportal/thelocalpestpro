'use strict';

// ── Auburn, NY — city hub ────────────────────────────────────────────────────
// Fully localized, UNIQUE content. Rendered by views/city.ejs at
// /new-york/auburn/. `county` drives the LeadPortal contractor lookup —
// Auburn is the seat of CAYUGA County.
// Facts used: Cayuga County seat; the Owasco Lake outlet runs through the
// city; older housing stock; farm country around it; areas Weedsport, Port
// Byron, Sennett, Fleming; ZIP 13021. No streets, subdivisions, or invented
// specifics.

module.exports = {
  name: "Auburn",
  slug: "auburn",
  county: "Cayuga County",
  region: "NY",
  zips: ["13021"],
  neighborhoods: [
    "Weedsport", "Port Byron", "Sennett", "Fleming",
  ],

  ogImage: "/images/og-default.jpg",

  metaTitle: "Pest Control Auburn NY — Exterminator & Rodent Control",
  metaDesc: "Pest control in Auburn, NY & Cayuga County — carpenter ants, mice, roaches and mosquitoes in older homes and farm-country properties. Licensed & insured. Call to ask about pricing and availability.",
  h1: "Pest Control in Auburn, NY",
  heroSub: "Auburn's older housing stock and the farm country around it set the pest pattern — carpenter ants in damp wood, mice out of the fields at first frost, roaches in the older multi-unit buildings, mosquitoes off Owasco Lake. Get a licensed, insured local crew that knows Cayuga County homes.",

  overviewHeading: "Pest Control Built for Auburn & Cayuga County",
  overview: [
    "Auburn is an older-housing city in the middle of farm country, and its pest problems come from both directions. Inside the city, older homes with stone and block foundations and a century of additions give mice, roaches, and carpenter ants the hidden runways they want — and the Owasco Lake outlet running through the city keeps nearby ground and basements damp, which is what carpenter ants and subterranean termites look for at the soil line.",
    "Outside the city, the fields set the calendar. Deer mice and house mice live in the surrounding farm country all summer and move into houses, barns, and outbuildings when the cold arrives; grain, feed, and stored equipment give rodents and insects harbourage that city homes never see. Sennett, Fleming, Weedsport, and Port Byron share the same mix. A recurring plan tuned to that calendar beats chasing one infestation at a time.",
  ],

  sections: [
    {
      heading: "Why Auburn Homes Get Pest Pressure",
      paras: [
        "Age is the first reason. Much of Auburn was built before modern sealing and screening, and older foundations crack and shift through freeze-thaw cycles, opening entry points at the sill that a mouse needs only a quarter-inch to use. Fieldstone and block basements in the county's 19th-century farmhouses are the extreme case — beautiful, and full of gaps.",
        "Water and fields are the second. The Owasco outlet and lake moisture keep soil damp against foundations, feeding carpenter ants and termites; and a home bordered by fields hosts a standing outdoor rodent population that tests the house every fall. Treating the inside without sealing the outside is why the problem keeps returning.",
      ],
    },
    {
      heading: "Areas We Serve Around Auburn",
      paras: [
        "We cover Auburn and the surrounding Cayuga County communities — the city neighborhoods and the areas below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: "What Happens When You Call",
      paras: [
        "Tell us what you are seeing — droppings, sawdust piles, bites, scratching in the walls — and whether the property is a city home, a farmhouse, or a home with barns and outbuildings. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For ongoing problems — mice every fall, mosquitoes every summer near the lake, roaches in a multi-unit building — ask about a recurring plan. Most Auburn pest pressure is seasonal and predictable, and a plan timed to it costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: "How much does pest control cost in Auburn?", a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: "Are you licensed and insured in New York?", a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: "Why do mice get into my Auburn home every fall?", a: "The first frost is the trigger, and farm country raises the stakes: house mice and deer mice that spent the summer in the fields move to warmth, and older foundations offer plenty of gaps. Sealing entry points and a monitored program through the cold months is the durable fix." },
    { q: "Do you treat farmhouses and properties with barns?", a: "Yes — homes with outbuildings are common in Cayuga County, and barns and sheds are part of the rodent picture. Tell us what buildings are on the property when you call so the inspection covers the harbourage, not just the house." },
    { q: "Can you handle carpenter ants as well as termites?", a: "Yes. Carpenter ants are the bigger wood pest in many Auburn homes — they excavate damp wood rather than eat it. The fix starts with finding the nest and the moisture problem feeding it, then treating and correcting the conditions." },
  ],
  finalCtaHeading: "Get Pest Control in Auburn",

  pestPages: {
    "pest-control": {
      cardBlurb: "Cluster flies in farmhouse attics, lady beetles on autumn walls and carpenter ants in damp trim — recurring pest cover for Auburn and Cayuga County's town-and-country mix.",
      metaTitle: "Pest Control Auburn NY — Farmhouses, Homes & Rentals",
      metaDesc: "Pest service in Auburn and Cayuga County: cluster flies, carpenter ants, wasps, spiders and fall invaders on a recurring schedule for homes and farmhouses. Call to ask about pricing and availability.",
      h1: "Pest Control in Auburn, NY",
      breadcrumbName: "Pest Control",
      heroSub: "Auburn sits where city streets give way to Cayuga County farmland within a mile, and its pest list mixes both worlds — farmhouse cluster flies and field-edge invaders alongside the ants, wasps and spiders of older in-town homes. A recurring plan tuned to that mix keeps each season's arrivals outside.",
      sections: [
        {
          heading: "Cluster Flies: the Farmhouse Signature",
          paras: [
            "Out past the city line, the autumn pest is the cluster fly. These slow, bumbling flies spend summer in the fields, then seek winter quarters in the attics and wall voids of farmhouses and village homes — arriving by the thousand on warm September walls. They do not breed indoors or touch food; they simply emerge on sunny winter days, buzz at the windows, and die in the sills.",
            "Timing beats volume. A barrier treatment of the upper walls and rooflines in late summer, before the flights begin, stops most of the gathering; once they are inside the voids, the options narrow to patience and vacuuming. Farmhouses with a fly history should book that visit early — it is the most date-sensitive job we do.",
          ],
        },
        {
          heading: "The In-Town Regulars",
          paras: [
            "Within Auburn itself the calls run familiar: carpenter ants in the damp trim of older homes near the Owasco outlet, pavement ants along drives and patios, paper wasps under porch roofs, yellowjackets in shrub beds and old stumps by late summer. Spiders work the fieldstone cellars, and Asian lady beetles join the cluster flies on autumn's sunny walls, with the added charm of a bitter smell when disturbed.",
            "Homes near the outlet and the low ground toward Owasco Lake add earwigs and sowbugs after wet spells, and mosquitoes in the yard — covered on their own page. The general plan folds all of it into one exterior barrier with seasonal adjustments.",
          ],
        },
        {
          heading: "One Plan, Town and Country",
          paras: [
            "Visits run on a recurring cycle. The spring round refreshes the foundation barrier and handles early ant pressure; summer concentrates on wasps and crawling pests; late summer is reserved for the cluster fly and invader treatment on homes that need it, plus a sealing check of rooflines and frames; winter visits look after indoor pests and the cellar. You receive a short note after each visit — what was found, what was treated, what to watch.",
          ],
        },
      ],
      faqs: [
        { q: "Why do flies appear at my windows in the middle of winter?", a: "Those are cluster flies waking in the warm wall voids and working toward the light. They entered last autumn, not through your drains or rubbish — they are field flies using the house as a winter cave. The lasting answer is the late-summer exterior treatment that stops them gathering in the first place." },
        { q: "When exactly should the cluster fly treatment happen?", a: "Late summer into very early autumn, before the big gathering flights on warm September days. If your house has a history, call in August to get the visit on the calendar — once the flies are inside the voids, we can only reduce the nuisance, not prevent it." },
        { q: "Do you treat barns and outbuildings too?", a: "We can include outbuildings in the walk-around and treat nesting wasps and crawling pests around them. Stored-feed and livestock areas have their own considerations — mention your setup when you call and we will plan placements accordingly." },
        { q: "Are lady beetles harmful?", a: "The Asian lady beetles that swarm autumn walls do not damage the house, but they stain, smell when crushed, and occasionally pinch skin. Sealing and the autumn barrier reduce their numbers indoors; vacuuming handles the ones that make it in better than swatting does." },
      ],
      finalCtaHeading: "Start Pest Service in Auburn",
    },

    "termite-control": {
      cardBlurb: "Fieldstone cellars and 19th-century farmhouse sills are Cayuga County's termite weak points. Inspections, soil barriers and bait systems for Auburn-area homes.",
      metaTitle: "Termite Control Auburn NY — Fieldstone & Farmhouse Inspections",
      metaDesc: "Termite inspection and treatment in Auburn, NY: eastern subterranean termites at fieldstone foundations, farmhouse sills and additions — barriers and bait stations. Call to ask about pricing and availability.",
      h1: "Termite Control in Auburn, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Cayuga County's older farmhouses rest on fieldstone, and fieldstone is a termite's friend — cool, damp, full of soil-backed joints no eye can inspect from inside. Auburn termite work starts in those cellars, at the sill, with an honest account of what the foundation hides.",
      sections: [
        {
          heading: "Fieldstone Foundations and Hidden Soil Lines",
          paras: [
            "A fieldstone cellar wall is really two walls with rubble and soil between, and eastern subterranean termites — the only termite established in New York — travel inside it unseen, emerging into the sill timber above without ever showing a tube in the open. Add the farmhouse pattern of additions on shallower footings, summer kitchens and porches rebuilt over the decades, and the soil line of an older Cayuga County home is mostly hidden country.",
            "That is why inspections here lean on probing and sounding the sill and joist ends rather than eyeballing walls, and why a house can carry a modest colony for years with no sign in the living space. The damage stays structural and silent until a floor or a threshold gives it away.",
          ],
        },
        {
          heading: "Signs an Auburn Homeowner Can Spot",
          paras: [
            "Spring swarmers near a cellar window, or their shed wings along the sill of one. Earth-coloured tubes on the inside faces of foundation walls or on crawlspace piers. Timber that the screwdriver sinks into at the sill, blistered paint low on door frames, or a porch floor that has gone springy. Any one of these earns an inspection; none of them should be painted over and forgotten.",
            "Sales bring the question to a head — lenders in local transactions often require the wood-destroying-insect inspection, documented on the standard NPMA-33 form where VA or FHA loans are involved. Booking it early in a sale keeps options open for everyone.",
          ],
        },
        {
          heading: "Treatment Choices for Old Foundations",
          paras: [
            "Where treatment is warranted, a non-repellent liquid barrier in the soil around the foundation remains the workhorse, including careful treatment along fieldstone where the soil meets the wall. Where wells, cisterns, deep patios or the outlet-side water table complicate digging, in-ground bait stations around the perimeter give control with monitoring built in.",
            "For homes with no activity found, we recommend the standing option: an inspection each year. On a fieldstone foundation, that yearly hour in the cellar is the difference between catching a colony at the sill and meeting it in the floor joists.",
          ],
        },
      ],
      faqs: [
        { q: "Can termites really get through a stone foundation?", a: "They do not eat the stone — they travel through the soil and mortar joints inside and behind it, which is worse for detection, not better. That hidden travel is exactly why fieldstone homes benefit from probing inspections rather than visual once-overs." },
        { q: "Our farmhouse has stood since the 1800s. Wouldn't damage show by now?", a: "Colonies come and go over a house's life, and a house can stand a century before a colony finds its sill. Age raises the odds of hidden, damp soil lines rather than lowering them. The inspection verdict is about your foundation today, not its birthday." },
        { q: "Is treatment safe near our well?", a: "Well locations shape the plan. Where a well or cistern sits close to the foundation, bait stations often replace or supplement soil treatment near that side. Tell us where the well is when you book and the inspector will design around it." },
        { q: "What happens if the inspection finds old damage but no live termites?", a: "You get the finding in plain terms: where the damage is, that no activity was found, and what monitoring we advise. Old damage is a carpentry question; our part is verifying nothing is feeding now and keeping a watch so a new colony is caught early." },
      ],
      finalCtaHeading: "Inspect Your Auburn Home for Termites",
    },

    "bed-bug-treatment": {
      cardBlurb: "Bed bugs reach Auburn through travel, work stays and secondhand finds — then settle into older housing near the city centre. Measured inspection, treatment and confirmation.",
      metaTitle: "Bed Bug Treatment Auburn NY — Homes & Flats",
      metaDesc: "Bed bug treatment in Auburn and Cayuga County: thorough inspection, clear preparation steps, targeted treatment and a follow-up confirmation visit. Call to ask about pricing and availability.",
      h1: "Bed Bug Treatment in Auburn, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "Auburn is a working city — people travel for jobs, family visits run both directions, furniture changes hands — and bed bugs move along all of it. When they land, we respond methodically: find the full extent, prepare the rooms properly, treat the harbourages, then come back and confirm.",
      sections: [
        {
          heading: "How Bed Bugs Get an Auburn Address",
          paras: [
            "The routes are ordinary: a work trip with nights in hotels, a college visit, a relative's spare bed, a solid secondhand armchair that seemed too good to pass up. The bug needs one ride and one crevice near a sleeping person. Auburn's older housing near the centre — subdivided houses, small blocks of flats — then gives it neighbours to spread to through the wall voids and pipe chases the buildings share.",
            "Early on, the evidence is easy to miss or misread: a few itchy welts blamed on mosquitoes from the lake, specks on a mattress seam mistaken for lint. The households that fare best are the ones that get an inspection at the suspicion stage rather than after a summer of spreading.",
          ],
        },
        {
          heading: "Preparation Is Half the Treatment",
          paras: [
            "Before our treatment visit, you will get a list written for your rooms: bedding and clothing hot-washed and bagged, clutter lifted from around beds and sofas, access cleared to baseboards and bed frames. It is unglamorous work and it decides outcomes, because treatment cannot reach a bug sealed inside a pile of stored clothes, and an unprepared room simply relocates its bugs to the next one.",
            "On the day, treatment goes to the harbourages the inspection mapped — bed joinery, upholstery seams, baseboards, the backs of furniture — using the combination the infestation calls for, with encasements fitted where they will help. A confirmation visit follows after the hatch window, with monitors checked and any surviving activity treated again under the plan.",
          ],
        },
        {
          heading: "For Auburn Landlords and Property Managers",
          paras: [
            "A single infested flat treated in isolation, in a building where the bugs have already crossed a wall, is money spent twice. We encourage owners to let us inspect the units sharing walls, floors and ceilings with the reported one — quietly, and on a schedule tenants can plan around. New York's habitability rules put the duty of a pest-free rental on the landlord in most cases, and a documented, prompt response is both the legal and the economical course.",
          ],
        },
      ],
      faqs: [
        { q: "We stayed at a hotel last month. Could this be bed bugs already?", a: "It could — a hitchhiking bug can establish itself within weeks, though bites may be the only sign at first and not everyone reacts to them. Check the mattress seams and headboard for live bugs or dark spotting, and book an inspection if suspicion persists; early infestations are the smallest jobs." },
        { q: "Do I need to bag everything I own?", a: "No — the preparation list targets what matters: bedding, clothing and soft items near the sleeping areas, washed hot and sealed in bags until the rooms clear. Items far from the infestation usually stay put. Moving things room to room without bagging is the mistake to avoid." },
        { q: "My tenant reported bed bugs. What is my responsibility?", a: "In New York, landlords generally must keep rentals free of infestation, so arranging treatment promptly is both the duty and the saving — one unit now rather than a building later. Call us and we will coordinate access and inspections across the affected units." },
        { q: "How long until we can stop worrying?", a: "After the confirmation visit shows no live activity and the monitors stay clean through a hatch cycle, the job is considered complete. We will tell you exactly what we found at each stage rather than declaring victory early." },
      ],
      finalCtaHeading: "Arrange Bed Bug Treatment in Auburn",
    },

    "cockroach-control": {
      cardBlurb: "German roaches in Auburn kitchens and flats, big drain roaches near the outlet — species-led baiting and basement work for Cayuga County homes and food businesses.",
      metaTitle: "Cockroach Control Auburn NY — Kitchen & Drain Roaches",
      metaDesc: "Roach control in Auburn, NY: bait-led German roach cleanouts for kitchens and flats, and drain and basement treatment for American roaches near the outlet. Call to ask about pricing and availability.",
      h1: "Cockroach Control in Auburn, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "Tell us where you are seeing roaches in Auburn and you have half-diagnosed the job. Small ones scattering from the kettle base mean a breeding German colony in the kitchen; big ones in the cellar after rain mean drain roaches visiting from below. Each gets its own treatment, and mixing them up wastes everyone's money.",
      sections: [
        {
          heading: "The Kitchen Colony",
          paras: [
            "German cockroaches live their whole lives within a few feet of the kitchen sink. The females shelter their egg cases on their bodies until hatching, the young mature in weeks, and the colony hides in places a cloth never reaches: the voids of the stove, the warm underside of the dishwasher, the hollow of a cabinet hinge. Auburn's older flats, plumbed in shared stacks, let them colonise a column of kitchens at once.",
            "Their debris is a known asthma aggravator, which moves a heavy infestation up the priority list in any home with children. It also means the cleanout should be thorough rather than cosmetic — monitors left behind prove the count is falling, visit by visit, until it reaches nothing.",
          ],
        },
        {
          heading: "The Cellar Visitors",
          paras: [
            "American cockroaches — long, reddish and alarming — belong to Auburn's damp lower levels: floor drains, the soil-floored corners of old cellars, and the drains along the outlet's path through the city. They wander upstairs hunting food and moisture, more often after heavy rain stirs the drains. A homeowner can kill every visitor for a month and change nothing, because the population lives below the floor.",
            "The remedy lives down there too: drain and cellar treatment, attention to the traps and seals that keep drain life downstairs, and drying measures in the cellar itself. With the source handled, the upstairs sightings end on their own.",
          ],
        },
        {
          heading: "How a Cleanout Proceeds",
          paras: [
            "Identification comes first, from a specimen or a photograph if you have one. German roach work then runs on gel bait placed in the harbourages, growth regulators to halt breeding, and a vacuum extraction on the first visit; follow-ups read the monitors and re-bait where activity persists. In multi-unit buildings we press for adjoining units to join the round — in a shared stack, the untreated kitchen is the reservoir that refills yours.",
            "Food businesses and rental kitchens in the city can be folded into a regular service rhythm; ask about the options when you call.",
          ],
        },
      ],
      faqs: [
        { q: "I see one or two roaches a week. Is that a colony?", a: "For German roaches, seeing any in daylight usually means the harbourages are crowded — they are shy insects that forage at night. One or two a week earns an inspection; the technician will check behind the appliances and under the sink and give you a straight count of what is there." },
        { q: "Why did the roaches move to my bathroom?", a: "German roaches follow water and warmth along pipe runs, and a treated or disturbed kitchen can push them to the next harbourage — often the bathroom vanity or the linen cupboard. It is a sign the colony is bigger than one room, which the cleanout plan accounts for." },
        { q: "Are bait gels safe in a kitchen where food is prepared?", a: "The bait sits inside cracks, hinges and voids, in quantities measured in pinheads, precisely where roaches feed and hands and food never go. That placement is why baiting suits kitchens. Your technician will point out the placements and any simple precautions." },
        { q: "Big roaches keep coming up through the basement drain. What helps?", a: "Keeping the trap filled with water, fitting a drain cover, and treating the cellar harbourages are the core of it, alongside reducing cellar damp. Mention the drain when you book — it tells us to bring the basement plan, not the kitchen plan." },
      ],
      finalCtaHeading: "Book a Roach Cleanout in Auburn",
    },

    "mosquito-control": {
      cardBlurb: "The Owasco outlet, lake-shore damp and low Auburn yards breed mosquitoes all summer. Seasonal barrier treatments and larvicide for homes around Auburn and Owasco Lake.",
      metaTitle: "Mosquito Control Auburn NY — Outlet & Lake-Area Yards",
      metaDesc: "Mosquito control in Auburn, NY: seasonal barrier treatments for shaded resting areas plus larvicide for standing water near the Owasco outlet and lake. Call to ask about pricing and availability.",
      h1: "Mosquito Control in Auburn, NY",
      breadcrumbName: "Mosquito Control",
      heroSub: "Auburn's water is never far away — the Owasco River outlet threads the city, the lake waits at the south end, and low yards hold puddles for days after rain. Our seasonal programme treats the shade mosquitoes rest in and the still water they breed in, visit after visit, May to October.",
      sections: [
        {
          heading: "Water Through the Middle of Town",
          paras: [
            "The outlet gives Auburn something most small cities lack: a slow river running through residential ground, with banks, backwaters and drainage swales that hold breeding water all season. Properties anywhere near it — and near the lake shore to the south — start the summer with a higher mosquito baseline, and every clogged gutter and forgotten bucket on the lot adds a private hatchery on top.",
            "By day the adults rest out of the sun: in hedges, ivy, tall garden edges and the cool space beneath decks and porches. That resting cover, not the open lawn, is where a barrier treatment earns its keep.",
          ],
        },
        {
          heading: "The Seasonal Round, Explained",
          paras: [
            "A first visit maps the property — resting cover, breeding water, the corners that never dry. Barrier treatment then coats the foliage and shaded structures, and returns on a regular cycle through the season, because summer growth dilutes it, rain weathers it, and fresh mosquitoes arrive from the outlet banks and neighbouring lots. Water that cannot be drained receives larvicide, stopping the cycle at the swimming stage.",
            "Between visits we ask little: tip out what fills with rain, keep gutters running, refresh the birdbath. The first visit leaves you a list drawn from your own yard, not a leaflet.",
          ],
        },
        {
          heading: "Lake Homes and Shoreline Lots",
          paras: [
            "On Owasco Lake the breeze helps at noon and deserts you at dusk, exactly when the biting starts. Shoreline properties cannot treat the lake or the shore — that water is regulated and not ours to touch — but a defended band of treated vegetation between the water and the house, plus strict control of the lot's own standing water, changes evenings on the deck from endured to enjoyed. We will be candid about the ceiling on results where the shore breeds heavily.",
          ],
        },
      ],
      faqs: [
        { q: "Does living near the outlet make treatment pointless?", a: "Not pointless — it makes the barrier more important. Mosquitoes drifting in from the banks still need somewhere to rest before they bite, and treated resting cover turns them away. Expect a large reduction in your yard, honestly framed, rather than a promise of zero." },
        { q: "How long is the treatment season in Auburn?", a: "Roughly May through October, with the heaviest pressure in the humid weeks of July and August and after storms swell the outlet. Beginning in spring, before the population crests, is how the crest stays low." },
        { q: "What happens to my garden and the bees?", a: "Applications are aimed at resting foliage and shaded structures, kept off blooms, using EPA-registered products at label rates. Treated areas are usable again once dry — the technician confirms the interval on the day. Point out vegetable beds and any hives at booking." },
        { q: "Can the low corner of my yard be treated once and for all?", a: "If it holds water most of the season, larvicide on the visit cycle keeps it from producing mosquitoes; draining or regrading it is the permanent fix and worth discussing with a landscaper. Either way, tell us about it on the first walk-through so it goes on the map." },
      ],
      finalCtaHeading: "Take Your Auburn Yard Back This Season",
    },

    "rodent-control": {
      cardBlurb: "Field mice and deer mice pour out of Cayuga County farmland into Auburn homes each autumn. A standing programme of baiting, monitoring and sealing for town and country properties.",
      metaTitle: "Rodent Control Auburn NY — Field Mice, House Mice & Rats",
      metaDesc: "Rodent control in Auburn and Cayuga County: a recurring programme of bait stations, monitoring and entry sealing for field mice, deer mice and rats. Call to ask about pricing and availability.",
      h1: "Rodent Control in Auburn, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "Auburn is ringed by fields, and every autumn the fields send their mice to town. Field mice and deer mice test every farmhouse and in-town foundation for a way in, while rats work the older streets and the outlet corridor. Our answer is a standing programme — baited, monitored and sealed — not a weekend of traps.",
      sections: [
        {
          heading: "The Autumn Immigration",
          paras: [
            "Harvest and first frost arrive together in Cayuga County, and both push rodents toward buildings. Deer mice and white-footed mice that summered in hedgerows and field edges need winter quarters; a farmhouse with a fieldstone cellar, a woodpile by the door and a bulkhead that no longer sits true is the finest hotel on the road. In-town Auburn homes get the house mouse version of the same migration, out of gardens and garages into wall voids and kitchen runs.",
            "The signs are modest at first: a scatter of droppings in the cellar, seed husks in a drawer, scratching above a ceiling at midnight. By deep winter an unsealed house can hold several breeding families, and the attic insulation shows it.",
          ],
        },
        {
          heading: "Rats Along the Outlet and the Older Streets",
          paras: [
            "Norway rats keep lower, damper ground — burrows under sheds and garage aprons, runs along the outlet banks and behind the older commercial streets, anywhere spilled food and cover coincide. They are creatures of fixed habit, travelling the same paths nightly, and they punish sloppy control by learning it. Burrow systems left through a season can undermine a slab edge or a walkway.",
            "Rat work therefore pairs the stations with housekeeping that removes the subsidy: secured rubbish, managed compost, pet and bird food kept in sealed tins, and the woodpile moved off the foundation line.",
          ],
        },
        {
          heading: "What the Standing Programme Includes",
          paras: [
            "An opening survey charts the property — cellar, attic, garage, outbuildings and the exterior line — for entries, runs and burrows. Locked, tamper-resistant bait stations are set where rodents travel and mapped for the record. Each return visit refreshes the stations, reads the take to measure pressure, and reports the trend to you. Sealing proceeds alongside: copper mesh and sealant at pipe and cable entries, sweeps on settled doors, screens on vents, and mortar repairs where fieldstone joints have opened. Over a season, the combination is what turns a yearly invasion into an occasional visitor turned away at the wall.",
          ],
        },
      ],
      faqs: [
        { q: "How do field mice keep getting into a stone cellar?", a: "Through the joints. Fieldstone and its old lime mortar develop gaps a mouse's skull can pass — roughly a quarter inch — especially at the soil line and around pipes. The survey finds them by light and by hand, and the sealing work closes them with mesh, sealant and fresh mortar as each spot requires." },
        { q: "We have a barn and a house. Do both need cover?", a: "Ideally, yes — rodents treat the property as one territory and commute between barn shelter and house warmth. Stations and monitoring across both buildings, with feed stored sealed in the barn, give the programme a chance to lower the whole property's population." },
        { q: "Is baiting safe around our cats and the dog?", a: "Bait is dispensed only inside locked, tamper-resistant stations, placed along runs and in spaces pets do not access, and every station is mapped and serviced on schedule. Tell us about your animals at booking and the technician will review placements with you at the first visit." },
        { q: "When should the programme start for winter?", a: "Early autumn is ideal — stations in place and gaps sealed before the harvest-and-frost migration peaks. Starting mid-winter still works; it simply begins with a larger resident population to clear before the sealing shows its full effect." },
      ],
      finalCtaHeading: "Put Your Auburn Property on Rodent Cover",
    },
  },
};
