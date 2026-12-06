// County landing pages — the expansion pattern for the pest directory.
// Assignment is county-based in Local Lead Portal, so a county page is the
// natural landing page between a state hub and its city hubs. County pages
// are built up front and stay live whether or not a contractor is assigned:
// unassigned counties show the shared (844) directory line, assigned counties
// show the assigned contractor's name and number on the same URL.
// Only counties with a real contractor presence are added, one at a time.
// Approved facts used in the Forsyth entry (no streets, subdivisions, schools,
// or ordinances are named): Cumming is the Forsyth County seat; Forsyth is one
// of Georgia's fastest-growing counties with heavy new construction; the GA 400
// corridor runs through it; Lake Lanier borders Forsyth to the east/north;
// communities Coal Mountain, Chestatee, Silver City, Big Creek; humid
// subtropical climate; eastern subterranean termites are the dominant Georgia
// species (Formosan termites are rare statewide and not established in metro
// Atlanta); red imported fire ants occur statewide; metro Atlanta is a top-five
// US mosquito metro (Orkin 2025); structural pest control in Georgia is
// regulated by the GA Dept. of Agriculture Structural Pest Control Commission.
const GEORGIA_COUNTIES = {
  "forsyth": {
    "name": "Forsyth County",
    "slug": "forsyth",
    "seat": "Cumming",
    "seatSlug": "cumming",
    "communities": [
      "Cumming",
      "Coal Mountain",
      "Chestatee",
      "Silver City",
      "Big Creek"
    ],
    "photo": "/images/forsyth-county.webp",
    "metaTitle": "Pest Control in Forsyth County, GA | The Local Pest Pro",
    "metaDesc": "Pest control in Forsyth County, GA \u2014 termites, mosquitoes, fire ants, rodents and more across Cumming and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Forsyth County, GA",
    "heroSub": "County-wide pest control for Forsyth County \u2014 from Cumming out along GA 400 and around Lake Lanier. One call connects you with the contractor serving this county.",
    "overview": [
      "Forsyth County is one of Georgia's fastest-growing counties, and that growth sets its pest pattern. New subdivisions, new sod, and new homes going up along the GA 400 corridor bring fire ants in the turf, mosquitoes where new drainage holds water, and nuisance ants finding construction gaps into new kitchens \u2014 while older homes near Cumming and along the lake face the termites, roaches, and rodents that come with any established Georgia county.",
      "Lake Lanier borders Forsyth to the east and north, and the creeks and low ground feeding it keep mosquito pressure high through the warm season. Humid subtropical summers, wooded lots, and the county's mix of new and older housing mean the same county can need termite work, mosquito work, and fire ant work on the same street.",
      "This page covers the whole county, not just Cumming. Whether you are in Coal Mountain, Chestatee, Silver City, or Big Creek, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Termites: New Builds and Older Homes Alike",
        "paras": [
          "Eastern subterranean termites are the dominant termite species in Georgia, and they do not distinguish between a new build and an older home \u2014 they follow moisture and wood-to-soil contact wherever they find it. New construction in Forsyth adds a wrinkle: disturbed soil, new grading, and fresh mulch beds can hide the early signs, and a home that looks brand new can still sit over an active colony.",
          "If you are buying or selling in Forsyth, ask about a termite inspection and the Georgia wood-infestation report (WIIR) \u2014 and ask us about inspection licensing when you call. If you already own, mention mud tubes on the foundation, soft or hollow-sounding wood, and any moisture problem near the slab or crawlspace when you call."
        ]
      },
      {
        "heading": "Mosquitoes, Fire Ants, and Rodents Across the County",
        "paras": [
          "Mosquitoes are the county-wide summer complaint: Lake Lanier shoreline, creeks, retention ponds in new subdivisions, and anything that holds water after a storm. Fire ants are the turf complaint, statewide and here \u2014 mounds in new sod, along driveways, and in sunny common areas. Rodents and roaches are the year-round indoor complaint, worse in older homes and in any home with a crawlspace or attic access.",
          "When you call, it helps to say which of these you have, where you have seen it, and whether the home is new construction or an older place \u2014 the dispatcher plans a different visit for a lake-edge mosquito problem than for a new-subdivision fire ant problem. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Forsyth County",
        "paras": [
          "The contractor serving Forsyth County covers the whole county, including Cumming (the county seat), Coal Mountain, Chestatee, Silver City, and Big Creek. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Forsyth County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Cumming?",
        "a": "Yes. This is the county-wide page. Cumming has its own city hub with more Cumming-specific detail, but we cover Coal Mountain, Chestatee, Silver City, Big Creek, and the rest of the county too."
      },
      {
        "q": "I am buying a home in Forsyth. What about a termite letter?",
        "a": "Ask us about a termite inspection and the Georgia wood-infestation report (WIIR), and about inspection licensing, when you call. Mention the closing timeline so the dispatcher can plan around it."
      },
      {
        "q": "Why are mosquitoes so bad near the lake and creeks?",
        "a": "Standing water is the driver: Lake Lanier shoreline, creeks, retention ponds, and anything holding water after rain. Tip out standing water where you can, and ask the contractor about barrier and larvicide options for your yard."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by contractor. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Forsyth County"
  }
};

const NEW_YORK_COUNTIES = {
  "erie": {
    "name": "Erie County",
    "slug": "erie",
    "seat": "Buffalo",
    "seatSlug": "buffalo",
    "communities": [
      "Buffalo",
      "Amherst",
      "Cheektowaga",
      "Tonawanda",
      "Hamburg",
      "West Seneca",
      "Lancaster",
      "Orchard Park",
      "Lackawanna"
    ],
    "photo": "/images/erie-county.webp",
    "metaTitle": "Pest Control in Erie County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Erie County, NY \u2014 rodents, bed bugs, roaches, carpenter ants, termites and mosquitoes across Buffalo and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Erie County, NY",
    "heroSub": "County-wide pest control for Erie County \u2014 from Buffalo out to Amherst, Hamburg, and Orchard Park, along the Lake Erie and Niagara River shore. One call connects you with the local crew serving this county.",
    "overview": [
      "Erie County's pest pattern is set by two things: its housing and its weather. Buffalo, the county seat, holds a large stock of pre-war balloon-frame homes with stone foundations, and the older suburbs around it share much of that stock \u2014 open wall voids, shifting foundations, and damp basements that mice, rats, roaches, and carpenter ants use all year.",
      "The weather is the other half. Erie County takes some of the heaviest lake-effect snow in the United States \u2014 90 inches and more in a typical year off Lake Erie \u2014 and the freeze-thaw cycles crack mortar and open fresh gaps at foundation sills every winter. Spring melt pushes moisture against those same foundations, waking carpenter ants and eastern subterranean termites, and summer humidity off the lake and the Niagara River keeps mosquitoes and basement pests active.",
      "This page covers the whole county, not just Buffalo. Whether you are in Cheektowaga, Tonawanda, West Seneca, Lancaster, or Lackawanna, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Rodents and Bed Bugs: The County-Wide Calls",
        "paras": [
          "Mice and rats lead the county's call volume. House mice and deer mice move into older homes at the first frost, and Norway rats work foundations, garages, and porches in the city and the older suburbs year-round. The durable answer is a recurring program \u2014 baiting, monitoring, and sealing the entry points the freeze-thaw cycle keeps reopening \u2014 rather than a single trapping visit.",
          "Bed bugs are the other county-wide problem, concentrated in Buffalo's older multi-unit buildings, where the bugs move between units through wall voids and pipe chases. Treatment combines preparation, targeted treatment of the infested rooms, and a follow-up verification visit \u2014 and in multi-unit buildings, adjoining units usually need inspection too."
        ]
      },
      {
        "heading": "Carpenter Ants, Termites, and Mosquitoes Across the County",
        "paras": [
          "Carpenter ants are the major wood pest in Erie County homes: they excavate wood softened by snowmelt and foundation moisture, and the fix starts with finding the nest and the moisture feeding it. Eastern subterranean termites are quieter here than in the South but established \u2014 watch for spring swarmers, discarded wings, and mud tubes on foundation walls, and ask about a wood-destroying-insect inspection if you are buying or selling.",
          "Mosquitoes run roughly May through October, worst near the Lake Erie shore, the Niagara River, and any yard where water stands. When you call, it helps to say which problem you have and where you have seen it \u2014 the dispatcher plans a different visit for a foundation rodent problem than for a lake-edge mosquito problem. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Erie County",
        "paras": [
          "We cover the whole county, including Buffalo (the county seat), Amherst, Cheektowaga, Tonawanda, Hamburg, West Seneca, Lancaster, Orchard Park, and Lackawanna. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Erie County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Buffalo?",
        "a": "Yes. This is the county-wide page. Buffalo has its own city hub with more Buffalo-specific detail, but we cover Amherst, Cheektowaga, Tonawanda, Hamburg, West Seneca, Lancaster, Orchard Park, Lackawanna, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Why do mice get into Erie County homes every winter?",
        "a": "The first hard frost and the first lake-effect snow are the triggers. Mice move to warmth, and pre-war stone foundations shifted by freeze-thaw offer gaps at the sill and around pipes. Sealing those points and running a monitored baiting program through the cold months is the durable fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Erie County"
  },
  "onondaga": {
    "name": "Onondaga County",
    "slug": "onondaga",
    "seat": "Syracuse",
    "seatSlug": "syracuse",
    "communities": [
      "Syracuse",
      "Clay",
      "Cicero",
      "DeWitt",
      "Manlius",
      "Camillus",
      "Baldwinsville",
      "Skaneateles"
    ],
    "photo": "/images/onondaga-county.webp",
    "metaTitle": "Pest Control in Onondaga County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Onondaga County, NY \u2014 mice at first frost, bed bugs in rentals, roaches, carpenter ants and mosquitoes across Syracuse and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Onondaga County, NY",
    "heroSub": "County-wide pest control for Onondaga County \u2014 from Syracuse out to Clay, Cicero, DeWitt, and Manlius. One call connects you with the local crew serving this county.",
    "overview": [
      "Onondaga County's pest pattern starts with its snow. Syracuse, the county seat, is routinely the snowiest big city in America \u2014 around 120 inches a year \u2014 and that snow sits against foundations for months, melts into basements each spring, and keeps soil and sill wood damp long into the year. Older housing in the city and the inner suburbs gives carpenter ants, mice, and roaches the damp wood and open wall voids they need.",
      "The county's rental cycle is the second driver. Student rentals near the university area in Syracuse and the city's older multi-unit buildings turn over tenants constantly, and bed bugs and German roaches ride that turnover from unit to unit. Out in Clay, Cicero, Camillus, and Baldwinsville, the pattern shifts to suburban pests \u2014 attic mice, wasps, and mosquitoes in yards that stay wet well into summer, with Onondaga Lake adding mosquito pressure on the north side of the city.",
      "This page covers the whole county, not just Syracuse. Whether you are in DeWitt, Manlius, Skaneateles, or Baldwinsville, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Mice at First Frost, Bed Bugs on the Lease Cycle",
        "paras": [
          "The county's signature call is the fall mouse run: house mice and deer mice that spent the warm months outside move in with the first cold nights, through gaps that months of freeze-thaw have opened in older foundations. A recurring program of baiting, monitoring, and exclusion \u2014 sealing the sill, pipes, and garage corners \u2014 is what ends the yearly cycle, in Syracuse and in the suburbs alike.",
          "Bed bugs run on a different clock: the lease. Every turnover in the rental stock near the university area and in older multi-unit buildings moves furniture and tenants, and the bugs move with them, then spread through wall voids to adjoining units. Treatment combines preparation, targeted treatment, and a verification visit, and landlords do best treating adjoining units together."
        ]
      },
      {
        "heading": "Carpenter Ants, Termites, and Mosquitoes Across the County",
        "paras": [
          "Carpenter ants are the major wood pest in Onondaga County homes: they excavate wood softened by snow-load moisture, and the fix starts with finding the nest and the moisture feeding it. Eastern subterranean termites are quieter here than in the South but established \u2014 watch for spring swarmers, discarded wings, and mud tubes on foundation walls, and ask about a wood-destroying-insect inspection if you are buying or selling.",
          "Mosquitoes run roughly May through October, worst near Onondaga Lake and in the wet yards the snow leaves behind. When you call, it helps to say which problem you have and where you have seen it \u2014 the dispatcher plans a different visit for a rental bed bug problem than for a suburban mosquito problem. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Onondaga County",
        "paras": [
          "We cover the whole county, including Syracuse (the county seat), Clay, Cicero, DeWitt, Manlius, Camillus, Baldwinsville, and Skaneateles. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Onondaga County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Syracuse?",
        "a": "Yes. This is the county-wide page. Syracuse has its own city hub with more Syracuse-specific detail, but we cover Clay, Cicero, DeWitt, Manlius, Camillus, Baldwinsville, Skaneateles, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes. Our pest control work is performed by a licensed and insured local company, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Why do mice show up as soon as it gets cold?",
        "a": "The first frost is the trigger. House mice and deer mice move to warmth, and snow-season foundations \u2014 cracked mortar, shifted sills, gaps around pipes \u2014 offer plenty of ways in. Sealing entry points and a monitored program through the cold months is the durable fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Onondaga County"
  },
  "oneida": {
    "name": "Oneida County",
    "slug": "oneida",
    "seat": "Utica",
    "seatSlug": "utica",
    "communities": [
      "Utica",
      "Rome",
      "New Hartford",
      "Whitestown",
      "Clinton",
      "Sherrill"
    ],
    "photo": "/images/oneida-county.webp",
    "metaTitle": "Pest Control in Oneida County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Oneida County, NY \u2014 bed bugs, roaches, mice and carpenter ants across Utica, Rome and the Mohawk Valley. Licensed & insured. Call to ask about pricing and availability.",
    "h1": "Pest Control in Oneida County, NY",
    "heroSub": "Two cities, one river valley, and a long snowy winter \u2014 pest control for Oneida County from Utica and Rome out through New Hartford, Whitestown, and Clinton.",
    "overview": [
      "Oneida County is a two-city county. Utica, the county seat, and Rome, a half hour west, hold most of its people and most of its older housing \u2014 and between and around them, the Mohawk River and the Erie Canal keep the valley floor damp while the hills to the north and south turn rural fast. Pest work here splits along that geography: multi-unit bed bugs and roaches in the cities, mice and carpenter ants in the valley homes, and deer mice at the farm and woods edge.",
      "The snow matters. Oneida County winters are long and lake-fed, and months of snow load and spring melt push water against foundations that are, in the cities especially, a century old. Sill rot, cracked block, and damp cellars are the quiet infrastructure behind most of the county's ant, termite, and rodent calls.",
      "We cover the whole county \u2014 both cities, the valley suburbs like New Hartford and Whitestown, college-area Clinton, and the rural towns beyond. One call reaches the crew; tell us your town and your pest and we will take it from there."
    ],
    "sections": [
      {
        "heading": "Two Cities, Two Rental Markets, One Bed Bug Problem",
        "paras": [
          "Utica and Rome both carry deep stock of older multi-unit housing, and bed bugs and German roaches travel it the same way in both: along plumbing chases, through shared basements, and in on the furniture of every turnover. Treating a single apartment while the building goes unchecked is why these problems recur \u2014 the durable fix is coordinated treatment of the affected and adjoining units, with preparation before and verification after.",
          "If you manage property in either city, ask about a building programme when you call. If you are a tenant, report signs early and in writing \u2014 New York landlords generally carry the duty to keep rentals free of infestations, and early reports are what make coordinated treatment possible."
        ]
      },
      {
        "heading": "Valley Homes: Meltwater, Sills, and Mice",
        "paras": [
          "Outside the cities, the pattern is moisture and mice. Spring melt off a long winter soaks the soil line along the Mohawk valley floor; carpenter ants move into the softened sill and porch wood, and subterranean termites work the same damp line more quietly. By fall the question changes: house mice and deer mice come in from the fields and woodlots at the first frost, through gaps the freeze-thaw cycle opened the winter before.",
          "A recurring programme handles both ends of that calendar \u2014 exclusion and monitored baiting for the rodents, inspection-led treatment for the wood pests \u2014 and it is cheaper than meeting each problem as an emergency. Ask about programme options for your home when you call."
        ]
      },
      {
        "heading": "Towns and Communities Served in Oneida County",
        "paras": [
          "We cover all of Oneida County, including Utica (the county seat), Rome, New Hartford, Whitestown, Clinton, and Sherrill, and the towns between them. If your community is not listed, call anyway \u2014 we can confirm coverage for your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do you serve Rome as well as Utica?",
        "a": "Yes \u2014 Rome is the county's second city and a full part of the coverage area, along with New Hartford, Whitestown, Clinton, and Sherrill. The county page you are reading covers all of it."
      },
      {
        "q": "Why does my basement smell musty and get ants every spring?",
        "a": "Meltwater. A long snow season leaves the soil against your foundation saturated into May, and carpenter ants nest in wood that moisture has softened. The inspection looks for the nest and the water source together \u2014 treating only the ants you see rarely ends it."
      },
      {
        "q": "I manage apartments in Utica. Can you run a building programme?",
        "a": "Yes. Multi-unit bed bug and roach work is coordinated across affected and adjoining units, with preparation guidance for tenants and follow-up verification. Call and describe the building and we will scope it."
      },
      {
        "q": "What is the difference between the mice in the city and at my rural home?",
        "a": "City homes mostly get house mice, which live around buildings year-round. Rural and woods-edge homes also get deer mice, which move in from fields and woodlots each fall. The programme \u2014 baiting, monitoring, sealing \u2014 is the same, but the entry points and timing differ, which is why the inspection comes first."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes. Our crews are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Oneida County"
  },
  "broome": {
    "name": "Broome County",
    "slug": "broome",
    "seat": "Binghamton",
    "seatSlug": "binghamton",
    "communities": [
      "Binghamton",
      "Johnson City",
      "Endicott",
      "Vestal",
      "Endwell",
      "Windsor",
      "Deposit"
    ],
    "photo": "/images/broome-county.webp",
    "metaTitle": "Pest Control in Broome County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Broome County, NY \u2014 carpenter ants, mice, roaches, bed bugs and mosquitoes across Binghamton, the Triple Cities and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Broome County, NY",
    "heroSub": "County-wide pest control for Broome County \u2014 from Binghamton and the Triple Cities out to Windsor and Deposit. We cover the whole county, and one call reaches our local crew.",
    "overview": [
      "Broome County's pest pattern is set by its two rivers. The Susquehanna and Chenango meet in Binghamton, and river flooding is a real local memory \u2014 even in ordinary wet years, the valley floor keeps basements damp across Binghamton, Johnson City, and Endicott. Damp basements and damp soil lines are what carpenter ants, eastern subterranean termites, and basement roaches all look for, and the county's older housing stock gives them plenty of both.",
      "The suburbs and outlying towns change the mix rather than ending it. Vestal and Endwell bring newer homes with attic mice, wasps, and yard mosquitoes off the river flats, while Windsor and Deposit and the county's rural edges add the farm-country pattern: deer mice moving in from the fields at first frost and cluster flies in older farmhouse walls.",
      "This page covers the whole county, not just Binghamton. Whether you are in Johnson City, Endicott, Vestal, Endwell, Windsor, or Deposit, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Damp Basements: The County's Wood-Pest Engine",
        "paras": [
          "Eastern subterranean termites are the wood pest to rule out in Broome County, and carpenter ants are the one most homes actually have. Both follow moisture: termites need damp soil at the foundation, and carpenter ants excavate wood that moisture has softened \u2014 sill plates, joist ends, and window frames over wet basements. A home with a flood history deserves a closer look at both, because the moisture outlasts the water by years.",
          "If you are buying or selling in Broome County, ask about a wood-destroying-insect inspection \u2014 VA and FHA loans use the standard NPMA-33 form. If you already own, mention mud tubes on the foundation, piles of coarse sawdust in the basement, soft or hollow-sounding wood, and any moisture problem near the sill when you call."
        ]
      },
      {
        "heading": "Mice, Roaches, and Mosquitoes Across the County",
        "paras": [
          "Mice are the county-wide fall complaint: house mice and deer mice move in at first frost, and older stone and block foundations offer them plenty of gaps \u2014 a recurring baiting, monitoring, and exclusion program is the fix that holds. German roaches and bed bugs are the multi-unit complaint in the Triple Cities' older apartment buildings, where coordinated treatment across units matters more than any single spray. Mosquitoes are the summer complaint along the rivers and in every flat, slow-draining yard.",
          "When you call, it helps to say which of these you have, where you have seen it, and whether your basement is damp or has flooded \u2014 the dispatcher plans a different visit for a river-flat mosquito problem than for a German roach cleanout. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Broome County",
        "paras": [
          "We cover the whole county, including Binghamton (the county seat), Johnson City, Endicott, Vestal, Endwell, Windsor, and Deposit. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Broome County?",
        "a": "Our own local crew serves Broome County \u2014 call and tell us about the job, and we will confirm scheduling for your town before any work starts. Our technicians are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Does this page apply outside Binghamton?",
        "a": "Yes. This is the county-wide page. Binghamton has its own city hub with more city-specific detail, but we cover Johnson City, Endicott, Vestal, Endwell, Windsor, Deposit, and the rest of the county too."
      },
      {
        "q": "My home flooded once. Should I worry about termites and carpenter ants?",
        "a": "It is worth an inspection. Floodwater and the damp soil and wood it leaves behind improve conditions for both pests at the foundation. Mention the flood history when you call so the inspector pays the sill and soil line extra attention."
      },
      {
        "q": "Why are mosquitoes so bad near the rivers?",
        "a": "Standing water is the driver: river edges, creeks, drainage channels, and anything holding water after rain. Tip out standing water where you can, and ask about barrier and larvicide options for your yard when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Treatments use EPA-registered products at label rates, applied where pests travel rather than across living spaces. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Broome County"
  },
  "chemung": {
    "name": "Chemung County",
    "slug": "chemung",
    "seat": "Elmira",
    "seatSlug": "elmira",
    "communities": [
      "Elmira",
      "Horseheads",
      "Big Flats",
      "Chemung",
      "Van Etten"
    ],
    "photo": "/images/chemung-county.webp",
    "metaTitle": "Pest Control in Chemung County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Chemung County, NY \u2014 carpenter ants, mice, roaches and mosquitoes across Elmira, Horseheads and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Chemung County, NY",
    "heroSub": "County-wide pest control for Chemung County \u2014 from Elmira along the Chemung River out to Horseheads, Big Flats, and Van Etten. We cover the whole county, and one call reaches our local crew.",
    "overview": [
      "Chemung County's pest pattern follows the Chemung River and the age of its housing. Elmira's older homes \u2014 stone and block foundations, a century of additions \u2014 give mice, roaches, and carpenter ants the hidden runways they want, and river moisture keeps basements and soil lines damp enough for carpenter ants and eastern subterranean termites to work.",
      "Horseheads and Big Flats bring newer housing but the same valley seasons: attic mice at first frost, wasps by late summer, and mosquitoes wherever the river, creeks, and flat yards hold water. Out toward Chemung and Van Etten, the pattern turns rural \u2014 deer mice out of the fields each fall and cluster flies in farmhouse walls.",
      "This page covers the whole county, not just Elmira. Whether you are in Horseheads, Big Flats, Chemung, or Van Etten, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Carpenter Ants and Termites in the River Valley",
        "paras": [
          "Carpenter ants are the county's most common wood pest: they excavate wood softened by moisture \u2014 window and door frames, porch wood, sill plates over damp basements \u2014 and treating them without fixing the moisture rarely holds. Eastern subterranean termites are quieter and slower in the Southern Tier, but they are present in Chemung County, and the same damp soil lines that feed carpenter ants are where an inspection looks for mud tubes.",
          "If you are buying or selling in Chemung County, ask about a wood-destroying-insect inspection \u2014 VA and FHA loans use the standard NPMA-33 form. If you already own, mention sawdust piles, big black ants trailing at night, mud tubes on the foundation, and any basement moisture when you call."
        ]
      },
      {
        "heading": "Mice, Roaches, and Mosquitoes Across the County",
        "paras": [
          "Mice are the county-wide fall complaint, answered best by a recurring baiting, monitoring, and exclusion program rather than a one-time trapping visit. German roaches and bed bugs concentrate in Elmira's older multi-unit buildings, where treatment has to be coordinated across units. Mosquitoes own the summer along the river and in the flat yards of Big Flats and Southport, roughly May through October.",
          "When you call, it helps to say which of these you have, where you have seen it, and whether the home is an older city house or a newer suburban one \u2014 the dispatcher plans a different visit for each. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Chemung County",
        "paras": [
          "We cover the whole county, including Elmira (the county seat), Horseheads, Big Flats, Chemung, and Van Etten. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Chemung County?",
        "a": "Our own local crew serves Chemung County \u2014 call and tell us about the job, and we will confirm scheduling for your town before any work starts. Our technicians are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Does this page apply outside Elmira?",
        "a": "Yes. This is the county-wide page. Elmira has its own city hub with more city-specific detail, but we cover Horseheads, Big Flats, Chemung, Van Etten, and the rest of the county too."
      },
      {
        "q": "I am buying a home in Chemung County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call \u2014 VA and FHA loans use the standard NPMA-33 form. Mention the closing timeline so the dispatcher can plan around it."
      },
      {
        "q": "Why do mice show up every fall?",
        "a": "The first frost is the trigger: house mice and deer mice move from fields and yards to warmth, and older foundations offer plenty of quarter-inch gaps. Sealing those gaps and running a monitored program through the cold months is the durable fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Treatments use EPA-registered products at label rates, applied where pests travel rather than across living spaces. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Chemung County"
  },
  "tompkins": {
    "name": "Tompkins County",
    "slug": "tompkins",
    "seat": "Ithaca",
    "seatSlug": "ithaca",
    "communities": [
      "Ithaca",
      "Dryden",
      "Lansing",
      "Trumansburg",
      "Groton",
      "Newfield"
    ],
    "photo": "/images/tompkins-county.webp",
    "metaTitle": "Pest Control in Tompkins County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Tompkins County, NY \u2014 bed bugs in student rentals, carpenter ants, mice and mosquitoes across Ithaca and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Tompkins County, NY",
    "heroSub": "County-wide pest control for Tompkins County \u2014 from Ithaca at the south end of Cayuga Lake out to Dryden, Lansing, Trumansburg, Groton, and Newfield. We cover the whole county, and one call reaches our local crew.",
    "overview": [
      "Tompkins County's pest pattern starts with Ithaca's rental market. Two colleges keep a large share of the city's housing in student rentals, and the semester turnover \u2014 new tenants, new furniture, constant moves \u2014 is exactly how bed bugs travel and re-establish. Older rental houses divided into units and the city's apartment buildings give the bugs the wall voids and shared laundry rooms they spread through.",
      "The landscape adds the rest of the county's load. Ithaca's gorges and wet hillsides keep foundations damp \u2014 carpenter ant and termite conditions \u2014 while the Cayuga Lake shore toward Lansing and Trumansburg brings heavy summer mosquito pressure and lake and seasonal homes that sit empty while mice move in each fall. Dryden, Groton, and Newfield add the rural version: field mice, cluster flies, and farmhouse foundations.",
      "This page covers the whole county, not just Ithaca. Whether you are in Dryden, Lansing, Trumansburg, Groton, or Newfield, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Bed Bugs and the Rental Calendar",
        "paras": [
          "In Tompkins County, bed bug work runs on the academic calendar. The highest-leverage moment is semester turnover, when units are empty and accessible: adjoining units can be inspected and a building treated properly instead of one unit at a time, which is the pattern that makes bed bugs seem to come back. Landlords and property managers should ask about turnover inspections and treatment when they call; tenants should report bites and sightings to their landlord promptly, because early reporting is what makes coordinated treatment possible.",
          "The same multi-unit logic applies to German roaches in the county's older apartment kitchens: gel baiting and growth regulators across affected and adjoining units, with monitoring between visits. Foggers scatter both pests deeper into walls \u2014 they are not part of the fix."
        ]
      },
      {
        "heading": "Lake, Gorges, and Country: The Rest of the County's Pests",
        "paras": [
          "Mosquitoes own the summer at the south end of Cayuga Lake and along the county's creeks, roughly May through October \u2014 barrier treatments on resting vegetation plus larvicide for standing water is the standard yard program. Carpenter ants work the damp wood of hillside homes, and eastern subterranean termites, while slow this far north, are present and worth ruling out at older foundations. Mice are the fall constant everywhere in the county, and the recurring baiting, monitoring, and exclusion program is what keeps lake and seasonal homes from being colonized over the closed months.",
          "If you are buying or selling in Tompkins County, ask about a wood-destroying-insect inspection \u2014 VA and FHA loans use the standard NPMA-33 form. When you call about anything else, say whether the property is a rental, a year-round home, or a seasonal lake house \u2014 the plan differs for each. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Tompkins County",
        "paras": [
          "We cover the whole county, including Ithaca (the county seat), Dryden, Lansing, Trumansburg, Groton, and Newfield. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Tompkins County?",
        "a": "Our own local crew serves Tompkins County \u2014 call and tell us about the job, and we will confirm scheduling for your town before any work starts. Our technicians are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Does this page apply outside Ithaca?",
        "a": "Yes. This is the county-wide page. Ithaca has its own city hub with more city-specific detail, but we cover Dryden, Lansing, Trumansburg, Groton, Newfield, and the rest of the county too."
      },
      {
        "q": "I manage student rentals. Can you work at semester turnover?",
        "a": "Yes \u2014 turnover is the best window for bed bug inspection and treatment in student housing, because units are empty and accessible. Ask about a turnover program for your building when you call."
      },
      {
        "q": "We have a seasonal home near the lake. What should we do about mice?",
        "a": "Seasonal homes are the softest rodent target in the county: empty, unchecked, and full of gaps. A monitored program through the closed season, plus sealing entry points, is the approach \u2014 ask about options for your property when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Treatments use EPA-registered products at label rates, applied where pests travel rather than across living spaces. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Tompkins County"
  },
  "cayuga": {
    "name": "Cayuga County",
    "slug": "cayuga",
    "seat": "Auburn",
    "seatSlug": "auburn",
    "communities": [
      "Auburn",
      "Weedsport",
      "Port Byron",
      "Moravia",
      "Union Springs"
    ],
    "photo": "/images/cayuga-county.webp",
    "metaTitle": "Pest Control in Cayuga County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Cayuga County, NY \u2014 cluster flies, mice, carpenter ants and mosquitoes from Auburn to the Cayuga Lake shore and farm country. Licensed & insured. Call to ask about pricing and availability.",
    "h1": "Pest Control in Cayuga County, NY",
    "heroSub": "A small city, two lakes, and a lot of farm country \u2014 pest control for Cayuga County from Auburn and the Owasco outlet out to Weedsport, Moravia, and the Cayuga Lake shore.",
    "overview": [
      "Cayuga County is shaped like its lakes: long and narrow, running from Lake Ontario down the eastern shore of Cayuga Lake, with Owasco Lake tucked into its middle. Auburn, the county seat, sits on the Owasco outlet and holds the county's older housing; everything beyond it is villages and farm country \u2014 Weedsport and Port Byron on the old canal line, Moravia in the southern hills, Union Springs on the Cayuga shore.",
      "That mix writes the pest list. Auburn's older homes give mice, roaches, and carpenter ants their indoor runways. The farmhouses give cluster flies their famous fall swarms and field mice their winter invitations. And the lake shores \u2014 seasonal homes on Cayuga and Owasco that sit closed for months \u2014 give every overwintering pest an undisturbed place to settle.",
      "We work all of it: the city, the villages, the shore roads, and the farm roads between. Call the number on this page, tell us which part of the county you are in, and we will plan the visit around your property."
    ],
    "sections": [
      {
        "heading": "Cluster Flies and Field Mice: The Farmhouse Calendar",
        "paras": [
          "Ask a Cayuga County farmhouse owner about fall and they will describe the flies: cluster flies by the hundreds on the sunny side of the house in October, then drowsy flies in the upstairs rooms all winter. They breed in the fields all summer and overwinter in wall voids \u2014 the fix is a fall exterior treatment timed before they move in, not a vacuum in January.",
          "Field mice run the same calendar in the opposite direction: out of the fields at harvest and first frost, into barns, garages, and then the house. A recurring programme of tamper-resistant stations, monitoring, and sealing at the sill and utility entries is what keeps a country home clear \u2014 and it covers the outbuildings the mice use as staging posts."
        ]
      },
      {
        "heading": "Auburn's Older Homes and the Lake Houses",
        "paras": [
          "In Auburn, the calls are the city calls: German roaches in kitchens and multi-unit buildings, bed bugs in rentals, carpenter ants in the damp wood the outlet's moisture feeds. Treatment is species-first \u2014 gel baiting rather than foggers for roaches, preparation and verification for bed bugs, and nest-and-moisture work for the ants.",
          "On the lakes, the problem is absence. A shore home closed from October to May is a heated-free, undisturbed shelter for mice, spiders, cluster flies, and wasps. Seasonal opening and closing visits \u2014 inspection and treatment in the spring, exclusion and monitoring setup in the fall \u2014 are the practical answer. Ask about seasonal scheduling when you call."
        ]
      },
      {
        "heading": "Towns and Communities Served in Cayuga County",
        "paras": [
          "We cover all of Cayuga County, including Auburn (the county seat), Weedsport, Port Byron, Moravia, and Union Springs, and the country between them. If your town is not named here, call anyway \u2014 we can confirm coverage for your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "How do I stop cluster flies before they get into my walls?",
        "a": "Timing is everything: an exterior treatment of the sunny walls and eaves in early fall, before the flies move in, prevents most of it. Once they are in the wall voids for the winter, options narrow to waiting them out and treating next fall \u2014 call in September, not January."
      },
      {
        "q": "We only use our lake house in summer. What should we do about pests?",
        "a": "Plan two visits: an opening visit in spring (inspection, treatment of anything that wintered inside, wasp and spider cleanup) and a closing visit in fall (exclusion check, rodent stations set and monitored). Ask about seasonal scheduling when you call."
      },
      {
        "q": "Are the mice in my farmhouse different from city mice?",
        "a": "Often, yes. Country homes get field mice and deer mice moving in from fields and outbuildings each fall, on top of any resident house mice. The programme is the same \u2014 baiting, monitoring, sealing \u2014 but it has to cover the barns and garages the mice stage from."
      },
      {
        "q": "Does Auburn have a bed bug problem?",
        "a": "Like most older small cities, Auburn sees steady bed bug activity in rentals and multi-unit buildings. The fix is inspection, preparation, treatment, and a verification visit \u2014 and in multi-unit buildings, checking the adjoining units. Report signs early; small infestations are far cheaper to clear."
      },
      {
        "q": "Are your crews licensed and insured?",
        "a": "Yes. Our crews are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Cayuga County"
  },
  "cortland": {
    "name": "Cortland County",
    "slug": "cortland",
    "seat": "Cortland",
    "seatSlug": "cortland",
    "communities": [
      "Cortland",
      "Homer",
      "McGraw",
      "Marathon",
      "Cincinnatus"
    ],
    "photo": "/images/cortland-county.webp",
    "metaTitle": "Pest Control in Cortland County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Cortland County, NY \u2014 bed bugs in student rentals, carpenter ants, mice and roaches across Cortland and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Cortland County, NY",
    "heroSub": "County-wide pest control for Cortland County \u2014 from Cortland and Homer out to McGraw, Marathon, and Cincinnatus. We cover the whole county, and one call reaches our local crew.",
    "overview": [
      "Cortland County is a rural county with a college town at its center, and its pest pattern shows both halves. In Cortland, the college keeps a steady share of housing in student rentals, and semester turnover \u2014 new tenants, new furniture, constant moves \u2014 is how bed bugs travel through the same houses and apartment buildings year after year. The city's older owner-occupied homes carry the standard upstate load alongside: carpenter ants, mice, and roaches in the older multi-unit buildings.",
      "Homer, McGraw, Marathon, and Cincinnatus run the rural version: deer mice out of the fields at first frost, cluster flies in farmhouse walls, damp basements feeding carpenter ants and basement roaches, and mosquitoes wherever the county's creeks and low ground hold water through the summer.",
      "This page covers the whole county, not just the city of Cortland. Whether you are in Homer, McGraw, Marathon, or Cincinnatus, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Bed Bugs, Roaches, and the Rental Calendar in Cortland",
        "paras": [
          "In Cortland, bed bug work runs on the academic calendar. Semester turnover \u2014 when units sit empty and accessible \u2014 is the best moment to inspect adjoining units and treat a building properly, instead of the unit-by-unit pattern that makes bed bugs seem to come back. Landlords should ask about turnover programs when they call; tenants should report sightings to their landlord promptly, because early reporting is what makes coordinated treatment possible.",
          "German roaches follow the same multi-unit logic in the city's older buildings: gel baiting and growth regulators across affected and adjoining units, with monitoring between visits. Eastern subterranean termites and carpenter ants are the quieter county-wide concern \u2014 both follow moisture at older foundations, and a wood-destroying-insect inspection (the NPMA-33 form for VA and FHA loans) is the way to rule termites in or out when buying or selling."
        ]
      },
      {
        "heading": "Mice and Mosquitoes Across a Rural County",
        "paras": [
          "Mice are the fall constant in Cortland County: house mice and deer mice move in at first frost, and older stone and block foundations offer plenty of gaps. The fix that holds is a recurring program \u2014 baiting in tamper-resistant stations, monitoring between visits, and sealing the entry points \u2014 not a one-off trapping visit. Mosquitoes own the summer along the creeks and low ground, roughly May through October, and barrier treatments plus larvicide for standing water is the standard yard program.",
          "When you call, it helps to say which of these you have, where you have seen it, and whether the property is a rental, a city home, or a farmhouse \u2014 the dispatcher plans a different visit for each. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Cortland County",
        "paras": [
          "We cover the whole county, including Cortland (the county seat), Homer, McGraw, Marathon, and Cincinnatus. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Cortland County?",
        "a": "Our own local crew serves Cortland County \u2014 call and tell us about the job, and we will confirm scheduling for your town before any work starts. Our technicians are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      },
      {
        "q": "Does this page apply outside the city of Cortland?",
        "a": "Yes. This is the county-wide page. The city of Cortland has its own city hub with more city-specific detail, but we cover Homer, McGraw, Marathon, Cincinnatus, and the rest of the county too."
      },
      {
        "q": "I rent to students. When should bed bug work happen?",
        "a": "At semester turnover, when units are empty and accessible \u2014 that is when inspection of adjoining units and a proper treatment do the most good. Ask about a turnover program for your building when you call."
      },
      {
        "q": "Why do mice show up every fall?",
        "a": "The first frost is the trigger: house mice and deer mice move from the surrounding fields to warmth, and older foundations offer plenty of quarter-inch gaps. Sealing those gaps and running a monitored program through the cold months is the durable fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Treatments use EPA-registered products at label rates, applied where pests travel rather than across living spaces. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Cortland County"
  },
  "ontario": {
    "name": "Ontario County",
    "slug": "ontario",
    "seat": "Geneva",
    "seatSlug": "geneva",
    "communities": [
      "Geneva",
      "Canandaigua",
      "Victor",
      "Farmington",
      "Phelps",
      "Manchester"
    ],
    "photo": "/images/ontario-county.webp",
    "metaTitle": "Pest Control in Ontario County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Ontario County, NY \u2014 carpenter ants, rodents, bed bugs, mosquitoes and termites across Geneva, Canandaigua and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Ontario County, NY",
    "heroSub": "County-wide pest control for Ontario County \u2014 from Geneva at the north end of Seneca Lake to Canandaigua, Victor, and Farmington. One call covers the whole county.",
    "overview": [
      "Ontario County's pest pattern is set by water and age. Geneva, the county's largest city, and Canandaigua, the county seat, are both older Finger Lakes communities with the stone and block foundations, damp basements, and mature housing stock that carpenter ants, mice, and roaches use so well \u2014 and the lake homes along Seneca Lake add seasonal properties that sit quiet for stretches of the year.",
      "Moisture is the thread through most of it. Lake humidity and wet springs keep soil damp against foundations, which is what carpenter ants look for in a nest site and what eastern subterranean termites need to reach wood. Summer brings mosquitoes off the lakes and low ground, and the first frost sends house mice and deer mice into every older home in the county.",
      "This page covers the whole county, not just one city. Whether you are in Geneva, Canandaigua, Victor, Farmington, Phelps, or Manchester, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Carpenter Ants, Termites, and Damp Foundations",
        "paras": [
          "Carpenter ants are the county's signature wood pest: they excavate moisture-softened wood \u2014 window frames, porch posts, sill plates \u2014 rather than eat it, and the fix starts with finding the nest and the moisture feeding it. Eastern subterranean termites are quieter and slower here than in the South, but they are established in Ontario County, and older homes with damp foundations are their usual target.",
          "If you are buying or selling in the county, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline. If you already own, mention mud tubes on the foundation, soft or hollow-sounding wood, frass below a window frame, and any moisture problem near the foundation when you call."
        ]
      },
      {
        "heading": "Mice, Mosquitoes, and Seasonal Homes Across the County",
        "paras": [
          "Mice are the county-wide fall complaint: first frost pushes them into homes, and lake houses that sit empty get them undisturbed all winter \u2014 ask about monitoring a seasonal home through the closed months. Mosquitoes are the summer complaint anywhere near the lakes, and bed bugs and German roaches are the year-round complaint in the county's older rentals and multi-unit buildings.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the property is year-round or seasonal \u2014 the visit is planned differently for a Geneva apartment than for a lake home outside it. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Ontario County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Geneva and Canandaigua?",
        "a": "Yes. This is the county-wide page. Geneva has its own city hub with more Geneva-specific detail, but we cover Victor, Farmington, Phelps, Manchester, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes \u2014 licensed and insured. New York requires pest control businesses to be registered with the Department of Environmental Conservation, with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "I am buying a home in Ontario County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call \u2014 many lenders, VA and FHA loans in particular, require one. Mention the closing timeline so the visit can be planned around it."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Ask us which products we use, about pets and children, and about any re-entry interval after an application when you call."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Ontario County"
  },
  "yates": {
    "name": "Yates County",
    "slug": "yates",
    "seat": "Penn Yan",
    "seatSlug": "penn-yan",
    "communities": [
      "Penn Yan",
      "Dresden",
      "Dundee",
      "Rushville",
      "Branchport"
    ],
    "photo": "/images/yates-county.webp",
    "metaTitle": "Pest Control in Yates County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Yates County, NY \u2014 mice, carpenter ants and mosquitoes in Penn Yan homes and Keuka Lake seasonal camps across the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Yates County, NY",
    "heroSub": "County-wide pest control for Yates County \u2014 Penn Yan, the Keuka Lake shore, and the small communities in between. One call covers the whole county.",
    "overview": [
      "Yates County is a small, rural Finger Lakes county, and its pest pattern follows its housing: older village homes in Penn Yan, the county seat, and lake houses and seasonal camps spread around Keuka Lake. The village homes fight the standard upstate rotation \u2014 carpenter ants in damp wood, wasps in summer, mice at first frost \u2014 while the seasonal properties add the empty-house problem on top of it.",
      "That seasonal problem is the county's defining one. A camp closed up in October can hold a winter of mice in the walls, cluster flies in the attic, and spiders in every corner by opening day in May. Houses that get a fall close-up visit and monitoring through the closed months open clean; houses that do not, open occupied.",
      "This page covers the whole county, honestly scaled to a small county. Whether you are in Penn Yan, Dresden, Dundee, Rushville, or Branchport, call the number on this page and we will confirm coverage for your address."
    ],
    "sections": [
      {
        "heading": "The Seasonal-Home Problem Around Keuka Lake",
        "paras": [
          "A seasonal home is undefended by definition: no one hears the scratching in November or sees the droppings in January. House mice and deer mice find the gaps at the sill and the utility penetrations in the fall and breed in the wall voids all winter, and cluster flies move into attics to overwinter and emerge in clouds on the first warm spring days.",
          "The practical answer is timing: exclusion and treatment at close-up in the fall, monitored rodent stations through the winter, and an opening visit in spring before the season starts. Ask about that sequence when you call \u2014 it is worth more than any single summer treatment."
        ]
      },
      {
        "heading": "Village Homes: Ants, Termites, and the Usual Rotation",
        "paras": [
          "In Penn Yan and the inland villages, carpenter ants lead the spring list \u2014 they nest in wood softened by moisture, and the moisture source matters as much as the nest. Eastern subterranean termites are present in Yates County too, slower than in the South but established, working damp soil against older foundations. Bed bugs and German roaches turn up in the county's rentals and multi-unit housing, and mosquitoes work every yard near the lake from May into October.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the property is year-round or seasonal. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Yates County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Penn Yan?",
        "a": "Yes. This is the county-wide page. Penn Yan has its own city hub with more Penn Yan-specific detail, but we cover Dresden, Dundee, Rushville, Branchport, and the rest of the county too."
      },
      {
        "q": "My lake house sat empty all winter. What should I expect?",
        "a": "Most likely mice, cluster flies, and spiders. Ask about an opening inspection and treatment, and about fall close-up work and winter monitoring so next spring starts clean."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes \u2014 licensed and insured. New York requires pest control businesses to be registered with the Department of Environmental Conservation, with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Ask us which products we use, about pets and children, and about any re-entry interval after an application when you call."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Yates County"
  },
  "seneca": {
    "name": "Seneca County",
    "slug": "seneca",
    "seat": "Seneca Falls",
    "seatSlug": "seneca-falls",
    "communities": [
      "Seneca Falls",
      "Waterloo",
      "Ovid",
      "Romulus",
      "Lodi"
    ],
    "photo": "/images/seneca-county.webp",
    "metaTitle": "Pest Control in Seneca County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Seneca County, NY \u2014 carpenter ants, mice, mosquitoes and termites between Seneca and Cayuga lakes, across Seneca Falls, Waterloo and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Seneca County, NY",
    "heroSub": "County-wide pest control for Seneca County \u2014 the land between Seneca and Cayuga lakes, from Seneca Falls and Waterloo down to Ovid and Lodi. One call covers the whole county.",
    "overview": [
      "Seneca County sits between two Finger Lakes, with the Cayuga-Seneca Canal running through it, and water shapes its pest problems end to end. Seneca Falls and Waterloo \u2014 the county seat, four miles apart and one market in practice \u2014 are villages of older homes with fieldstone and block foundations and damp basements, and the low ground between the lakes keeps that damp close all year.",
      "The result is a county where moisture pests lead: carpenter ants in wet wood, eastern subterranean termites working up from damp soil, American roaches out of wet basements, and a mosquito season fed by two lakes, a canal, and every ditch and low lot in between. Mice arrive on schedule at first frost, through the gaps older foundations always offer.",
      "This page covers the whole county. Whether you are in Seneca Falls, Waterloo, Ovid, Romulus, or Lodi, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Moisture Pests: Ants, Termites, and Basement Roaches",
        "paras": [
          "Carpenter ants are the county's signature wood pest: they excavate moisture-softened wood rather than eat it, and the fix starts with the nest and the moisture feeding it. Eastern subterranean termites are slower here than in the South but established in Seneca County, and a fieldstone foundation with soft, damp mortar gives both pests more to work with than most.",
          "If you are buying or selling in the county, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline. If you already own, mention mud tubes, frass below a window frame, hollow-sounding wood, and any basement moisture problem when you call."
        ]
      },
      {
        "heading": "Mosquitoes and Mice Across the County",
        "paras": [
          "Mosquitoes are the county-wide summer complaint \u2014 two lakes, the canal, and low wet ground make for a long season, May into October, and barrier treatments plus larvicide on your own property are the practical answer. Mice are the fall complaint, worse in older homes and in any home with a fieldstone foundation, a crawlspace, or attic access.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the home is an older village house or a newer build \u2014 the visit is planned differently for a canal-side mosquito problem than for mice in a Waterloo farmhouse. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Seneca County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Seneca Falls and Waterloo?",
        "a": "Yes. This is the county-wide page. Seneca Falls has its own city hub with more Seneca Falls-specific detail, but we cover Ovid, Romulus, Lodi, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes \u2014 licensed and insured. New York requires pest control businesses to be registered with the Department of Environmental Conservation, with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "I am buying a home in Seneca County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call \u2014 many lenders, VA and FHA loans in particular, require one. Mention the closing timeline so the visit can be planned around it."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Ask us which products we use, about pets and children, and about any re-entry interval after an application when you call."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Seneca County"
  },
  "wayne": {
    "name": "Wayne County",
    "slug": "wayne",
    "seat": "Newark",
    "seatSlug": "newark",
    "communities": [
      "Newark",
      "Lyons",
      "Palmyra",
      "Williamson",
      "Sodus",
      "Ontario"
    ],
    "photo": "/images/wayne-county.webp",
    "metaTitle": "Pest Control in Wayne County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Wayne County, NY \u2014 rodents around orchards and farm buildings, carpenter ants, mosquitoes and termites across Newark, Lyons and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Wayne County, NY",
    "heroSub": "County-wide pest control for Wayne County \u2014 Newark, Lyons, and the orchard country in between. One call covers the whole county, houses and farm buildings alike.",
    "overview": [
      "Wayne County is orchard country \u2014 some of the most productive apple ground in New York \u2014 and its pest pattern is a farm pattern. Newark, the county's largest village and an Erie Canal village, and Lyons, the county seat, anchor a county of farmhouses, barns, fruit-storage buildings, and older village homes, all sharing one pest economy: what breeds in the field edges and outbuildings in summer moves toward warmth and stored food in the fall.",
      "Rodents lead the county list for exactly that reason. Mice and Norway rats work between fields, barns, storage buildings, and houses all year, and harvest concentrates the pressure. Behind them come the moisture pests of the canal corridor \u2014 carpenter ants in damp wood, American roaches in wet basements \u2014 and a long mosquito season off the canal, the ditches, and the low ground.",
      "This page covers the whole county. Whether you are in Newark, Lyons, Palmyra, Williamson, Sodus, or Ontario, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Rodents: Fields, Barns, Storage, and Houses",
        "paras": [
          "Rodent control in Wayne County is a whole-property job. House mice and deer mice breed in fields and outbuildings, then move in at harvest and first frost; Norway rats burrow along the foundations of barns and storage buildings wherever feed and fruit are kept. A trap in the kitchen does nothing about any of that \u2014 a recurring program of baiting, monitoring, and sealing across the property is what works.",
          "When you call, describe the whole property \u2014 house, barns, storage buildings \u2014 and where you are seeing droppings or damage. Ask about the exclusion scope for each building, and about bait placement around kids, pets, and farm animals."
        ]
      },
      {
        "heading": "Ants, Termites, and Mosquitoes in the Canal Corridor",
        "paras": [
          "Carpenter ants are the county's main wood pest in homes: they nest in moisture-softened wood, and canal-side and low-lying properties keep wood wet. Eastern subterranean termites are present as well, slower than in the South but established, working damp soil against older foundations. Mosquitoes run May into October anywhere water stands \u2014 which in farm country is nearly everywhere.",
          "If you are buying or selling, ask about a wood-destroying-insect inspection when you call and mention the closing timeline. For everything else, say which pest you have and where you have seen it, and ask about pricing and availability when you call."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Wayne County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Newark?",
        "a": "Yes. This is the county-wide page. Newark has its own city hub with more Newark-specific detail, but we cover Lyons, Palmyra, Williamson, Sodus, Ontario, and the farm country in between too."
      },
      {
        "q": "Do you treat barns and fruit-storage buildings, or just houses?",
        "a": "Rodent programs and general pest service can cover outbuildings and storage buildings as well as the house \u2014 that is often where the pressure starts. Describe the buildings when you call."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes \u2014 licensed and insured. New York requires pest control businesses to be registered with the Department of Environmental Conservation, with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Are treatments safe for kids, pets, and farm animals?",
        "a": "Ask us which products we use, about pets, children, and farm animals, and about any re-entry interval after an application when you call. Bait is placed in locked, tamper-resistant stations."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Wayne County"
  },
  "schuyler": {
    "name": "Schuyler County",
    "slug": "schuyler",
    "seat": "Watkins Glen",
    "seatSlug": "watkins-glen",
    "communities": [
      "Watkins Glen",
      "Montour Falls",
      "Odessa",
      "Burdett",
      "Hector"
    ],
    "photo": "/images/schuyler-county.webp",
    "metaTitle": "Pest Control in Schuyler County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Schuyler County, NY \u2014 bed bugs, mice, carpenter ants and mosquitoes in Watkins Glen rentals, seasonal homes and villages across the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Schuyler County, NY",
    "heroSub": "County-wide pest control for Schuyler County \u2014 Watkins Glen at the south end of Seneca Lake, and the small communities around it. One call covers the whole county.",
    "overview": [
      "Schuyler County is one of New York's smallest counties by population, and we will be honest about that scale: this is whole-county coverage from a local crew, not a big-city operation. Watkins Glen, the county seat, is a small village \u2014 but the gorge and state park bring it a summer far bigger than its year-round population, and that tourism shapes the county's pest pattern more than anything else.",
      "Vacation rentals and seasonal homes around the south end of Seneca Lake turn over constantly all season, which makes bed bugs the county's signature risk \u2014 they ride in and out in luggage, and a rental checked between guests catches them while the problem is still one room. Seasonal homes that sit empty between visits add the familiar problem of mice, cluster flies, and spiders moving in undisturbed.",
      "This page covers the whole county. Whether you are in Watkins Glen, Montour Falls, Odessa, Burdett, or Hector, call the number on this page and we will confirm coverage for your address."
    ],
    "sections": [
      {
        "heading": "Bed Bugs and the Rental Season",
        "paras": [
          "Bed bugs are hitchhikers, not a cleanliness problem, and a county full of rentals gives them constant rides. The working defences are unglamorous: encasements on rental beds, a real inspection at turnover, and a treatment-and-verification plan ready before a guest finds the problem first. If you run a rental, ask about a turnover-check plan for the season when you call.",
          "In year-round homes and apartments the same rules apply \u2014 report sightings early, and in multi-unit buildings expect adjoining units to be inspected, because treating one unit alone rarely holds. New York landlords generally carry the duty to keep rentals free of infestations."
        ]
      },
      {
        "heading": "Mice, Ants, and Mosquitoes in a Small Rural County",
        "paras": [
          "The year-round rotation is the standard Finger Lakes one: carpenter ants in damp wood each spring \u2014 lake and gorge humidity keeps wood wet here \u2014 wasps by late summer, mice into every older home at first frost, and mosquitoes off the lake and the low ground from May into October. Eastern subterranean termites are present too, slower than in the South but established, working damp soil against older foundations.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the property is a year-round home, a rental, or a seasonal place \u2014 each one gets a different plan. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Schuyler County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Watkins Glen?",
        "a": "Yes. This is the county-wide page. Watkins Glen has its own city hub with more Watkins Glen-specific detail, but we cover Montour Falls, Odessa, Burdett, Hector, and the rest of the county too."
      },
      {
        "q": "I run a vacation rental. How do I stay ahead of bed bugs?",
        "a": "Turnover inspections, bed encasements, and a treatment plan ready in advance. Ask about a recurring rental plan when you call \u2014 it costs a fraction of a guest-found infestation."
      },
      {
        "q": "Are you licensed and insured in New York?",
        "a": "Yes \u2014 licensed and insured. New York requires pest control businesses to be registered with the Department of Environmental Conservation, with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Are treatments safe for kids, pets, and guests?",
        "a": "Ask us which products we use, about pets, children, and guests, and about any re-entry interval after an application when you call."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Schuyler County"
  },
  "genesee": {
    "name": "Genesee County",
    "slug": "genesee",
    "seat": "Batavia",
    "seatSlug": "batavia",
    "communities": [
      "Batavia",
      "Le Roy",
      "Oakfield",
      "Bergen",
      "Pavilion"
    ],
    "photo": "/images/genesee-county.webp",
    "metaTitle": "Pest Control in Genesee County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Genesee County, NY \u2014 carpenter ants, mice, termites, mosquitoes and more across Batavia and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Genesee County, NY",
    "heroSub": "County-wide pest control for Genesee County \u2014 from Batavia, the county seat, out through the villages and farm roads between Buffalo and Rochester. One call covers the whole county.",
    "overview": [
      "Genesee County sits on the flat lake plain between Buffalo and Rochester, and its pest pattern is a town-and-farm mix. Batavia, the county seat, has the older in-town housing \u2014 stone and block foundations, damp basements, a century of additions \u2014 while the villages and farmhouses around it sit in open farm country that keeps mice, cluster flies, and wasps in constant supply.",
      "The calendar is the upstate one, sharpened by the fields. Harvest and first frost push house mice and deer mice in from the field edges at the same moment; spring moisture wakes carpenter ants and eastern subterranean termites along damp foundations; summer brings mosquitoes off the low ground and German roaches in the older multi-unit buildings.",
      "This page covers the whole county, not just Batavia. Whether you are in Le Roy, Oakfield, Bergen, or Pavilion, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Carpenter Ants, Termites, and the Older Housing Stock",
        "paras": [
          "Carpenter ants are the leading wood pest in Genesee County's older homes \u2014 they excavate damp wood rather than eat it, working sills, window frames, and porch wood softened by moisture. Eastern subterranean termites are the quieter second wood pest, following damp soil against stone and block foundations. Both reward an inspection: the two need different treatments, and guessing wrong wastes a season.",
          "If you are buying or selling in the county, ask about a wood-destroying-insect inspection when you call \u2014 VA and FHA loans commonly require one \u2014 and mention any mud tubes, discarded wings, or coarse sawdust you have seen so the inspector comes prepared."
        ]
      },
      {
        "heading": "Mice, Mosquitoes, and Seasonal Pressure Across the County",
        "paras": [
          "Mice are the county-wide fall complaint: fields and hedgerows support them all summer, and the first cold nights send them at the nearest warm structure. Mosquitoes are the summer complaint, breeding in the ditches, low fields, and standing water the flat plain holds after every rain. Roaches and bed bugs are the year-round indoor complaint, concentrated in the older rental and multi-unit stock.",
          "When you call, it helps to say which of these you have, where you have seen it, and whether the home is in town or out in the country \u2014 the dispatcher plans a different visit for an edge-of-field mouse problem than for an in-town roach problem. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Genesee County",
        "paras": [
          "We cover the whole county, including Batavia (the county seat), Le Roy, Oakfield, Bergen, and Pavilion. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Genesee County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Batavia?",
        "a": "Yes. This is the county-wide page. Batavia has its own city hub with more Batavia-specific detail, but we cover Le Roy, Oakfield, Bergen, Pavilion, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes \u2014 the company serving this county is licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Why are mice so bad in the fall here?",
        "a": "Harvest strips the fields and first frost arrives at the same time, so mice lose cover, food, and warmth all at once and move to structures. Sealing entry points and a monitored baiting program through winter is the durable fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Genesee County"
  },
  "livingston": {
    "name": "Livingston County",
    "slug": "livingston",
    "seat": "Geneseo",
    "seatSlug": "geneseo",
    "communities": [
      "Geneseo",
      "Dansville",
      "Avon",
      "Livonia",
      "Mount Morris",
      "Lima"
    ],
    "photo": "/images/livingston-county.webp",
    "metaTitle": "Pest Control in Livingston County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Livingston County, NY \u2014 bed bugs in rentals, carpenter ants, mice and mosquitoes across Geneseo and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Livingston County, NY",
    "heroSub": "County-wide pest control for Livingston County \u2014 from Geneseo, the county seat, through the Genesee River valley villages and the farm country around them. One call covers the whole county.",
    "overview": [
      "Livingston County runs down the Genesee River valley through some of New York's richest farm country, and its pest pattern follows two housing stocks. Geneseo, the county seat, is a college village whose older houses divided into student rentals turn over every semester \u2014 prime conditions for bed bugs and German roaches. Across the rest of the county, the pattern is older village homes and farmhouses with fieldstone basements and damp sills.",
      "The valley sets the calendar. River-valley moisture and spring runoff keep basements damp and carpenter ants active; first frost and harvest send house mice and deer mice in from the fields; summer humidity off the valley floor drives mosquitoes from May through October, and eastern subterranean termites work the damp soil lines of the older foundations year-round.",
      "This page covers the whole county, not just Geneseo. Whether you are in Dansville, Avon, Livonia, Mount Morris, or Lima, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Rentals, Bed Bugs, and Turnover in the Valley Villages",
        "paras": [
          "Every semester change moves students, mattresses, and second-hand furniture through the county's rental stock, and bed bugs and roaches ride along \u2014 they are hitchhikers, not a housekeeping verdict. Divided older houses let both pests move between units through wall voids and plumbing chases, so coordinated treatment of adjoining units, timed to turnover where possible, is what actually clears a building.",
          "Tenants: report sightings early and in writing \u2014 New York landlords generally carry the duty to keep rentals free of infestations. Landlords: ask about inspections between tenants, when units are empty and treatment is most effective."
        ]
      },
      {
        "heading": "Farmhouses, Mice, and Carpenter Ants Across the County",
        "paras": [
          "Outside the villages, the standing problems are mice and carpenter ants. Fields and hedgerows support mice all summer and send them into farmhouses at first frost; damp fieldstone basements soften the sills and window frames carpenter ants excavate. Eastern subterranean termites are the third, quieter wood pest \u2014 worth an inspection on any older home with a moisture history, and a standard part of buying or selling, particularly with VA and FHA loans.",
          "When you call, it helps to say which problem you have, where you have seen it, and whether the property is a rental, a village home, or a farmhouse \u2014 the dispatcher plans a different visit for each. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Livingston County",
        "paras": [
          "We cover the whole county, including Geneseo (the county seat), Dansville, Avon, Livonia, Mount Morris, and Lima. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Livingston County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Geneseo?",
        "a": "Yes. This is the county-wide page. Geneseo has its own city hub with more Geneseo-specific detail, but we cover Dansville, Avon, Livonia, Mount Morris, Lima, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes \u2014 the company serving this county is licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "I manage student rentals. Can you work around turnover?",
        "a": "Yes \u2014 inspections and treatment between tenants are a regular part of the work in Geneseo, and empty units make preparation and treatment most effective. Ask about turnover scheduling when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Livingston County"
  },
  "orleans": {
    "name": "Orleans County",
    "slug": "orleans",
    "seat": "Medina",
    "seatSlug": "medina",
    "communities": [
      "Medina",
      "Albion",
      "Holley",
      "Lyndonville",
      "Kendall"
    ],
    "photo": "/images/orleans-county.webp",
    "metaTitle": "Pest Control in Orleans County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Orleans County, NY \u2014 mice, carpenter ants, cluster flies and mosquitoes from Medina and Albion to the Lake Ontario shore. Licensed & insured. Call to ask about pricing and availability.",
    "h1": "Pest Control in Orleans County, NY",
    "heroSub": "Canal villages, orchard country, and a Lake Ontario shoreline \u2014 Orleans County pest control from Medina and Albion out to Holley, Lyndonville, and the lakeshore towns.",
    "overview": [
      "Orleans County runs from the Lake Ontario shore south across some of the flattest, wettest farm country in western New York, and the Erie Canal cuts through the middle of it. The canal villages \u2014 Medina, Albion, Holley \u2014 were built in the canal era, and their housing shows it: sandstone and brick foundations, deep cellars, and a century and a half of additions. Those deep, damp cellars and old foundations are where this county's pest problems start.",
      "The lake plain adds its own pressure. Orchard and farm country means field mice and deer mice working fence lines and outbuildings all summer, then pushing into farmhouses and village homes at the first frost. Low, wet ground along the lake and the canal ponds water after every rain, and mosquitoes own the still evenings from June on. In the villages, older rentals and multi-unit conversions carry the bed bug and roach calls.",
      "We work the whole county \u2014 Medina and Albion, the canal villages, the lakeshore around Lyndonville and Kendall, and the farm roads between them. Call the number on this page and tell us where you are and what you are seeing."
    ],
    "sections": [
      {
        "heading": "Deep Cellars, Sandstone, and Damp Wood",
        "paras": [
          "Medina is famous for its sandstone \u2014 whole streets of it \u2014 and sandstone and brick foundations behave differently from modern poured concrete: mortar joints soften and crack, cellars stay cool and damp, and sill wood sits close to grade. Carpenter ants work that damp sill wood, mice travel the mortar gaps, and cluster flies pack into the wall voids of canal-era homes every fall to overwinter.",
          "The treatment pattern here starts below grade: an inspection of the cellar, the sill line, and the foundation's mortar, then treatment matched to what is found and exclusion at the gaps. If your home predates the Civil War \u2014 and plenty in this county do \u2014 ask about a foundation-up inspection when you call."
        ]
      },
      {
        "heading": "Orchard Country Rodents and Lake-Plain Mosquitoes",
        "paras": [
          "Orleans County grows apples, and orchard country grows mice. Field mice and deer mice live the warm months in orchards, hedgerows, and barns, then move to houses in the fall \u2014 garages and feed rooms first, kitchens and attics after. A recurring programme of tamper-resistant bait stations, monitoring, and sealing is what keeps a farm-edge home clear through the winter.",
          "Mosquitoes are the summer complaint on the lake plain: canal pounds, drainage ditches, and low fields hold water all season. Yard barrier treatments plus larvicide in the water you cannot drain will not clear the county, but they make a yard sit-able again. Ask about a seasonal programme when you call."
        ]
      },
      {
        "heading": "Towns and Communities Served in Orleans County",
        "paras": [
          "We cover all of Orleans County, including Medina, Albion (the county seat), Holley, Lyndonville, and Kendall, and the farm country between them. If your hamlet is not named here, call anyway \u2014 we can confirm coverage for your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "My Medina home has a sandstone foundation. Does that change the treatment?",
        "a": "It changes the inspection more than the treatment. Sandstone and old brick foundations hide entry points in soft mortar and keep cellars damp, which drives carpenter ants and mice. We start with the foundation and sill line, treat what we find, and seal the gaps that matter."
      },
      {
        "q": "What are the flies that cover my sunny walls every fall?",
        "a": "Almost certainly cluster flies. They breed in fields over the summer, then gather on warm walls in the fall and work their way into wall voids and attics to overwinter, emerging on mild winter days. A fall exterior treatment timed before they move in is the effective fix."
      },
      {
        "q": "Do you cover the lakeshore towns like Lyndonville and Kendall?",
        "a": "Yes \u2014 the whole county, lakeshore included. Shore properties get extra mosquito and mouse pressure; tell us you are on the lake when you call so the visit is planned for it."
      },
      {
        "q": "Can you treat a barn or orchard building as well as the house?",
        "a": "Rodent programmes commonly cover the house and its outbuildings together, since the mice move between them. Describe the buildings when you call and we will scope the programme to the property."
      },
      {
        "q": "Are your technicians licensed and insured?",
        "a": "Yes. Our crews are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Orleans County"
  },
  "wyoming": {
    "name": "Wyoming County",
    "slug": "wyoming",
    "seat": "Warsaw",
    "seatSlug": "warsaw",
    "communities": [
      "Warsaw",
      "Perry",
      "Arcade",
      "Attica",
      "Castile"
    ],
    "photo": "/images/wyoming-county.webp",
    "metaTitle": "Pest Control in Wyoming County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Wyoming County, NY \u2014 mice, rats, flies and carpenter ants in dairy-country farmhouses and village homes across Warsaw and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Wyoming County, NY",
    "heroSub": "County-wide pest control for Wyoming County \u2014 New York's top dairy county \u2014 from Warsaw, the county seat, through the farm country to the Letchworth gorge country at its eastern edge. One call covers the whole county.",
    "overview": [
      "Wyoming County is New York's top dairy county, and that working landscape sets its pest pattern more than anywhere else in the region. Warsaw, the county seat, and the villages of Perry, Arcade, Attica, and Castile are ringed by dairy farms \u2014 barns, feed storage, and livestock that support mice, rats, and flies year-round \u2014 and the housing is the farmhouse and the older village home: 19th-century buildings with fieldstone basements and damp sills.",
      "The calendar runs on the farm year. Flies work the farmsteads all summer and cluster flies overwinter in farmhouse walls; harvest and first frost push field mice into houses in waves; spring moisture wakes carpenter ants in damp wood, and eastern subterranean termites follow the soil lines of older foundations. Our work is residential first \u2014 the house and its immediate surroundings \u2014 with the farm buildings as the pressure we plan around.",
      "This page covers the whole county, not just Warsaw. Whether you are in Perry, Arcade, Attica, or Castile, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Rodents: The Standing Problem of Dairy Country",
        "paras": [
          "In dairy country, rodents are not an occasional problem \u2014 they are a standing population in every barn, feed room, and field, testing the house all year and pouring in at first frost. Traps alone do not hold a farmhouse. What works is a recurring program: tamper-resistant bait stations where mice and rats actually travel, checked and refreshed on schedule, monitoring between visits, and serious exclusion work at the sill, bulkheads, and utility lines.",
          "Feed and seed storage, pet food, woodpiles, and clutter against the foundation all feed the problem. When you call, tell us where the house sits relative to the barns and feed storage \u2014 the dispatcher plans a different program for a farmhouse in the middle of a working farm than for a village home."
        ]
      },
      {
        "heading": "Flies, Carpenter Ants, and Termites Across the County",
        "paras": [
          "Flies are the summer complaint around farmsteads, and cluster flies are the winter one \u2014 they breed in fields and pastures, then overwinter in wall voids and attics, emerging on warm days for months. Carpenter ants are the structural complaint in older homes, excavating wood softened by fieldstone-basement moisture, and eastern subterranean termites are the quiet third wood pest, worth an inspection on any older home \u2014 and a standard part of buying or selling, particularly with VA and FHA loans.",
          "Ask about products, pets, livestock, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Wyoming County",
        "paras": [
          "We cover the whole county, including Warsaw (the county seat), Perry, Arcade, Attica, and Castile. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Wyoming County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Warsaw?",
        "a": "Yes. This is the county-wide page. Warsaw has its own city hub with more Warsaw-specific detail, but we cover Perry, Arcade, Attica, Castile, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes \u2014 the company serving this county is licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Do you treat barns, or just houses?",
        "a": "Our focus is the home \u2014 the farmhouse, its basement, and the yard around it. Farm buildings are part of the picture when they are driving the house\u2019s mouse, rat, or fly problem, and we will talk honestly about scope when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, livestock nearby, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Wyoming County"
  },
  "allegany": {
    "name": "Allegany County",
    "slug": "allegany",
    "seat": "Wellsville",
    "seatSlug": "wellsville",
    "communities": [
      "Wellsville",
      "Belmont",
      "Alfred",
      "Bolivar",
      "Cuba"
    ],
    "photo": "/images/allegany-county.webp",
    "metaTitle": "Pest Control in Allegany County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Allegany County, NY \u2014 deer mice, carpenter ants, cluster flies and mosquitoes in hill-country homes across Wellsville and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Allegany County, NY",
    "heroSub": "County-wide pest control for Allegany County \u2014 from Wellsville, its largest village, and Belmont, the county seat, through the hill country at the headwaters of the Genesee River. One call covers the whole county.",
    "overview": [
      "Allegany County is hill country \u2014 the Genesee River gathers its headwater creeks here and runs north through wooded ridges and small villages. Wellsville is the county's largest village, Belmont its seat, and the housing stock across the county runs older: 19th- and early-20th-century homes with stone and block foundations, many built into hillsides, with woods and brush close behind the back door.",
      "That setting drives the pest pattern. The woods supply deer mice, cluster flies, and carpenter ants in constant numbers, and first frost sends them at the nearest warm structure. Hillside drainage keeps basements damp and sill wood soft for carpenter ants and eastern subterranean termites. And the county's rentals \u2014 including student housing in Alfred \u2014 turn over on the college calendar, moving bed bugs and roaches between units.",
      "This page covers the whole county. Whether you are in Wellsville, Belmont, Alfred, Bolivar, or Cuba, call the number on this page \u2014 we cover the whole county."
    ],
    "sections": [
      {
        "heading": "Woods-Edge Rodents and Cluster Flies",
        "paras": [
          "Deer mice are the signature rodent of Allegany County \u2014 a woods-edge animal that lives in the brush and timber around hill-country homes and moves to warmth at first frost, needing only a quarter-inch gap at the sill, bulkhead, or utility line. The durable fix is a recurring program: monitored bait stations where mice travel, plus exclusion work that actually closes the gaps. Cluster flies run the same woods-to-house route each fall, overwintering in wall voids and attics and emerging on warm winter days.",
          "Rats are the second rodent, working older foundations, outbuildings, and feed storage. When you call, tell us where your home sits \u2014 valley floor, hillside, or woods edge \u2014 because the pressure and the program differ."
        ]
      },
      {
        "heading": "Carpenter Ants, Termites, and Rental Turnover",
        "paras": [
          "Carpenter ants are the leading wood pest in the county's older homes, excavating wood softened by hillside runoff and damp basements, with parent colonies often in the stumps and dead timber of the surrounding woods. Eastern subterranean termites are the quieter second wood pest \u2014 worth an inspection on any older home with a moisture history, and a standard part of buying or selling, particularly with VA and FHA loans.",
          "Bed bugs and German roaches are the rental complaint, riding the college-calendar turnover in Alfred and the moves between the county's older divided houses. Coordinated treatment across adjoining units, timed to turnover where possible, is what clears a building. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      },
      {
        "heading": "Towns and Communities Served in Allegany County",
        "paras": [
          "We cover the whole county, including Wellsville, Belmont (the county seat), Alfred, Bolivar, and Cuba. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Allegany County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Wellsville?",
        "a": "Yes. This is the county-wide page. Wellsville has its own city hub with more Wellsville-specific detail, but we cover Belmont, Alfred, Bolivar, Cuba, and the rest of the county too."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes \u2014 the company serving this county is licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators. Ask about licensing when you call."
      },
      {
        "q": "Why do I get so many slow flies all winter?",
        "a": "Those are cluster flies. They breed in fields and woods-edge ground, then overwinter in wall voids and attics of nearby homes, emerging on warm days all winter. A fall exterior treatment timed before they move in is the effective fix."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Allegany County"
  },
  "steuben": {
    "name": "Steuben County",
    "slug": "steuben",
    "seat": "Corning",
    "seatSlug": "corning",
    "communities": [
      "Corning",
      "Bath",
      "Hornell",
      "Painted Post",
      "Hammondsport"
    ],
    "photo": "/images/steuben-county.webp",
    "metaTitle": "Pest Control in Steuben County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Steuben County, NY \u2014 carpenter ants, termites, rodents, mosquitoes and more across Corning, Bath, Hornell and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Steuben County, NY",
    "heroSub": "County-wide pest control for Steuben County \u2014 from Corning and Painted Post in the Chemung River valley to Bath, Hornell, and Hammondsport on Keuka Lake. Our local crew covers the whole county.",
    "overview": [
      "Steuben County's pest pattern starts with its housing: older homes in Corning, Bath, and Hornell, farmhouses out in the country, and seasonal places around Hammondsport on Keuka Lake. Stone and fieldstone foundations, balloon-frame walls, and damp valley basements give mice, carpenter ants, and roaches the run of older buildings across the county.",
      "The Chemung River valley and the county's creeks keep moisture close. Spring high water and humid summers wake up carpenter ants and eastern subterranean termites in wet wood and damp soil lines, while river flats and low ground breed mosquitoes from May through October. At the other end of the year, the first frost sends house mice and deer mice in from fields and wooded hillsides all over the county.",
      "This page covers the whole county, not just Corning. Whether you are in Bath, Hornell, Painted Post, or Hammondsport, call the number on this page \u2014 we cover the whole county, and our technicians are licensed and insured."
    ],
    "sections": [
      {
        "heading": "Carpenter Ants and Termites in Older County Homes",
        "paras": [
          "Carpenter ants are the county's major wood pest: they excavate wood softened by moisture \u2014 porch columns, window frames, sill plates over damp foundations \u2014 and a nest can work for years before frass or evening ant trails give it away. Eastern subterranean termites are quieter still, feeding from soil colonies where wood meets damp ground at older foundations and outbuildings.",
          "If you are buying or selling in Steuben County, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline. If you already own, mention mud tubes on the foundation, soft or hollow-sounding wood, sawdust piles, and any moisture problem near the foundation when you call."
        ]
      },
      {
        "heading": "Rodents, Mosquitoes, and Seasonal Homes Across the County",
        "paras": [
          "Rodents are the county-wide winter complaint: mice move into homes, barns, and seasonal places at first frost, and a lake house or camp that sits empty is an open invitation \u2014 ask about a recurring baiting, monitoring, and exclusion program rather than a one-off visit. Mosquitoes are the summer complaint, worst along the river, the creeks, and the Keuka Lake shore.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the place is lived in year-round or seasonal \u2014 the dispatcher plans a different visit for a Corning carpenter ant problem than for mice in a Hammondsport lake house. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Steuben County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your area before any work starts. Our pest control work is performed by a licensed and insured local company."
      },
      {
        "q": "Does this page apply outside Corning?",
        "a": "Yes. This is the county-wide page. Corning has its own city hub with more Corning-specific detail, but we cover Bath, Hornell, Painted Post, Hammondsport, and the rest of the county too."
      },
      {
        "q": "I am buying a home in Steuben County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call, and mention the closing timeline so the dispatcher can plan around it. Many lenders, VA and FHA loans in particular, ask for one."
      },
      {
        "q": "Can you look after a seasonal home on Keuka Lake?",
        "a": "Yes \u2014 seasonal homes around Hammondsport are some of the most rodent-prone properties in the county because they sit empty. Ask about a recurring monitoring and exclusion program when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and property. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Steuben County"
  },
  "oswego": {
    "name": "Oswego County",
    "slug": "oswego",
    "seat": "Oswego",
    "seatSlug": "oswego",
    "communities": [
      "Oswego",
      "Fulton",
      "Mexico",
      "Pulaski",
      "Phoenix",
      "Central Square"
    ],
    "photo": "/images/oswego-county.webp",
    "metaTitle": "Pest Control in Oswego County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Oswego County, NY \u2014 bed bugs, rodents, carpenter ants, roaches and mosquitoes across Oswego, Fulton, Pulaski and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Oswego County, NY",
    "heroSub": "County-wide pest control for Oswego County \u2014 from the Lake Ontario shore at Oswego and Pulaski down through Fulton, Mexico, and Central Square. Our local crew covers the whole county.",
    "overview": [
      "Oswego County sits in one of the heaviest lake-effect snow belts in the country, and that climate shapes its pest problems. Months of snow against foundations, meltwater at every thaw, and damp basements as a way of life give carpenter ants and eastern subterranean termites the wet wood and soil lines they need, from Oswego and Fulton out to Mexico and Phoenix.",
      "The county's housing is mostly older \u2014 port-city and mill-town homes in Oswego and Fulton, farmhouses and village homes in the countryside, and a large stock of rentals, including student rentals near the college on the lake in Oswego. Older multi-unit buildings and constant rental turnover make bed bugs and German roaches a county-wide concern, not just a city one.",
      "This page covers the whole county, not just Oswego. Whether you are in Fulton, Mexico, Pulaski, Phoenix, or Central Square, call the number on this page \u2014 we cover the whole county, and our technicians are licensed and insured."
    ],
    "sections": [
      {
        "heading": "Lake Effect, Damp Foundations, and Wood Pests",
        "paras": [
          "Snow load and spring melt are the county's pest engine. Wet soil against stone and block foundations feeds eastern subterranean termites, and wood softened by meltwater is where carpenter ants \u2014 the bigger wood pest in most county homes \u2014 excavate their nests. Spring swarmers, mud tubes, and piles of coarse sawdust are the signs to mention when you call.",
          "If you are buying or selling in Oswego County, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline. Annual inspections are worth asking about for any older home with a moisture history, which on the lake shore is most of them."
        ]
      },
      {
        "heading": "Mice All Winter, Bed Bugs at Turnover, Mosquitoes All Summer",
        "paras": [
          "Cold arrives early here and stays, so house mice and deer mice move indoors sooner and stay active longer than almost anywhere else in New York \u2014 a recurring baiting, monitoring, and exclusion program is the fix that holds. Bed bugs follow the rental cycle, worst at student and tenant turnover. Mosquitoes follow the water: the lake shore, the Oswego River, and standing water after melt and summer storms keep them biting May through October.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the property is a home, a rental, or a seasonal place \u2014 the dispatcher plans a different visit for a Fulton mouse problem than for bed bugs in an Oswego rental. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Oswego County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your area before any work starts. Our pest control work is performed by a licensed and insured local company."
      },
      {
        "q": "Does this page apply outside the city of Oswego?",
        "a": "Yes. This is the county-wide page. Oswego has its own city hub with more city-specific detail, but we cover Fulton, Mexico, Pulaski, Phoenix, Central Square, and the rest of the county too."
      },
      {
        "q": "Why do mice seem worse here than further south?",
        "a": "The lake-effect winter is longer and colder, so mice move in earlier at first frost and stay indoors for more of the year. Sealing entry points in the fall and monitoring through winter is what keeps them out."
      },
      {
        "q": "I am a landlord. Can you inspect rentals between tenants?",
        "a": "Yes \u2014 turnover is the cheapest point to catch bed bugs and roaches, before the next tenant moves in. Ask about scheduling around your lease calendar when you call."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and property. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Oswego County"
  },
  "madison": {
    "name": "Madison County",
    "slug": "madison",
    "seat": "Oneida",
    "seatSlug": "oneida",
    "communities": [
      "Oneida",
      "Canastota",
      "Chittenango",
      "Cazenovia",
      "Hamilton",
      "Morrisville"
    ],
    "photo": "/images/madison-county.webp",
    "metaTitle": "Pest Control in Madison County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Madison County, NY \u2014 mice, carpenter ants, termites, roaches and mosquitoes across Oneida, Canastota, Cazenovia and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Madison County, NY",
    "heroSub": "County-wide pest control for Madison County \u2014 from Oneida, the county\u2019s largest community, out to Canastota, Chittenango, Cazenovia, Hamilton, and Morrisville. Our local crew covers the whole county.",
    "overview": [
      "Madison County is farm country between Syracuse and Utica, and its pest pattern follows the land: homes in Oneida, Canastota, and Chittenango back onto fields, hedgerows, and farm outbuildings, so deer mice, carpenter ants, and wasps are in steady supply. The county's housing is largely older, with stone and block foundations and the wall voids that give mice and roaches protected routes indoors.",
      "The seasons drive it. Spring moisture wakes up carpenter ants and eastern subterranean termites in damp wood and soil lines; humid central New York summers bring mosquitoes off the creeks and low ground; and harvest and first frost together send field mice looking for winter quarters in homes, barns, and garages across the county.",
      "This page covers the whole county. Whether you are in Oneida, Canastota, Chittenango, Cazenovia, Hamilton, or Morrisville, call the number on this page \u2014 we cover the whole county, and our technicians are licensed and insured."
    ],
    "sections": [
      {
        "heading": "Mice From the Fields, Ants in the Woodwork",
        "paras": [
          "Rodents are the county's signature pest problem. House mice and deer mice live in the fields and outbuildings all summer, then move into homes at first frost through gaps at the sill and around utilities \u2014 older Madison County foundations offer plenty. A recurring program of baiting, monitoring, and exclusion, not a one-off trapping visit, is what ends the yearly cycle.",
          "Carpenter ants run a close second, excavating wood softened by moisture in porches, window frames, and older outbuildings, with eastern subterranean termites working the damp soil lines of older foundations. If you are buying or selling in the county, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline."
        ]
      },
      {
        "heading": "Roaches, Bed Bugs, and Mosquitoes Across the County",
        "paras": [
          "German roaches and bed bugs concentrate where the housing is oldest and densest \u2014 Oneida's rentals and multi-unit buildings \u2014 and both spread unit to unit if only one apartment is treated. Mosquitoes are the county-wide summer complaint, breeding in creeks, ditches, and any standing water on larger rural lots.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the property is a home, a rental, or a farm property \u2014 the dispatcher plans a different visit for mice in a Morrisville farmhouse than for roaches in a Oneida apartment. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Madison County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your area before any work starts. Our pest control work is performed by a licensed and insured local company."
      },
      {
        "q": "Is Oneida really in Madison County?",
        "a": "Yes \u2014 despite the name, the city of Oneida is in Madison County, not Oneida County. Oneida has its own city hub with more city-specific detail, and we cover Canastota, Chittenango, Cazenovia, Hamilton, Morrisville, and the rest of the county too."
      },
      {
        "q": "Why do I get mice every single fall?",
        "a": "Farm country keeps a large outdoor mouse population, and first frost moves it indoors. If the entry points stay open, a new population arrives every year. Sealing plus a monitored program is the combination that breaks the cycle."
      },
      {
        "q": "I am buying a home in Madison County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call, and mention the closing timeline so the dispatcher can plan around it. Many lenders, VA and FHA loans in particular, ask for one."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and property. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Madison County"
  },
  "tioga": {
    "name": "Tioga County",
    "slug": "tioga",
    "seat": "Owego",
    "seatSlug": "owego",
    "communities": [
      "Owego",
      "Waverly",
      "Apalachin",
      "Candor",
      "Newark Valley"
    ],
    "photo": "/images/tioga-county.webp",
    "metaTitle": "Pest Control in Tioga County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Tioga County, NY \u2014 rodents, carpenter ants, termites and river mosquitoes across Owego, Waverly, Apalachin and the whole county. Call to ask about licensing, pricing, and availability.",
    "h1": "Pest Control in Tioga County, NY",
    "heroSub": "County-wide pest control for Tioga County \u2014 from Owego and Apalachin on the Susquehanna to Waverly at the Pennsylvania line, Candor, and Newark Valley. Our local crew covers the whole county.",
    "overview": [
      "Tioga County runs along the Susquehanna River and the Pennsylvania line, and the river shapes its pest problems. Owego, the county seat, is a historic village of older homes with fieldstone foundations; Waverly, at the state line, is the county's other centre; and Apalachin, Candor, and Newark Valley carry the same mix of older village homes, farmhouses, and countryside properties.",
      "River moisture is the constant. Spring high water and valley humidity keep basements damp and wood soft \u2014 carpenter ant and eastern subterranean termite conditions \u2014 while the river flats and creek bottoms breed mosquitoes all summer. Around it all, fields and wooded hillsides supply the deer mice that move into county homes at first frost.",
      "This page covers the whole county, not just Owego. Whether you are in Waverly, Apalachin, Candor, or Newark Valley, call the number on this page \u2014 we cover the whole county, and our technicians are licensed and insured."
    ],
    "sections": [
      {
        "heading": "River Moisture, Fieldstone Foundations, and Wood Pests",
        "paras": [
          "Fieldstone basements in the county's 19th-century homes pass moisture by design, and the Susquehanna valley water table keeps them damp. Damp sill plates and porch wood are where carpenter ants excavate, and damp soil against older foundations is where eastern subterranean termites feed. Frass piles, evening ant trails, mud tubes, and spring swarmers are the signs to mention when you call.",
          "If you are buying or selling in Tioga County, ask about a wood-destroying-insect inspection when you call, and mention your closing timeline and any flooding history \u2014 past high water leaves the lasting moisture both pests look for."
        ]
      },
      {
        "heading": "Rodents and Mosquitoes Across the County",
        "paras": [
          "Mice are the county-wide winter complaint: house mice and deer mice move in from fields and hillsides at first frost, and the gaps in older fieldstone and block foundations let them. A recurring baiting, monitoring, and exclusion program is the fix that holds, in Owego's village homes and on rural properties alike. Mosquitoes are the summer complaint, worst along the river and its creeks.",
          "When you call, it helps to say which pest you have, where you have seen it, and whether the home is in a village or out in the country \u2014 the dispatcher plans a different visit for a Waverly basement roach problem than for mice in a Candor farmhouse. Ask about products, pets, and re-entry when you call, and about pricing and availability."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Tioga County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your area before any work starts. Our pest control work is performed by a licensed and insured local company."
      },
      {
        "q": "Does this page apply outside Owego?",
        "a": "Yes. This is the county-wide page. Owego has its own city hub with more Owego-specific detail, but we cover Waverly, Apalachin, Candor, Newark Valley, and the rest of the county too."
      },
      {
        "q": "Does the river really affect pests in my home?",
        "a": "Yes. River-valley moisture keeps basements damp and wood soft, which drives carpenter ants, termites, and basement roaches \u2014 and the flats breed mosquitoes. Homes near the river and its creeks usually need the moisture side of the problem addressed along with treatment."
      },
      {
        "q": "I am buying a home in Tioga County. What about a termite inspection?",
        "a": "Ask us about a wood-destroying-insect inspection when you call, and mention the closing timeline so the dispatcher can plan around it. Many lenders, VA and FHA loans in particular, ask for one."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and property. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Tioga County"
  },
  "monroe": {
    "name": "Monroe County",
    "slug": "monroe",
    "seat": "Rochester",
    "seatSlug": "rochester",
    "communities": [
      "Rochester",
      "Greece",
      "Irondequoit",
      "Henrietta",
      "Penfield",
      "Webster",
      "Fairport",
      "Brighton",
      "Pittsford",
      "Chili"
    ],
    "photo": "/images/monroe-county.webp",
    "metaTitle": "Pest Control in Monroe County, NY | The Local Pest Pro",
    "metaDesc": "Pest control in Monroe County, NY \u2014 bed bugs, roaches, rodents, carpenter ants and mosquitoes across Rochester and its suburbs. Licensed & insured. Call to ask about pricing and availability.",
    "h1": "Pest Control in Monroe County, NY",
    "heroSub": "County-wide pest control for Monroe County \u2014 from Rochester's pre-war streets to the suburbs around Lake Ontario. One call connects you with the crew serving this county.",
    "overview": [
      "Monroe County pairs an older industrial city with a ring of post-war suburbs, and the pest problems split the same way. In Rochester, balloon-frame houses, stone foundations, and older multi-unit buildings produce bed bugs, German roaches, mice, and Norway rats. In Greece, Irondequoit, Henrietta, and the other towns, the calls run to attic mice, carpenter ants in damp wood, wasps, and mosquitoes off the lake plain and the Genesee River.",
      "Lake Ontario sets the weather: lake-effect snow, freeze-thaw cycles that crack foundations and open rooflines, and humid summers. The first frost sends mice looking for a way in; the spring thaw wakes carpenter ants and termites at the soil line. Pest work in this county runs on that calendar, and a recurring plan timed to it beats one emergency at a time.",
      "This page covers the whole county, not just Rochester. Whether you are in Webster, Fairport, Brighton, or out in Chili, call the number on this page \u2014 we cover all of Monroe County."
    ],
    "sections": [
      {
        "heading": "Bed Bugs and Roaches in the County's Older Buildings",
        "paras": [
          "Monroe County's older apartment buildings are where bed bugs and German roaches do their spreading \u2014 unit to unit through wall voids and plumbing chases, building to building on furniture and luggage. Both pests punish delay: a one-unit problem becomes a building problem in a season. Coordinated treatment of affected and adjoining units, with preparation and follow-up verification, is the approach that holds.",
          "If you are a tenant, report signs early and in writing \u2014 New York landlords generally carry the duty to keep rentals free of infestations. If you are a landlord or property manager, ask about a building plan when you call; it is almost always cheaper than chasing unit-by-unit complaints."
        ]
      },
      {
        "heading": "Mice, Rats, and Carpenter Ants Across the Suburbs",
        "paras": [
          "In the towns, the program work is mice and carpenter ants. House mice and deer mice pour into homes at the first frost through gaps at the sill and garage corners, and a recurring baiting, monitoring, and sealing program is what ends the annual cycle. Carpenter ants excavate the damp wood that lake-effect moisture produces \u2014 window frames, porch columns, sill plates \u2014 and the fix starts with the nest and the moisture, not the trail.",
          "When you call, say what you are seeing and where \u2014 droppings, wings on a sill, scratching in a wall, sawdust below a window. The dispatcher plans a different visit for a mouse problem than for a bed bug problem, and preparation differs too. Ask about pricing and availability when you call."
        ]
      },
      {
        "heading": "Towns and Communities Served in Monroe County",
        "paras": [
          "The crew serving Monroe County covers the whole county, including Rochester (the county seat), Greece, Irondequoit, Henrietta, Penfield, Webster, Fairport, Brighton, Pittsford, and Chili. If your town is not listed, call anyway \u2014 we can confirm whether we cover your address."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Who will do the work in Monroe County?",
        "a": "Call us and tell us about the job \u2014 we will confirm the local crew for your county before any work starts."
      },
      {
        "q": "Does this page apply outside Rochester?",
        "a": "Yes. This is the county-wide page. Rochester has its own city hub with more city-specific detail, but we cover Greece, Irondequoit, Henrietta, Penfield, Webster, Fairport, and the rest of the county too."
      },
      {
        "q": "Why do mice come back every fall?",
        "a": "The entry points are still there. Mice reuse the same gaps at the sill, around pipes, and at garage corners each year. Sealing those points plus monitored bait stations through the season is what breaks the cycle."
      },
      {
        "q": "Are treatments safe for kids and pets?",
        "a": "Products and methods vary by pest and by home. Ask us which products we use, about pets and children, and about any re-entry interval after an application."
      },
      {
        "q": "Are you licensed and insured?",
        "a": "Yes. Our crews are licensed and insured, and New York requires pest control businesses to be registered with the Department of Environmental Conservation with treatments applied by certified applicators."
      }
    ],
    "finalCtaHeading": "Get Pest Control in Monroe County"
  }
};

module.exports = { GEORGIA_COUNTIES, NEW_YORK_COUNTIES };
