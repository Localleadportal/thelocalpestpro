'use strict';

// ── Syracuse, NY — city hub ──────────────────────────────────────────────────
// Fully localized, UNIQUE content. Targets local intent ("pest control
// Syracuse NY", "Syracuse exterminator"). Served by views/city.ejs at
// /new-york/syracuse/. Syracuse is the seat of ONONDAGA County.
// Facts used: routinely the snowiest big city in America (about 120 inches
// a year); Onondaga Lake; older housing stock; student rentals near the
// university area (university not named); suburbs and neighborhoods Clay,
// Cicero, DeWitt, Manlius, Camillus, Baldwinsville, North Syracuse, Solvay,
// Skaneateles, Eastwood; ZIPs 13202/13201/13204.
// No streets, subdivisions, or invented specifics beyond these.

module.exports = {
  name: 'Syracuse',
  slug: 'syracuse',
  county: 'Onondaga County',
  region: 'NY',
  zips: ['13202', '13201', '13204'],
  neighborhoods: [
    'Clay', 'Cicero', 'DeWitt', 'Manlius', 'Camillus', 'Baldwinsville',
    'North Syracuse', 'Solvay', 'Skaneateles', 'Eastwood',
  ],

  ogImage: '/images/og-default.jpg',

  metaTitle: 'Pest Control Syracuse NY — Exterminator & Rodent Control',
  metaDesc: "Pest control in Syracuse, NY & Onondaga County — mice at first frost, bed bugs in rentals, roaches, carpenter ants and mosquitoes. Licensed & insured. Call to ask about pricing and availability.",
  h1: 'Pest Control in Syracuse, NY',
  heroSub: "Syracuse is routinely the snowiest big city in America, and its older homes and student rentals feel it — mice moving in at the first frost, snow-load moisture feeding carpenter ants, bed bugs turning over with every lease. Get a licensed, insured local crew that knows Onondaga County homes.",

  overviewHeading: 'Pest Control Built for Syracuse & Onondaga County',
  overview: [
    "Syracuse's pest calendar is written by its snow. Around 120 inches a year is routine here — the heaviest snowfall of any big city in the country — and that snow sits against foundations for months, melts into basements in the spring, and keeps soil and sill wood damp long into the year. Older housing across the city, from Eastwood to Solvay, gives carpenter ants, mice, and roaches the damp wood and open wall voids they need.",
    "The rental cycle is the other driver. Student rentals near the university area and the city's older multi-unit buildings turn over tenants constantly, and bed bugs and German roaches ride that turnover from unit to unit. Out in Clay, Cicero, DeWitt, and Manlius, the pattern shifts to suburban pests — attic mice, wasps, and mosquitoes in yards that stay wet well into summer.",
    "A recurring plan tuned to those two cycles — the snow year and the lease year — is what keeps a Syracuse home or rental ahead of its pests instead of reacting to them.",
  ],

  sections: [
    {
      heading: 'Why Syracuse Homes Get Pest Pressure',
      paras: [
        "Snow load is the first reason. Months of snow piled against a foundation mean months of meltwater at the soil line, and the freeze-thaw cycling that comes with it cracks mortar and opens gaps at the sill year after year. House mice and deer mice find those gaps at the first frost; carpenter ants find the damp wood behind them in the spring.",
        "Housing age and turnover are the second. Much of Syracuse's stock is older, with the balloon-frame voids and stone or block foundations that pests travel unseen, and a large rental population means furniture, mattresses, and tenants are always moving — the exact traffic bed bugs and German roaches depend on.",
      ],
    },
    {
      heading: 'Neighborhoods & Suburbs We Serve in Syracuse',
      paras: [
        "We cover Syracuse and the Onondaga County suburbs across the metro — the city neighborhoods and the towns below, and everywhere in between:",
      ],
      areas: true,
    },
    {
      heading: 'What Happens When You Call',
      paras: [
        "Tell us what you are seeing — droppings in the pantry, bites in a rental unit, big black ants in a damp window frame, scratching in the attic after the first cold night — and where. The dispatcher matches the visit to the problem: an inspection first for hidden pests like bed bugs, carpenter ants, and termites, or a treatment visit for an active, identified problem. Ask about pricing, availability, and what preparation is needed when you call.",
        "For ongoing problems — mice every fall, bed bugs in a rental building, mosquitoes every summer — ask about a recurring plan. Most Syracuse pest pressure is seasonal and predictable, and a plan timed to it costs less than repeated emergency calls.",
      ],
    },
  ],

  faqs: [
    { q: 'How much does pest control cost in Syracuse?', a: "It depends on the pest, the size of the home, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — we will give you pricing for your situation before any work starts, and there is no obligation." },
    { q: 'Are you licensed and insured in New York?', a: "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators." },
    { q: 'Why do mice show up in my Syracuse home as soon as it gets cold?', a: "The first frost is the trigger. House mice and deer mice that spent the summer outside move to warmth, and snow-season foundations — cracked mortar, shifted sills, gaps around pipes — offer plenty of ways in. Sealing entry points and a monitored program through the cold months is the durable fix." },
    { q: 'Do you treat bed bugs in Syracuse student rentals?', a: "Yes — bed bugs are one of the most common calls in the rental stock near the university area and in older multi-unit buildings across the city. Treatment usually combines preparation, targeted treatment of the infested rooms, and a follow-up verification visit. Ask about what preparation is needed when you call." },
    { q: 'Can you handle carpenter ants as well as termites?', a: "Yes. Carpenter ants are the bigger wood pest in many Syracuse homes — they excavate damp wood rather than eat it, and snow-load moisture keeps that wood damp. The fix starts with finding the nest and the moisture problem feeding it, then treating and correcting the conditions." },
  ],
  finalCtaHeading: 'Get Pest Control in Syracuse',

  pestPages: {
    'pest-control': {
      cardBlurb: "In the snowiest big city in America, pests work around the melt: ants in waterlogged trim, beetles massing on autumn walls, pantry pests in rental kitchens. Syracuse general service, season by season.",
      metaTitle: "General Pest Service in Syracuse, NY | Onondaga County Homes and Rentals",
      metaDesc: "Recurring household pest care across Syracuse — carpenter ants, overwintering beetles, spiders, wasps and pantry pests, adjusted for the snow-belt year. Licensed and insured; call for pricing details.",
      h1: "Household Pest Service in Syracuse, NY",
      breadcrumbName: "Pest Control",
      heroSub: "Syracuse weather writes the pest schedule: deep snow, a long muddy thaw, humid summers off Onondaga Lake. Our general service follows that rhythm, treating the trim, voids and foundations where this city's everyday pests shelter.",
      sections: [
        {
          heading: "The Thaw Finds Every Weak Point",
          paras: [
            "Roughly 120 inches of snow a year does more than bury cars. Piled against siding, it melts slowly into window trim, door thresholds and the top of the foundation, keeping wood damp weeks after streets have dried. Carpenter ants prospect exactly that softened timber each spring, and in Syracuse they are the single most destructive everyday pest we are called about — ahead of everything except mice.",
            "Watch for them on the south side of the house first, where sun warms the nest earliest, and check any spot where a roof valley dumps water or a deck ledger traps moisture against the wall. Fixing the water path is part of the treatment conversation, not an afterthought.",
          ],
        },
        {
          heading: "Autumn Invaders in the Suburbs",
          paras: [
            "Out in Clay, Cicero and DeWitt, the signature fall nuisance is different: multicoloured Asian lady beetles and boxelder bugs clustering by the hundred on sunlit siding, then slipping through window frames to spend winter in the attic. Brown marmorated stink bugs have joined them in recent years, turning up in curtains and light fittings all winter long.",
            "These insects do not breed indoors or damage the structure — they are lodgers, not residents. The sensible response is a well-timed exterior treatment in early autumn plus attention to the window and soffit gaps they exploit, rather than repeated indoor spraying.",
          ],
        },
        {
          heading: "Rentals, Pantry Pests and the Quiet Indoor Cast",
          paras: [
            "Syracuse's large rental population keeps a third group busy year-round: Indian meal moths in stored grains, drain flies in slow bathroom plumbing, silverfish in humid lower levels, and pavement ants marching into kitchens after spring rain. Individually minor, together they are most of what tenants actually complain about, and most respond to a combination of targeted treatment and simple storage and moisture changes we will spell out on the visit.",
          ],
        },
      ],
      faqs: [
        { q: "Hundreds of lady beetles cover my siding every October. Can that be prevented?", a: "Largely, yes. A treatment applied to the sun-facing walls before the swarming flights, combined with sealing around window frames and attic vents, sharply reduces how many get inside. Once they are in the walls for winter, waiting for spring emergence is usually the practical course." },
        { q: "What is the black dust under my window sill in spring?", a: "If it looks like coarse pepper or tiny wood shavings and big black ants are nearby, suspect carpenter ants excavating a gallery. Collect a little in an envelope and note where it appears — that helps the technician locate the gallery quickly." },
        { q: "Do you service rental properties and small apartment buildings?", a: "Yes, across Syracuse and the surrounding towns. Owners often put rentals on the same recurring schedule as a family home, with visit notes shared after each service so problems are documented between tenancies." },
        { q: "Are stink bugs damaging my house?", a: "No — they neither bite nor breed indoors nor harm wood. They are a nuisance of numbers and smell when disturbed. Vacuum them rather than crushing them, and ask about the autumn exterior treatment if your home is a regular gathering spot." },
      ],
      finalCtaHeading: "Arrange Seasonal Pest Service in Syracuse",
    },

    'termite-control': {
      cardBlurb: "Moderate but real: eastern subterranean termites in Syracuse's older south-side foundations and anywhere snowmelt keeps soil wet against wood. Inspections and protection options explained plainly.",
      metaTitle: "Termite Inspection and Control in Syracuse, NY | Onondaga County",
      metaDesc: "Termite risk in Syracuse concentrates in older, damp foundations. We inspect the soil line and sill, then outline liquid or bait protection with honest expectations. Call for appointment and pricing information.",
      h1: "Termite Services in Syracuse, NY",
      breadcrumbName: "Termite Control",
      heroSub: "Nobody in Onondaga County should panic about termites — and nobody with an older home on a wet lot should ignore them either. Pressure here is moderate, damage is slow, and a methodical look at the foundation tells you which side of that line your house sits on.",
      sections: [
        {
          heading: "Where Syracuse Termites Actually Turn Up",
          paras: [
            "Our local findings cluster in predictable places: pre-war houses on the city's south side with original block foundations, homes where a porch or mudroom was framed tight against grade, and any property where snow is habitually piled or roof water discharged right at the wall. Eastern subterranean colonies need steady moisture, and Syracuse's long wet spring hands it to them.",
            "They are far less common in newer suburban construction in Manlius or Baldwinsville with dry, well-drained foundations — though a woodpile against the house or landscape timbers in constant soil contact can still give a colony its starting point.",
          ],
        },
        {
          heading: "What the Inspector Is Really Looking For",
          paras: [
            "Forget the dramatic image of a house being eaten. A Syracuse inspection is a slow lap of the basement with a probe and a light: tapping sill plates for hollow spots, checking for mud tubing behind stored items, noting efflorescence and damp that mark where soil moisture rides up the wall, and examining the spots where plumbing penetrates the foundation.",
            "Outside, the same lap continues — mulch depth against the siding, grade sloping toward or away from the house, firewood storage, and the condition of any deck posts. Half of termite prevention is correcting what that lap finds, and you will get the list whether or not treatment is recommended.",
          ],
        },
        {
          heading: "Choosing Protection Without the Sales Pitch",
          paras: [
            "If activity or high-risk conditions justify treatment, the honest comparison is this: a liquid soil treatment protects the perimeter immediately and suits most Syracuse foundations, while a baiting system trades instant coverage for continuous monitoring and colony elimination over time, and can be the better fit around wells, gardens or tricky additions. Some homes reasonably choose monitoring alone after a clean inspection. We will lay out which applies to your foundation and let the house — not a quota — decide.",
          ],
        },
      ],
      faqs: [
        { q: "Is termite coverage worth it in a city this snowy?", a: "Cold winters slow termites but do not eliminate them; colonies survive deep below the frost line and feed whenever soil against the foundation stays moist. Whether treatment is warranted depends on your foundation, drainage and any history of activity — exactly what the inspection establishes." },
        { q: "A swarm appeared in my basement in April. Does that mean they are in the walls?", a: "A swarm indoors usually means a colony is feeding in or immediately under the structure. Outdoors near a stump or fence is less alarming. Either way, catching a few swarmers for identification and booking an inspection promptly is the right response." },
        { q: "Can I get the inspection paperwork for a mortgage?", a: "Yes. Wood-destroying-insect inspections for VA and FHA loans are recorded on the NPMA-33 form, and we carry out those inspections for buyers and sellers across Onondaga County. Share your closing timeline when you ring." },
        { q: "My neighbour treated for termites. Should I?", a: "Not automatically — colonies are localised and one treatment next door does not prove activity at your foundation. It does raise the value of an inspection, since the same soil and moisture conditions may apply on your side of the fence." },
      ],
      finalCtaHeading: "Have Your Syracuse Foundation Checked for Termites",
    },

    'bed-bug-treatment': {
      cardBlurb: "Syracuse bed bugs move with the academic calendar — flats emptied in May, new tenants in August, bugs in the luggage both ways. Inspection, preparation and verification for rentals and family homes.",
      metaTitle: "Bed Bug Help in Syracuse, NY | Student Rentals, Apartments and Homes",
      metaDesc: "Bed bug treatment in Syracuse geared to rental turnover: careful inspection, clear prep steps, treatment of affected rooms and a verification visit. Licensed and insured — call to discuss your situation.",
      h1: "Bed Bug Treatment in Syracuse, NY",
      breadcrumbName: "Bed Bug Treatment",
      heroSub: "Every May and August, thousands of Syracuse tenants pack up and move — and bed bugs move with them. Add older multi-unit buildings where bugs pass between flats, and you have this city's defining bed bug pattern. We break it with inspection, disciplined preparation and a check that they are truly gone.",
      sections: [
        {
          heading: "The Academic Calendar Drives the Problem",
          paras: [
            "Student rentals empty and refill on a fixed rhythm, and each changeover is an opportunity: a mattress carried down the stairs, a sofa swapped between housemates, suitcases returning from travel or a semester elsewhere. Bugs hidden in a bed frame can wait out an empty summer flat and greet the September tenant at full strength.",
            "Landlords who treat bed bugs as a turnover item — inspecting between tenancies, reacting fast to the first report — spend a fraction of what a building-wide infestation costs. If you manage rentals in Syracuse, ask us about building that inspection into your changeover routine.",
          ],
        },
        {
          heading: "Finding Them Before Treating Them",
          paras: [
            "Bites are a clue, never a diagnosis; plenty of Syracuse callers turn out to have carpet beetles, fleas from a pet, or a skin reaction to something else entirely. Our inspection works the seams of mattresses, the joints of bed frames, the folds of upholstered chairs and the skirting behind the bed, looking for live insects, cast skins and the pepper-like spotting they leave.",
            "Knowing exactly which rooms are involved keeps treatment focused and preparation manageable. A confirmed map also matters in multi-unit buildings, where the flat above or beside the complaint is statistically the next place to look.",
          ],
        },
        {
          heading: "Your Part: Preparation That Actually Helps",
          paras: [
            "Strip the beds and hot-wash and hot-dry bedding and clothing, bagging clean items until after treatment. Reduce floor clutter so every harbourage can be reached, move furniture a little off the walls, and resist the urge to sleep elsewhere in the home — that simply offers the bugs a second feeding station. Pets should be out during treatment; fish tanks need covering and their pumps paused, and we will confirm those details before the appointment.",
          ],
        },
      ],
      faqs: [
        { q: "I am a student moving out. What should I check before I take my bed home?", a: "Inspect the mattress seams and frame joints under a bright light before packing, hot-wash bedding, and keep luggage off the bed and floor of any temporary lodging. If you find signs, tell your landlord before you move — transporting an infested frame spreads the problem to your next home." },
        { q: "Can a single visit clear bed bugs?", a: "Occasionally, for a tiny, contained find — but eggs hatch after most treatments, so a follow-up verification is standard practice and part of how we work. Anyone promising a one-visit outcome for a spread-out infestation is skipping the biology." },
        { q: "Should adjoining flats be treated too?", a: "They should at least be inspected. In Syracuse's older conversions, bugs travel along pipe runs between flats, and treating one while its neighbour harbours more is the commonest reason problems seem to return." },
        { q: "Is there anything I should stop doing?", a: "Stop applying over-the-counter sprays and foggers — they scatter bugs into wall voids and make professional treatment slower. Also hold off on discarding furniture until we have seen it; much of it can be treated and encased instead." },
      ],
      finalCtaHeading: "Sort Out Bed Bugs Before the Next Tenancy Starts",
    },

    'cockroach-control': {
      cardBlurb: "Syracuse's roach problem lives in its multi-unit housing: German cockroaches breeding in warm kitchen voids and moving flat to flat. Bait-led cleanouts, monitored until activity stops.",
      metaTitle: "Cockroach Treatment in Syracuse, NY | German Roach Specialists",
      metaDesc: "German cockroach cleanouts for Syracuse apartments, rentals and homes — gel bait, growth regulators and monitoring, plus help with big basement roaches. Call for details on scope and cost.",
      h1: "Cockroach Control in Syracuse, NY",
      breadcrumbName: "Cockroach Control",
      heroSub: "In Syracuse the cockroach call almost always traces back to shared walls. German roaches breed inside the warm machinery of a kitchen, then fan out through plumbing chases to the flats around them. Beating them takes bait, patience and access to more than one unit — not a can of spray.",
      sections: [
        {
          heading: "Built for the Multi-Unit Building",
          paras: [
            "A German cockroach spends its life within a few feet of water and food, hidden in the hinge pocket of a cupboard, the insulation of an oven or the void behind a sink. In a single-family home that limits the battlefield. In Syracuse's older apartment stock — converted houses on the Near Westside, blocks of flats in Eastwood, student rentals with a new kitchen population each year — the battlefield is the whole stack of units sharing those pipes.",
            "That is why our first question is about the building, not just your kitchen: how many units, any roaches reported elsewhere, and whether the owner will open adjoining doors. Coordinated access is worth more than any product we carry.",
          ],
        },
        {
          heading: "How a Bait-Led Cleanout Unfolds",
          paras: [
            "The programme runs in stages rather than a single dramatic visit:",
          ],
          bullets: [
            "Sticky monitors placed first, so treatment targets the rooms and appliances where counts are genuinely high",
            "Gel bait dotted through hinges, drawer runners, pipe collars and appliance voids — the feeding sites roaches already use",
            "A growth regulator to interrupt breeding while the bait works through the population",
            "Void dusting in wall spaces where monitors show travel between units",
            "Return visits to read the monitors, refresh bait and declare the cleanout finished only when counts reach zero",
          ],
        },
        {
          heading: "The Occasional Giant in the Cellar",
          paras: [
            "Not every Syracuse roach is German. The large, glossy American cockroach turns up in damp cellars, boiler rooms and around floor drains in older buildings, wandering upstairs by accident. It does not set up colonies in kitchens, and it responds to drain care, basement treatment and sealing rather than a bait programme — the inspection sorts out which visitor you actually have.",
          ],
        },
      ],
      faqs: [
        { q: "Why did the roaches get worse after I used a fogger?", a: "Foggers flush roaches out of harbourages without killing most of them, pushing the population into wall voids and neighbouring rooms. Bait placement then has to overcome that dispersal. It is recoverable — just tell us what was used and when." },
        { q: "How many visits does a typical flat need?", a: "A modest infestation often settles over two to three visits spaced a few weeks apart, with monitors checked each time. Heavy populations in multi-unit buildings run longer, because each hatching egg case has to be caught by the bait and the growth regulator." },
        { q: "Do I need to empty every cupboard?", a: "The under-sink cupboard and the cabinets nearest the stove and refrigerator matter most; we will confirm the exact list when booking. Food should be sealed, and dishes in treated cupboards washed before use as a sensible precaution." },
        { q: "I manage a building with roaches in several units. Where do we start?", a: "With a survey: monitors in the complaining units and their neighbours, then a treatment sequence that follows the map instead of chasing complaints. Call and we will talk through access, tenant notice and scheduling for your building." },
      ],
      finalCtaHeading: "Clear Cockroaches From Your Syracuse Kitchen — Properly",
    },

    'mosquito-control': {
      cardBlurb: "Onondaga Lake breezes, wet ground east of the city and yards that drain slowly after every storm — Syracuse mosquito service combining barrier treatment with larvicide where water sits.",
      metaTitle: "Mosquito Treatments in Syracuse, NY | Seasonal Yard Programmes",
      metaDesc: "Reduce mosquitoes in Syracuse yards with resting-site treatments, larvicide for standing water and practical drainage advice for wet Onondaga County lots. Call about seasonal pricing and timing.",
      h1: "Mosquito Control in Syracuse, NY",
      breadcrumbName: "Mosquito Control",
      heroSub: "Syracuse summers are short and nobody wants to donate them to mosquitoes. Between Onondaga Lake, the creeks that feed it and low ground that holds storm water for days, local yards can breed biters by the thousand — a seasonal programme cuts that down at both the larval and adult stage.",
      sections: [
        {
          heading: "Wet Ground Is the Local Headache",
          paras: [
            "Drive east of the city toward Cicero and the lake plain and you will see the problem: flat lots, slow ditches and soil that stays saturated long after rain. Floodwater mosquitoes lay eggs in exactly that damp ground, hatching in waves after every wet spell — which is why some Syracuse yards seem fine for a fortnight, then become unusable in a single evening.",
            "Yards in town have their own version: the shaded, poorly drained corner behind the garage, the clogged gutter over the porch, the sump discharge that keeps a permanent puddle alive. The treatment plan starts by finding which of these your property owns.",
          ],
        },
        {
          heading: "Two Treatments, Two Life Stages",
          paras: [
            "Adults are handled with a barrier application to the vegetation they rest in — lilac and hedge interiors, the underside of deck structures, tree canopies at head height and the shaded faces of outbuildings. Larvae are handled where they swim: a biological larvicide in ornamental ponds, drainage swales and any container or basin that cannot simply be emptied.",
            "Working both stages matters here because Syracuse breeding habitat is so continuous. Kill only adults and the next hatch refills the yard within days; treat only water and the adults resting in your shrubs tonight still bite tonight.",
          ],
        },
        {
          heading: "Getting the Most From Each Visit",
          paras: [
            "Between our calls, the highest-value habit is a weekly tip-and-drain round: saucers, buckets, tarps, children's toys. Keep grass a little shorter near seating areas, since mosquitoes rest in long grass by day, and consider a simple fan for the deck — moving air defeats their flight and their ability to track you. None of this replaces treatment on a wet lot, but it stretches every visit further.",
          ],
        },
      ],
      faqs: [
        { q: "Our lot floods every spring. Can mosquito service still help?", a: "Yes, though expectations should match the water. Larvicide in the areas that hold water, plus barrier work on resting vegetation, can make a wet Cicero or Clay lot usable — it will not make it identical to a dry hillside. The first visit includes an honest read of your drainage." },
        { q: "How frequently do you come during the season?", a: "Visits repeat on a regular cycle from late spring through early autumn, because residual products weather and new adults drift in from surrounding habitat. The exact interval for your yard is set out when the programme is quoted." },
        { q: "What about the creek at the bottom of my garden?", a: "Flowing water breeds few mosquitoes, and public waterways are regulated — we do not treat them. Still pools, backwaters and drainage on your own land are another matter and can usually be larvicided." },
        { q: "Is the treatment all right around my dog and the children's play area?", a: "Products are registered for residential use and applied to vegetation rather than play surfaces. Keep everyone, pets included, off treated areas until they have dried, and mention any beehives, ponds with fish or vegetable beds when you book." },
      ],
      finalCtaHeading: "Reclaim Your Syracuse Evenings This Summer",
    },

    'rodent-control': {
      cardBlurb: "After a Syracuse winter, the mice are already residents. First-frost invasions handled with a monitored baiting and sealing programme across Onondaga County homes and rentals.",
      metaTitle: "Mouse and Rat Control in Syracuse, NY | Monitored Rodent Programmes",
      metaDesc: "Syracuse rodents are managed on a programme: secured bait stations, repeat monitoring and thorough exclusion sealing against first-frost mouse invasions. Licensed and insured — call for a property assessment.",
      h1: "Rodent Control in Syracuse, NY",
      breadcrumbName: "Rodent Control",
      heroSub: "Syracuse mice do not visit — they immigrate. The first frost after a lake-effect autumn sends them through every crack the snow season has opened, and by January a pair can be a colony in your walls. Our programme baits, monitors and seals so each winter starts from zero, not from last year's leftovers.",
      sections: [
        {
          heading: "Why First Frost Is Invasion Night",
          paras: [
            "House mice and deer mice live outdoors all summer in the stone walls, woodpiles and overgrown edges of Onondaga County. When nights turn cold they test buildings methodically, following warm air leaking from basements. Syracuse's housing gives them generous options: mortar softened by a century of freeze and thaw, gaps where later plumbing was threaded through old walls, garage doors that no longer meet their sills.",
            "Snow then hides the evidence. Runways under the drifts along your foundation stay invisible until the melt, so the first sign most households get is droppings in the pantry or the two-in-the-morning scratching recital inside a bedroom wall.",
          ],
        },
        {
          heading: "What the Programme Looks Like in Practice",
          paras: [
            "We begin with a survey of the whole envelope — roof line to footing — because mice enter high as readily as low, riding tree limbs to vents and eaves. Stations are then placed along the routes the survey finds: behind the stove, along basement joists, in the attic over the kitchen. Each station is numbered and its consumption recorded, turning guesswork into a trend line we review with you at every check.",
            "Sealing follows the data. Openings the mice demonstrably use get copper mesh, backer and sealant or mortar as the surface demands; purely cosmetic gaps wait. That order of work — intercept, measure, then seal — is what separates a programme from a pile of traps in a cupboard.",
          ],
        },
        {
          heading: "Rats in the City, Mice in the Towns",
          paras: [
            "Within Syracuse itself, Norway rats appear around older commercial blocks, alleys and homes near neglected outbuildings, and they need a heavier station setup and a hard look at food sources like bins and bird feeding. In the surrounding towns the workload is mice, with deer mice common where lots meet fields or woods in places like Manlius and Camillus. The survey identifies which animal we are managing before a single station is set.",
          ],
        },
      ],
      faqs: [
        { q: "We sealed last year and still got mice. What went wrong?", a: "Usually one missed route — a single unsealed pipe entry or a garage door corner is enough, and mice will find it within nights. Monitoring data shows where activity concentrates, which points back to the entry that was missed. Bring us the history; it narrows the search." },
        { q: "How quickly will the scratching stop?", a: "Activity typically falls noticeably within the first couple of weeks as resident mice encounter the stations. Complete quiet can take longer in a heavily populated house, and the scheduled checks exist precisely to confirm the trend rather than assume it." },
        { q: "Can you handle rodents in a rental property I own?", a: "Yes. Rentals benefit especially from the documented side of the programme — station maps and visit records show tenants and inspectors that the problem is being managed, and sealing work protects the building between tenancies." },
        { q: "Do you deal with the smell of a mouse that died in a wall?", a: "We can advise on locating and, where accessible, removing it, and on treatments that reduce odour while it dissipates. The programme's station placement is designed to minimise this risk by intercepting mice in accessible areas." },
      ],
      finalCtaHeading: "Get Ahead of the First Frost in Syracuse",
    },
  },
};
