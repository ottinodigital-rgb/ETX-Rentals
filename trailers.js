/*
  ETX Rentals trailer list.
  Each entry becomes: a product card in the Trailers carousel, a chip in the top ribbon,
  and an option in the reservation form.

  To add or change a trailer, edit this file.
    id      unique, no spaces (used for links)
    cat     category label shown above the name
    short   short name for the ribbon chip
    name    full product name
    rate    price per day (number)
    qty     how many of this exact trailer are available (optional)
    specs   short bullet list
    blurb   one sentence about what it's good for
    photos  list of { f: "file-name-without-size", alt: "description", pos: "50%" (optional focus) }
            Files live in /images as NAME-sm.jpg (~800px) and NAME-lg.jpg (~1800px).
            Leave photos empty to show a "Photo coming soon" card.
*/
window.ETX_TRAILERS = [
  {
    id: "dump-83x14", cat: "Dump Trailer", short: "Dump 83x14",
    name: "83\" x 14' Dump Trailer", rate: 100, qty: 2,
    specs: ["2' walls", "7,000 lb axles", "Hydraulic jack", "Pull-back tarp"],
    blurb: "Great for junk removal, construction, and landscaping.",
    photos: [
      { f: "dump-1", alt: "MAXX-D dump trailer raised and ready to unload" },
      { f: "dump-2", alt: "Black dump trailer with wood sides" }
    ]
  },
  {
    id: "car-102x22", cat: "Car Hauler", short: "Car Hauler 102x22",
    name: "102\" x 22' Car Hauler", rate: 100,
    specs: ["Steel floor", "7,000 lb axles", "Built-in winch"],
    blurb: "Ideal for large vehicles or equipment.",
    photos: [
      { f: "car-gray-1", alt: "102 x 22 foot steel floor car hauler with built-in winch and toolbox" }
    ]
  },
  {
    id: "car-102x20", cat: "Car Hauler", short: "Car Hauler 102x20",
    name: "102\" x 20' Car Hauler", rate: 100,
    specs: ["6,000 lb axles", "Built-in winch"],
    blurb: "Great for hauling cars or lighter equipment.",
    photos: [
      { f: "car-102x20-pj-2", alt: "102 x 20 foot car hauler with winch, side view", pos: "47%" },
      { f: "car-102x20-pj-3", alt: "102 x 20 foot car hauler with winch, rear view", pos: "46%" },
      { f: "car-102x20-pj-1", alt: "102 x 20 foot car hauler hooked to a pickup", pos: "50%" },
      { f: "car-102x20",      alt: "102 x 20 foot car hauler with toolbox and winch, front view" }
    ]
  },
  {
    id: "car-83x20", cat: "Car Hauler", short: "Car Hauler 83x20",
    name: "83\" x 20' Car Hauler", rate: 100,
    specs: ["Open bed design"],
    blurb: "Great for general vehicle transport.",
    photos: [
      { f: "car-black-1", alt: "83 x 20 foot open bed car hauler with ETX Rentals lettering", pos: "50%" }
    ]
  },
  {
    id: "car-83x18", cat: "Car Hauler", short: "Car Hauler 83x18",
    name: "83\" x 18' Car Hauler", rate: 100,
    specs: ["7,000 lb axles", "Built-in winch"],
    blurb: "Perfect for cars, ATVs, or side-by-sides.",
    photos: [
      { f: "car-white-3", alt: "83 x 18 foot car hauler with winch and toolbox", pos: "45%" },
      { f: "car-white-2", alt: "83 x 18 foot car hauler, side view" },
      { f: "car-white-1", alt: "83 x 18 foot car hauler, front view", pos: "55%" },
      { f: "car-white-4", alt: "83 x 18 foot car hauler on the lot" }
    ]
  },
  {
    id: "utility-77x12", cat: "Utility Trailer", short: "Utility 77x12",
    name: "77\" x 12' Utility Trailer", rate: 100,
    specs: ["Ramp gate", "Compact & easy to tow"],
    blurb: "Ideal for yard work, tools, or small moves.",
    photos: [
      { f: "utility-1", alt: "Utility trailer with ramp gate hauling brush", pos: "60%" }
    ]
  },
  {
    id: "utility-83x20", cat: "Utility Trailer", short: "Utility 83x20",
    name: "83\" x 20' Utility Trailer", rate: 100,
    specs: ["Ramp gate"],
    blurb: "Spacious for larger hauls like furniture or landscaping jobs.",
    photos: [
      { f: "utility-2", alt: "83 x 20 foot utility trailer with ramp gate loaded with mowers", pos: "70%" },
      { f: "utility-3", alt: "83 x 20 foot utility trailer with ramp gate and lawn equipment", pos: "65%" }
    ]
  },
  {
    id: "utility-83x18", cat: "Utility Trailer", short: "Utility 83x18",
    name: "83\" x 18' Utility Trailer", rate: 60,
    specs: ["Ramp gate", "Side rails", "Tandem axle"],
    blurb: "Our lowest-priced trailer.",
    photos: [
      { f: "utility-83x18-1", alt: "83 x 18 foot MAXX-D utility trailer with ramp gate and side rails" },
      { f: "utility-83x18-2", alt: "83 x 18 foot MAXX-D utility trailer, side view" }
    ]
  },
  {
    id: "livestock-16", cat: "Livestock / Cattle", short: "Livestock 16'",
    name: "16' Livestock / Cattle Trailer", rate: 100, qty: 1,
    specs: ["Enclosed sides for safe, secure hauling", "Rear swing gate for easy loading"],
    blurb: "Built for cattle, horses, goats, and other livestock. Great for sale barn runs, moving herds, or vet trips.",
    photos: [
      { f: "livestock-1", alt: "16 foot livestock and cattle trailer", pos: "55%" }
    ]
  }
];
