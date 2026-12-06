'use strict';

// ── New York state hub + state pest pages + city registry ────────────────────
// Added 2026-12-06 for the ENVOREX Pest Control territory: 23 upstate counties
// (portal assignment is by county; pages render the county contractor through
// lib/contractor.js and fall back to the shared (844) line until activation).
// Kept in its own module so data/states.js stays readable; states.js requires
// this file and registers NEW_YORK in STATES. City content lives in
// data/cities/<city>-ny.js, county pages in data/counties.js
// (NEW_YORK_COUNTIES, attached in server.js exactly like Georgia's).
// Facts: eastern subterranean termites only in NY; carpenter ants are a major
// NY wood pest; pest control businesses must be registered with the NYS DEC
// and treatments applied by certified applicators; NPMA-33 is the standard
// wood-destroying-insect inspection form for VA/FHA loans.

const buffaloNy = require('./cities/buffalo-ny');
const rochesterNy = require('./cities/rochester-ny');
const syracuseNy = require('./cities/syracuse-ny');
const uticaNy = require('./cities/utica-ny');
const binghamtonNy = require('./cities/binghamton-ny');
const elmiraNy = require('./cities/elmira-ny');
const ithacaNy = require('./cities/ithaca-ny');
const auburnNy = require('./cities/auburn-ny');
const cortlandNy = require('./cities/cortland-ny');
const genevaNy = require('./cities/geneva-ny');
const pennYanNy = require('./cities/penn-yan-ny');
const senecaFallsNy = require('./cities/seneca-falls-ny');
const newarkNy = require('./cities/newark-ny');
const watkinsGlenNy = require('./cities/watkins-glen-ny');
const bataviaNy = require('./cities/batavia-ny');
const geneseoNy = require('./cities/geneseo-ny');
const medinaNy = require('./cities/medina-ny');
const warsawNy = require('./cities/warsaw-ny');
const wellsvilleNy = require('./cities/wellsville-ny');
const corningNy = require('./cities/corning-ny');
const oswegoNy = require('./cities/oswego-ny');
const oneidaNy = require('./cities/oneida-ny');
const owegoNy = require('./cities/owego-ny');

const NEW_YORK = {
  name: 'New York',
  slug: 'new-york',
  abbr: 'NY',

  metaTitle: 'Pest Control in New York | Upstate Exterminators Near You',
  metaDesc: "Pest control across upstate New York — bed bugs, roaches, rodents, carpenter ants, termites and mosquitoes from Buffalo to the Finger Lakes and the Southern Tier. Licensed & insured local crews. Call to ask about pricing and availability.",

  heroSub: "Upstate New York runs pests on a hard calendar: mice and rats push in at the first frost, carpenter ants and termites wake with the spring thaw, and bed bugs, roaches, and mosquitoes own the summer. Connect with a licensed, insured local crew that works your county.",

  overview: [
    "New York's pest pressure is a tale of two housings. The metros — Buffalo, Rochester, Syracuse, Utica — are pre-war cities full of balloon-frame walls, stone foundations, and older multi-unit buildings, which means bed bugs, German roaches, mice, and Norway rats. The Finger Lakes and Southern Tier add 19th-century farmhouses with fieldstone basements, lake houses that sit empty all winter, and farm country where rodents work barns and homes alike.",
    "The weather drives the calendar. Lake-effect snow and freeze-thaw cycles crack foundations and pry open rooflines, handing pests their entry points. Spring thaw brings carpenter ants into damp wood and subterranean termites to the soil line. Summer brings mosquitoes off the lakes and wetlands, and the first cold night of fall sends every mouse in the county looking for a way into your walls.",
    "Coverage on this site follows the counties where a local contractor actually works — 23 upstate counties from Erie and Monroe in the west through the Finger Lakes to the Southern Tier. Pick your county or city below, or call and tell us where you are and what you are seeing.",
  ],

  regulationNote:
    "Pest control in New York is regulated by the <strong>New York State Department of Environmental Conservation</strong>: businesses must be registered with the DEC and pesticide treatments applied by certified applicators. Our New York crews are licensed and insured — ask about licensing when you call.",

  pests: [
    {
      emoji: '🐛',
      name: 'Termite Treatment',
      href: '/termite-control/',
      blurb: "Eastern subterranean termites work damp soil lines across upstate New York. Inspections, liquid barriers, and bait stations protect older foundations and farmhouses.",
    },
    {
      emoji: '🛏️',
      name: 'Bed Bug Treatment',
      href: '/bed-bug-treatment/',
      blurb: "Bed bugs spread through upstate New York's older multi-unit buildings, college rentals, and hotels. Inspection, preparation, treatment, and verification — room by room.",
    },
    {
      emoji: '🪳',
      name: 'Cockroach Control',
      href: '/cockroach-control/',
      blurb: "German roaches breed fast in New York kitchens and apartment buildings; American roaches come up from damp basements. Species-first treatment with gel baiting, not foggers.",
    },
    {
      emoji: '🦟',
      name: 'Mosquito Control',
      href: '/mosquito-control/',
      blurb: "Lakes, rivers, and wetlands give New York a May-to-October mosquito season. Yard barrier treatments and standing-water larvicide make outdoor space usable.",
    },
    {
      emoji: '🐀',
      name: 'Rodent Control',
      href: '/rodent-control/',
      blurb: "House mice, deer mice, and Norway rats push indoors at the first frost. A recurring program of baiting, monitoring, and sealing entry points keeps them out.",
    },
    {
      emoji: '🐌',
      name: 'General Pest Control',
      href: '/pest-control/',
      blurb: "One recurring plan covers carpenter ants, spiders, wasps, silverfish, cluster flies, and the rest of the upstate rotation — ahead of each pest's season.",
    },
  ],

  pestPages: {
    'termite-control': {
      metaTitle: 'New York Termite Treatment | Inspection & Control',
      metaDesc: "Termite treatment in New York — eastern subterranean termite inspections, liquid barriers and bait systems for upstate homes. Call to ask about pricing and availability.",
      h1: 'Termite Treatment in New York',
      breadcrumbName: 'Termite Treatment',
      heroSub: "Eastern subterranean termites are established across upstate New York — slower than in the South, but feeding year-round below the frost line wherever soil stays damp against a foundation. Older homes and farmhouses are the usual targets.",
      sections: [
        {
          heading: 'Where New York Termites Do Their Damage',
          paras: [
            "Termites in New York follow moisture: snowmelt against stone and block foundations, leaking gutters soaking the soil line, wood-to-soil contact at porches, Bilco doors, and old additions. The state's older housing stock — much of it built before treated lumber and modern barriers — gives colonies decades of undisturbed access once they find a way in.",
            "Spring swarmers are the usual first sign: winged termites emerging on a warm day after rain, or their discarded wings on a windowsill. Mud tubes on foundation walls and hollow-sounding sill wood are the other warnings. Because colonies work out of sight, a professional inspection is the only reliable check.",
          ],
        },
        {
          heading: 'Treatment and Inspections',
          paras: [
            "Treatment is matched to the foundation after inspection — liquid soil barriers for most homes, bait systems where trenching is impractical or monitoring is the priority, and annual inspections for homes with any moisture history. If you are buying or selling, wood-destroying-insect inspections are routinely required on VA and FHA loans and documented on the standard NPMA-33 form.",
          ],
        },
      ],
      faqs: [
        { q: 'Are termites common in New York?', a: "Common enough to take seriously. Eastern subterranean termites are established statewide, with pressure highest in warmer, wetter areas and in older homes with damp foundations. They are slower than southern colonies but just as destructive given time." },
        { q: 'Does New York have Formosan termites?', a: "No. The Formosan termite is a southern species and is not established in New York. New York termite work is about the eastern subterranean termite." },
        { q: 'Do I need a termite inspection to buy a home in New York?', a: "Many lenders — VA and FHA loans especially — require a wood-destroying-insect inspection on the NPMA-33 form. Even without a lender requirement, an inspection is inexpensive protection on an older upstate home." },
      ],
      finalCtaHeading: 'Get Termite Help in New York',
    },

    'bed-bug-treatment': {
      metaTitle: 'New York Bed Bug Treatment | Exterminators',
      metaDesc: "Bed bug treatment across upstate New York — inspection, preparation, targeted treatment and verification for homes, apartments, rentals and hotels. Call to ask about pricing and availability.",
      h1: 'Bed Bug Treatment in New York',
      breadcrumbName: 'Bed Bug Treatment',
      heroSub: "Bed bugs move through New York's older apartment buildings, college rentals, and hotels, travelling between units through wall voids and shared spaces. Finding them early — and treating the right rooms — is what ends an infestation.",
      sections: [
        {
          heading: 'Why Bed Bugs Spread in Upstate Buildings',
          paras: [
            "Upstate New York's housing is old, dense in the metros, and full of student and workforce rentals with constant turnover — exactly the conditions bed bugs exploit. They hitchhike on luggage, furniture, and clothing, hide in seams and baseboards, and can wait months between blood meals, so a vacant unit is not a cured unit.",
            "In multi-unit buildings, a single infested apartment can seed the units beside, above, and below it through pipe and wiring chases. That is why coordinated treatment — inspecting adjoining units, not just the one that complained — is the standard that works.",
          ],
        },
        {
          heading: 'How Treatment Works',
          paras: [
            "A proper program starts with an inspection to map which rooms are involved, then a preparation checklist for the occupants, then targeted treatment of harbourages — heat, residual applications, or both — with encasements and monitoring, and a follow-up verification visit because eggs hatch after many treatments. Ask about preparation and pricing when you call.",
          ],
        },
      ],
      faqs: [
        { q: 'Who pays for bed bug treatment in a New York rental?', a: "New York landlords generally carry the duty to keep rental housing free of infestations, and several upstate cities have their own rules. Tenants should report signs promptly and in writing; landlords should treat early, while the problem is still one or two units." },
        { q: 'Can I get rid of bed bugs myself?', a: "Store-bought sprays and foggers usually scatter bed bugs into new hiding spots and neighbouring rooms, making professional treatment harder. Preparation and targeted professional treatment is the reliable route." },
        { q: 'How many visits does it take?', a: "Most cases need at least two visits — treatment plus a verification follow-up — because eggs survive and hatch on their own schedule. Multi-unit infestations take coordinated visits across the affected units." },
      ],
      finalCtaHeading: 'Get Bed Bug Help in New York',
    },

    'cockroach-control': {
      metaTitle: 'New York Cockroach Control | German Roach Treatment',
      metaDesc: "Cockroach control in New York — German roach programs for kitchens, apartments and food businesses, plus basement roach treatment for upstate homes. Call to ask about pricing and availability.",
      h1: 'Cockroach Control in New York',
      breadcrumbName: 'Cockroach Control',
      heroSub: "German roaches are the breeding emergency in New York kitchens and apartment buildings; big American roaches are the basement wanderers in older homes. Different species, different treatments — and foggers make the German kind worse.",
      sections: [
        {
          heading: 'The Roaches New Yorkers Actually Get',
          paras: [
            "German cockroaches live indoors year-round, breeding fast anywhere warm and wet near food — kitchens, bathrooms, break rooms, and restaurants. In upstate New York's older multi-unit buildings they spread between units along plumbing and wiring, which is why one tenant's problem becomes the building's problem.",
            "American cockroaches — the big ones — live in damp basements, floor drains, and sewers and wander up, especially in older homes and after heavy rain. Brown-banded roaches turn up in furnished rooms and electronics. Identifying the species is the first step, because each is treated where it actually lives.",
          ],
        },
        {
          heading: 'Treatment That Matches the Species',
          paras: [
            "German roach programs are built on gel baiting in cracks and harbourages, growth regulators to break breeding, vacuuming to remove egg cases, and follow-up monitoring. Basement roach work targets drains, utility areas, and the perimeter, plus the moisture and entry points feeding them. In multi-unit buildings, coordinated treatment of adjoining units is what makes results hold.",
          ],
        },
      ],
      faqs: [
        { q: 'Why do roaches keep coming back after I spray?', a: "German roaches hide where spray cannot reach, many are resistant to common sprays, and spraying can scatter them deeper into walls. Bait-based programs work because roaches carry the bait back to the harborage — that, plus follow-up monitoring, is the standard fix." },
        { q: 'Are cockroaches a health issue?', a: "Yes. German roaches are a documented asthma trigger, particularly for children in older housing, and roaches generally can contaminate food and surfaces. A breeding infestation is a health problem, not just a nuisance." },
        { q: 'I run a restaurant. Can you treat food businesses?', a: "Yes — roach programs for restaurants and food businesses are built around health-code expectations, with treatment timed around service hours and monitoring between visits. Ask about a commercial plan when you call." },
      ],
      finalCtaHeading: 'Get Cockroach Help in New York',
    },

    'mosquito-control': {
      metaTitle: 'New York Mosquito Control | Yard Treatment Programs',
      metaDesc: "Mosquito control in New York — seasonal yard barrier treatments and standing-water larvicide from the Great Lakes to the Finger Lakes, May through October. Call to ask about pricing and availability.",
      h1: 'Mosquito Control in New York',
      breadcrumbName: 'Mosquito Control',
      heroSub: "New York's lakes, rivers, and wetlands give mosquitoes a long season — roughly May through October, peaking in mid-summer. Seasonal yard treatments knock down the biters around your home, and larvicide handles the water you cannot drain.",
      sections: [
        {
          heading: 'A Lake-and-River State Problem',
          paras: [
            "Few states give mosquitoes more breeding habitat: the Great Lakes shoreline, the Finger Lakes, and thousands of creeks, ponds, marshes, and slow drainage swales — plus every clogged gutter and forgotten bucket in between. Adults rest in shaded vegetation by day and feed at dusk, so a yard can be thick with mosquitoes raised somewhere else entirely.",
            "The state health department tracks mosquito-borne illness every season, with West Nile virus the recurring concern in New York. Cutting the mosquito population around your home is a health measure for your family and — through heartworm — for your dogs, not just a comfort upgrade.",
          ],
        },
        {
          heading: 'How a Seasonal Program Works',
          paras: [
            "Programs run through the season: barrier treatments applied to shrubs, tree lines, and shaded resting areas on a regular cycle, larvicide for standing water that cannot be drained, and a source-reduction walk-through so your own yard stops raising them. Lakefront and seasonal properties get a schedule matched to when the home is actually occupied — ask about options when you call.",
          ],
        },
      ],
      faqs: [
        { q: 'When should mosquito treatments start in New York?', a: "In spring, as the season opens in May, before populations peak in July and August. Starting early keeps numbers down all season; starting mid-summer still helps, but you are chasing a bigger population." },
        { q: 'Are treatments safe for bees and gardens?', a: "Applications target resting vegetation rather than blooms and are timed to avoid pollinator activity, using EPA-registered products at label rates. Tell us about gardens, hives, and ponds when you call so the plan accounts for them." },
        { q: 'Can you treat the marsh or pond near my house?', a: "Standing water on your own property can usually be larvicided. Wetlands and public waterways are regulated and generally cannot be treated — your technician will be straight with you about what is possible on your lot." },
      ],
      finalCtaHeading: 'Get Mosquito Help in New York',
    },

    'rodent-control': {
      metaTitle: 'New York Rodent Control | Mouse & Rat Programs',
      metaDesc: "Rodent control in New York — recurring baiting, monitoring and exclusion programs for house mice, deer mice and Norway rats in upstate homes and buildings. Call to ask about pricing and availability.",
      h1: 'Rodent Control in New York',
      breadcrumbName: 'Rodent Control',
      heroSub: "Every fall, the first frost sends New York's mice looking for a way into your walls — and in the metros, Norway rats work foundations and alleys all year. Rodents are managed with a recurring program of baiting, monitoring, and sealing, not a single visit.",
      sections: [
        {
          heading: 'Mice in the Country, Rats in the Cities, Both in the Walls',
          paras: [
            "House mice and deer mice are the statewide problem: they summer outdoors, then move into homes, farmhouses, and lake houses as nights turn cold, breeding in wall voids and attics through the winter. Older New York foundations — stone, block, and fieldstone shifted by a century of freeze-thaw — are full of the quarter-inch gaps a mouse needs.",
            "Norway rats concentrate in the metros and older villages: burrowing at foundations, under porches and sheds, and around garages and dumpsters. Rats are wary and learn fast, which is why a monitored program outperforms casual trapping for both species.",
          ],
        },
        {
          heading: 'What a Rodent Program Includes',
          paras: [
            "An inspection to map entry points and travel routes; tamper-resistant bait stations placed where rodents actually travel and checked on a recurring schedule; monitoring so pressure is measured rather than guessed; and exclusion — sealing the sill gaps, pipe and wire penetrations, vents, and door corners that let them in. Baiting without sealing just feeds the next generation; the program does both.",
          ],
        },
      ],
      faqs: [
        { q: 'Why do I get mice every single fall?', a: "Because the entry points are still there. Mice return to the same gaps each year — at the sill, around utilities, at garage corners. A program that seals those points and monitors through the season is what breaks the annual cycle." },
        { q: 'Is rodent bait safe around children and pets?', a: "Bait is placed in locked, tamper-resistant stations in locations children and pets cannot access, and stations are mapped and checked on schedule. Raise any concerns when you call and the technician will walk you through the placement." },
        { q: 'Do you handle squirrels and raccoons in attics?', a: "This program covers mice and rats. Squirrels, raccoons, and bats are wildlife — a different service with different licensing. Describe what you are hearing when you call and we will point you the right way." },
      ],
      finalCtaHeading: 'Get Rodent Help in New York',
    },

    'pest-control': {
      metaTitle: 'New York Pest Control | General Pest Programs',
      metaDesc: "General pest control in New York — carpenter ants, spiders, wasps, silverfish, cluster flies and more on a recurring plan for upstate homes. Call to ask about pricing and availability.",
      h1: 'General Pest Control in New York',
      breadcrumbName: 'Pest Control',
      heroSub: "Carpenter ants in damp wood, spiders in the basement, wasps by August, cluster flies every fall — upstate homes get the full rotation. A recurring general pest plan keeps a barrier in place ahead of each pest's season.",
      sections: [
        {
          heading: 'Carpenter Ants Lead the List',
          paras: [
            "The carpenter ant is New York's signature household pest: big black ants that excavate damp wood — window frames, porch columns, sill plates, and anywhere a leak has softened timber — to build their nests. They do not eat wood like termites, but given years they hollow it just the same. Finding the nest and fixing the moisture problem is the treatment; spraying the trail is not.",
            "The supporting cast runs by season: spiders and silverfish in basements, paper wasps and yellowjackets through summer, boxelder bugs and cluster flies swarming sunny walls in fall to overwinter in wall voids, and earwigs, millipedes, and occasional invaders after wet weather.",
          ],
        },
        {
          heading: 'How a Recurring Plan Works',
          paras: [
            "An initial inspection and treatment inside and out, then recurring visits that refresh the exterior barrier at foundations, windows, doors, and utility entries; de-webbing and wasp-nest treatment around eaves; interior crack-and-crevice work where pests travel; and seasonal adjustments — ants in spring, wasps in summer, overwintering invaders in fall, indoor pests in winter. Ask about plan options and pricing when you call.",
          ],
        },
      ],
      faqs: [
        { q: 'What does a general pest plan cover?', a: "Carpenter ants and nuisance ants, spiders, wasps and yellowjackets, silverfish, cluster flies, boxelder bugs, earwigs, and similar household pests. Termites, bed bugs, roaches, mosquitoes, and rodents run on dedicated programs, each with its own New York page." },
        { q: 'How do I tell carpenter ants from termites?', a: "Carpenter ants are large and black with bent antennae and a pinched waist; termite swarmers have straight antennae and equal-length wings. Carpenter ants leave coarse sawdust (frass); termites leave mud tubes. An inspection settles it — the treatments differ." },
        { q: 'How often should a New York home be serviced?', a: "Most homes do well on a recurring schedule — commonly quarterly — weighted to spring and fall when upstate pest pressure changes fastest. Homes with a history of carpenter ants or fall invaders may benefit from tighter timing." },
      ],
      finalCtaHeading: 'Start a Pest Plan in New York',
    },
  },

  seasons: [
    {
      season: 'Spring (Mar–May)',
      text: "Thaw is the trigger. Carpenter ants move into damp wood, termites swarm on warm days after rain, and mice that wintered in the walls start showing themselves. The best window to seal entry points and start a recurring plan before pressure peaks.",
    },
    {
      season: 'Summer (Jun–Aug)',
      text: "Peak season. Mosquitoes are relentless near the lakes and wetlands, wasp and yellowjacket nests grow large, German roaches multiply in the heat, and bed bugs ride the travel and rental-turnover season. West Nile virus risk climbs with mosquito numbers.",
    },
    {
      season: 'Fall (Sep–Nov)',
      text: "The invasion season. The first frost sends house mice and deer mice indoors, cluster flies and boxelder bugs swarm sunny walls looking for a way into the wall voids, and yellowjackets turn aggressive as colonies break down. Exclusion work done now pays off all winter.",
    },
    {
      season: 'Winter (Dec–Feb)',
      text: "Lake-effect snow loads roofs and foundations while pests settle in: mice breeding in attics and walls, German roaches active in heated buildings, bed bugs in rentals and hotels. Termites keep feeding below the frost line. Indoor service and monitoring carry the plan through.",
    },
  ],

  cities: [
    { name: 'Buffalo', slug: 'buffalo', href: '/new-york/buffalo/' },
    { name: 'Rochester', slug: 'rochester', href: '/new-york/rochester/' },
    { name: 'Syracuse', slug: 'syracuse', href: '/new-york/syracuse/' },
    { name: 'Utica', slug: 'utica', href: '/new-york/utica/' },
    { name: 'Binghamton', slug: 'binghamton', href: '/new-york/binghamton/' },
    { name: 'Elmira', slug: 'elmira', href: '/new-york/elmira/' },
    { name: 'Ithaca', slug: 'ithaca', href: '/new-york/ithaca/' },
    { name: 'Auburn', slug: 'auburn', href: '/new-york/auburn/' },
    { name: 'Cortland', slug: 'cortland', href: '/new-york/cortland/' },
    { name: 'Geneva', slug: 'geneva', href: '/new-york/geneva/' },
    { name: 'Canandaigua', slug: 'canandaigua' },
    { name: 'Penn Yan', slug: 'penn-yan', href: '/new-york/penn-yan/' },
    { name: 'Seneca Falls', slug: 'seneca-falls', href: '/new-york/seneca-falls/' },
    { name: 'Newark', slug: 'newark', href: '/new-york/newark/' },
    { name: 'Watkins Glen', slug: 'watkins-glen', href: '/new-york/watkins-glen/' },
    { name: 'Batavia', slug: 'batavia', href: '/new-york/batavia/' },
    { name: 'Geneseo', slug: 'geneseo', href: '/new-york/geneseo/' },
    { name: 'Medina', slug: 'medina', href: '/new-york/medina/' },
    { name: 'Warsaw', slug: 'warsaw', href: '/new-york/warsaw/' },
    { name: 'Wellsville', slug: 'wellsville', href: '/new-york/wellsville/' },
    { name: 'Corning', slug: 'corning', href: '/new-york/corning/' },
    { name: 'Oswego', slug: 'oswego', href: '/new-york/oswego/' },
    { name: 'Oneida', slug: 'oneida', href: '/new-york/oneida/' },
    { name: 'Owego', slug: 'owego', href: '/new-york/owego/' },
    { name: 'Rome', slug: 'rome' },
    { name: 'Johnson City', slug: 'johnson-city' },
    { name: 'Endicott', slug: 'endicott' },
    { name: 'Horseheads', slug: 'horseheads' },
    { name: 'Fulton', slug: 'fulton' },
    { name: 'Hornell', slug: 'hornell' },
    { name: 'Bath', slug: 'bath' },
    { name: 'Albion', slug: 'albion' },
    { name: 'Waterloo', slug: 'waterloo' },
    { name: 'Waverly', slug: 'waverly' },
  ],

  cityPages: {
    [buffaloNy.slug]: buffaloNy,
    [rochesterNy.slug]: rochesterNy,
    [syracuseNy.slug]: syracuseNy,
    [uticaNy.slug]: uticaNy,
    [binghamtonNy.slug]: binghamtonNy,
    [elmiraNy.slug]: elmiraNy,
    [ithacaNy.slug]: ithacaNy,
    [auburnNy.slug]: auburnNy,
    [cortlandNy.slug]: cortlandNy,
    [genevaNy.slug]: genevaNy,
    [pennYanNy.slug]: pennYanNy,
    [senecaFallsNy.slug]: senecaFallsNy,
    [newarkNy.slug]: newarkNy,
    [watkinsGlenNy.slug]: watkinsGlenNy,
    [bataviaNy.slug]: bataviaNy,
    [geneseoNy.slug]: geneseoNy,
    [medinaNy.slug]: medinaNy,
    [warsawNy.slug]: warsawNy,
    [wellsvilleNy.slug]: wellsvilleNy,
    [corningNy.slug]: corningNy,
    [oswegoNy.slug]: oswegoNy,
    [oneidaNy.slug]: oneidaNy,
    [owegoNy.slug]: owegoNy,
  },

  faqs: [
    { q: 'Which parts of New York do you cover?', a: "This site covers 23 upstate counties — Erie, Monroe, Onondaga, and Oneida in the metro tier; the Finger Lakes counties; and the Southern Tier. Pick your county or city on this page, or call and tell us where you are." },
    { q: 'Are your New York crews licensed and insured?', a: "Yes. Pest control businesses in New York must be registered with the Department of Environmental Conservation, with treatments applied by certified applicators, and our crews work licensed and insured." },
    { q: 'How much does pest control cost in New York?', a: "It depends on the pest, the property, and whether it is a one-time treatment or a recurring plan. Call and describe the problem — you will get pricing for your situation before any work begins." },
    { q: 'What is the biggest pest problem in upstate New York?', a: "By volume, mice — nearly every upstate home gets fall mouse pressure. By damage, carpenter ants and termites in damp wood. By distress, bed bugs in the metros' older multi-unit buildings. Each has a dedicated New York page above." },
  ],
};

module.exports = { NEW_YORK };
