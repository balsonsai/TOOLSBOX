// ================================================================
// BALSONS RFQ Tool Searcher Pro – Full Dashboard
// Generated from Excel: master main list of tools by jupiter.xlsx
// Total tools: 416  |  Total suppliers: 11
// ================================================================

// 1. DATA – Imported from Excel (same as before – not repeated here for brevity)
//    Keep your existing toolsData array exactly as it is.
//    I've omitted it to save space – your data remains unchanged.
// ================================================================

// (Place your full toolsData array here – it stays the same)

// 1. DATA – Imported from Excel
const toolsData = [
  {
    "sr": 1,
    "category": "Lifting & Rigging Equipment",
    "name": "Round sling",
    "specs": "3000kg / 5 meters long",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 1,
    "category": "Cables & Connectivity",
    "name": "Cable drum connection",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 2,
    "category": "Lifting & Rigging Equipment",
    "name": "Chain hoist",
    "specs": "3m chain length / 500kg load capacity",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 2,
    "category": "Cables & Connectivity",
    "name": "Extension cord / Extension cable",
    "specs": "10m",
    "unit": "piece/pc",
    "qty": "3"
  },
  {
    "sr": 3,
    "category": "Lifting & Rigging Equipment",
    "name": "Car jack",
    "specs": "10 tons",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 3,
    "category": "Hand Tools",
    "name": "Electrician screwdriver set / slotted / cross",
    "specs": "---",
    "unit": "set/pc",
    "qty": "3"
  },
  {
    "sr": 4,
    "category": "Lifting & Rigging Equipment",
    "name": "Shackle",
    "specs": "20 tons",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 4,
    "category": "Hand Tools",
    "name": "De-Isolation plier",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 5,
    "category": "Lifting & Rigging Equipment",
    "name": "Chains or ropes",
    "specs": "5m long / 20 tons",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 5,
    "category": "Cables & Connectivity",
    "name": "Ferrule and ring cable pliers",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 6,
    "category": "Cutting & Drilling Accessories",
    "name": "Tape measure",
    "specs": "3m",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 6,
    "category": "Hand Tools",
    "name": "Side cutters",
    "specs": "Various sizes / VDE 140 mm / 145 mm",
    "unit": "piece/pc",
    "qty": "7"
  },
  {
    "sr": 7,
    "category": "General Mechanical & Miscellaneous",
    "name": "File assortment",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 7,
    "category": "Cables & Connectivity",
    "name": "Cable cutter",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 8,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "5.5mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 8,
    "category": "Measuring & Testing",
    "name": "Multimeter / measuring device",
    "specs": "Benning MM3', 'Benning MM03', General",
    "unit": "piece/pc",
    "qty": "5"
  },
  {
    "sr": 9,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "7mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 9,
    "category": "Measuring & Testing",
    "name": "Clamp ammeter for multimeter",
    "specs": "Benning CC1'",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 10,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "8mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 10,
    "category": "Lighting & Illumination",
    "name": "LED work light",
    "specs": "With battery and charger",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 11,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "9mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 11,
    "category": "Hand Tools",
    "name": "Pressing pliers",
    "specs": "For wire end sleeves 0.5-50mmÂ²",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 12,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "10mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 12,
    "category": "Hand Tools",
    "name": "Pressing pliers",
    "specs": "For insulated cable lugs 1.5-6mmÂ²",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 13,
    "category": "Hand Tools",
    "name": "Socket wrench",
    "specs": "13mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 13,
    "category": "Hand Tools",
    "name": "Pressing pliers",
    "specs": "For uninsulated cable lugs 50mmÂ²",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 14,
    "category": "General Mechanical & Miscellaneous",
    "name": "Bit assortment",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 14,
    "category": "Cables & Connectivity",
    "name": "Cable knife",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 15,
    "category": "Hand Tools",
    "name": "Locksmith's hammer",
    "specs": "300g",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 15,
    "category": "Cables & Connectivity",
    "name": "Automatic wire stripper",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 16,
    "category": "Hand Tools",
    "name": "Nozzle pliers",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 16,
    "category": "Power Tools & Equipment",
    "name": "Power Distribution",
    "specs": "For 400 volts / 240 volts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 17,
    "category": "Consumables & Chemicals",
    "name": "Hydraulic oil",
    "specs": "According to Schuler specifications",
    "unit": "Liter",
    "qty": "1600"
  },
  {
    "sr": 17,
    "category": "Hand Tools",
    "name": "Combination pliers VDE",
    "specs": "180 mm",
    "unit": "pc",
    "qty": "3"
  },
  {
    "sr": 18,
    "category": "General Mechanical & Miscellaneous",
    "name": "Nitrogen",
    "specs": "With filling device for 4l accumulator (filling pressure 130 bar)",
    "unit": "",
    "qty": ""
  },
  {
    "sr": 18,
    "category": "Hand Tools",
    "name": "Electronic side cutters",
    "specs": "---",
    "unit": "pc",
    "qty": "3"
  },
  {
    "sr": 19,
    "category": "Lifting & Rigging Equipment",
    "name": "Manual chain hoist",
    "specs": "2000 kg",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 19,
    "category": "Power Tools & Equipment",
    "name": "Hilti hammer drill",
    "specs": "---",
    "unit": "nos",
    "qty": "1"
  },
  {
    "sr": 20,
    "category": "General Mechanical & Miscellaneous",
    "name": "Shim packs",
    "specs": "1 set: 10x0.5mm / 5x1mm / 5x3mm / 5x5mm",
    "unit": "set",
    "qty": "20"
  },
  {
    "sr": 20,
    "category": "Power Tools & Equipment",
    "name": "E-welding machine",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 21,
    "category": "General Mechanical & Miscellaneous",
    "name": "Non-shrink grout",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 21,
    "category": "Power Tools & Equipment",
    "name": "WIG welding machine",
    "specs": "---",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 22,
    "category": "General Mechanical & Miscellaneous",
    "name": "Chemical injection anchor",
    "specs": "---",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 22,
    "category": "Power Tools & Equipment",
    "name": "Accessories for welding machines",
    "specs": "Welder shield, wire brush, slag hammer, electrodes, welding gas",
    "unit": "Set",
    "qty": "1"
  },
  {
    "sr": 23,
    "category": "General Mechanical & Miscellaneous",
    "name": "Cartridge holder",
    "specs": "HIT-CR 500",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 23,
    "category": "Power Tools & Equipment",
    "name": "Hand-drilling machine",
    "specs": "Up <= Ã10mm",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 24,
    "category": "General Mechanical & Miscellaneous",
    "name": "Dispenser",
    "specs": "HDM 500 sca #2005641",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 24,
    "category": "Power Tools & Equipment",
    "name": "Hand-drilling machine",
    "specs": "Up <= Ã13mm (Includes drills)",
    "unit": "piece/pc",
    "qty": "2"
  },
  {
    "sr": 25,
    "category": "Lifting & Rigging Equipment",
    "name": "Hydraulic jack",
    "specs": "6 tons",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 25,
    "category": "Power Tools & Equipment",
    "name": "Twist drill for hand drilling machine",
    "specs": "---",
    "unit": "Set",
    "qty": "1"
  },
  {
    "sr": 26,
    "category": "General Mechanical & Miscellaneous",
    "name": "Crowbar",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 26,
    "category": "Power Tools & Equipment",
    "name": "Impact drill + drill",
    "specs": "10, 12, 14, 16, 18",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 27,
    "category": "General Mechanical & Miscellaneous",
    "name": "Manual measuring instruments",
    "specs": "Certified and calibrated with < 0.05 mm measuring tolerance for wheel measurement",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 27,
    "category": "Power Tools & Equipment",
    "name": "Angle grinder",
    "specs": "Ã115 + cut & grinding wheels",
    "unit": "piece/pc",
    "qty": "2"
  },
  {
    "sr": 28,
    "category": "Measuring & Testing Instruments",
    "name": "Centesimal grading spirit level",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 28,
    "category": "Power Tools & Equipment",
    "name": "Angle grinder",
    "specs": "Ã180 + cut & grinding wheels",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 29,
    "category": "Measuring & Testing Instruments",
    "name": "Spirit level",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 29,
    "category": "Power Tools & Equipment",
    "name": "Pipe bending machine",
    "specs": "MB 642",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 30,
    "category": "General Mechanical & Miscellaneous",
    "name": "Workbench with Vice",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 30,
    "category": "Power Tools & Equipment",
    "name": "WALFORM machine",
    "specs": "M-WF385X plus 400V",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 31,
    "category": "General Mechanical & Miscellaneous",
    "name": "Tube bending device",
    "specs": "Manually to Ø 6 - Ø 16 mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 31,
    "category": "Power Tools & Equipment",
    "name": "Drilling machine",
    "specs": "Span 1-13mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 32,
    "category": "General Mechanical & Miscellaneous",
    "name": "Air piping",
    "specs": "About 25 m long",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 32,
    "category": "Consumables & Accessories",
    "name": "Stone drill bit SDS max",
    "specs": "Diameter 35mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 33,
    "category": "Lifting & Rigging Equipment",
    "name": "Chain hoist",
    "specs": "5 ton",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 33,
    "category": "Consumables & Accessories",
    "name": "Stone drill bit SDS max",
    "specs": "Diameter 24mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 34,
    "category": "Lifting & Rigging Equipment",
    "name": "Chain hoist",
    "specs": "3 ton",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 34,
    "category": "Power Tools & Equipment",
    "name": "Hammer drill",
    "specs": "For drills D. 35 mm with SDS max holder",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 35,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "10x11",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 35,
    "category": "Power Tools & Equipment",
    "name": "Impact drill",
    "specs": "For drills with SDS holder",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 36,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "10x13",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 36,
    "category": "Power Tools & Equipment",
    "name": "Stone drill SDS holder",
    "specs": "Diameter 10mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 37,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "12x14",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 37,
    "category": "Power Tools & Equipment",
    "name": "Angle grinder",
    "specs": "Diameter 125 mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 38,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "13x15",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 38,
    "category": "Consumables & Accessories",
    "name": "Cutting and grinding discs",
    "specs": "125mm, diameter",
    "unit": "pc",
    "qty": "20"
  },
  {
    "sr": 39,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "17x19",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 39,
    "category": "Cables & Connectivity",
    "name": "Cordless screwdriver",
    "specs": "With Torx TX 20 for dismantling boxes",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 40,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "19x22",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 40,
    "category": "Power Tools & Equipment",
    "name": "Long tip drill driver",
    "specs": "Tips: 1x160mm Ã24mm, 1x300mm Ã24mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 41,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "22x24",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 41,
    "category": "General Electrical & Miscellaneous",
    "name": "Pneumatic screw driver",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 42,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "24x27",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 42,
    "category": "Hand Tools",
    "name": "Jackhammer",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 43,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "27x30",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 43,
    "category": "Power Tools & Equipment",
    "name": "Inert Gas Welding Machine",
    "specs": "Min. 250 Ampere, water cooled",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 44,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "30x32",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 44,
    "category": "Power Tools & Equipment",
    "name": "Electrode Welding Machine",
    "specs": "Min. 200 Ampere",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 45,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "32x36",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 45,
    "category": "Power Tools & Equipment",
    "name": "Electrical mandrel bending machine",
    "specs": "For pipes with Ã 20x3mm, Ã 25x4mm, Ã 30x5mm, Ã 38x6mm, Ã 42x3mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 46,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "36x41",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 46,
    "category": "Power Tools & Equipment",
    "name": "Small hammer drill",
    "specs": "Including drill diameter 10/12/14/18/25",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 47,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "41x46",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 47,
    "category": "General Electrical & Miscellaneous",
    "name": "Fork lift",
    "specs": "3 ton capacity",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 48,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "46x50",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 48,
    "category": "General Electrical & Miscellaneous",
    "name": "Manlift",
    "specs": "With 10 meter working height",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 49,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "50x55",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 49,
    "category": "Power Tools & Equipment",
    "name": "Hydraulic torque wrench",
    "specs": "155-1131 Nm 3/4\" drive shaft (e.g. MXT-0.7 from HYTORC)",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 50,
    "category": "Hand Tools",
    "name": "Double open end wrench",
    "specs": "55x60",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 50,
    "category": "Power Tools & Equipment",
    "name": "Hydraulic torque wrench",
    "specs": "629-4446 Nm 1\" drive shaft (e.g. MXT-3 from HYTORC)",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 51,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW10",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 51,
    "category": "General Electrical & Miscellaneous",
    "name": "1x forklift 3.0 tons",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 52,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW13",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 52,
    "category": "General Electrical & Miscellaneous",
    "name": "1x forklift 5.0 tons",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 53,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW15",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 53,
    "category": "General Electrical & Miscellaneous",
    "name": "2x telescopic work platform 9 m",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 54,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW17",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 54,
    "category": "General Electrical & Miscellaneous",
    "name": "2x telescopic work platform 12 m",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 55,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW19",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 55,
    "category": "General Electrical & Miscellaneous",
    "name": "2x telescopic work platform 15 m",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 56,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW22",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 56,
    "category": "Power Tools & Equipment",
    "name": "electric welding machine 400V (min. 200A)",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 57,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW24",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 57,
    "category": "Power Tools & Equipment",
    "name": "inert gas welding machine (min. 250A)",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 58,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW27",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 58,
    "category": "Power Tools & Equipment",
    "name": "bending machine for pipes with diameters ÃË 20x3mm, ÃË 25x4mm, ÃË 30x5mm, ÃË 38x6mm, ÃË 42x3mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 59,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW30",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 59,
    "category": "Power Tools & Equipment",
    "name": "electric band saw for cutting hydraulic pipes up to a diameter of 350mm max.",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 60,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW32",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 60,
    "category": "Power Tools & Equipment",
    "name": "drilling machine up to a diameter of ÃË10mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 61,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW36",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 61,
    "category": "Power Tools & Equipment",
    "name": "drilling machine up to a diameter of ÃË13mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 62,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW41",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 62,
    "category": "Power Tools & Equipment",
    "name": "magnetic drill up to ÃË20mm including drill set",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 63,
    "category": "Hand Tools",
    "name": "Ring-spanner offset",
    "specs": "SW46",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 63,
    "category": "Power Tools & Equipment",
    "name": "impact drill + drill 10,12,14,16,18,25",
    "specs": "-----",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 64,
    "category": "Hand Tools",
    "name": "Allen key ball head long size",
    "specs": "SW1.5/2/2.5/3/4/5/6/8/10 DIN 911",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 64,
    "category": "Power Tools & Equipment",
    "name": "jigsaw",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 65,
    "category": "Hand Tools",
    "name": "Allen key long size",
    "specs": "SW 12 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 65,
    "category": "Consumables & Accessories",
    "name": "angle grinder ÃË115 + cutting and grinding discs",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 66,
    "category": "Hand Tools",
    "name": "Allen key long size",
    "specs": "SW 14 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 66,
    "category": "Consumables & Accessories",
    "name": "angle grinder ÃË180 + cutting and grinding discs",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 67,
    "category": "Hand Tools",
    "name": "Allen key long size",
    "specs": "SW 17 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 67,
    "category": "Cables & Connectivity",
    "name": "cable drum 230V",
    "specs": "-----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 68,
    "category": "Hand Tools",
    "name": "Allen key long size",
    "specs": "SW 19 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 68,
    "category": "Cables & Connectivity",
    "name": "extension cables 15m long 230V",
    "specs": "-----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 69,
    "category": "Hand Tools",
    "name": "Allen key regular size",
    "specs": "SW 12 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 69,
    "category": "Cables & Connectivity",
    "name": "extension cables 15m long 16A-400V",
    "specs": "-----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 70,
    "category": "Hand Tools",
    "name": "Allen key regular size",
    "specs": "SW 14 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 70,
    "category": "Cables & Connectivity",
    "name": "extension cable 15m long 32A-400V",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 71,
    "category": "Hand Tools",
    "name": "Allen key regular size",
    "specs": "SW 17 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 71,
    "category": "Consumables & Accessories",
    "name": "drill bits 3.3 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 72,
    "category": "Hand Tools",
    "name": "Allen key regular size",
    "specs": "SW 19 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 72,
    "category": "Consumables & Accessories",
    "name": "drill bits 4.2 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 73,
    "category": "Hand Tools",
    "name": "Allen key regular size",
    "specs": "SW 22 DIN 911",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 73,
    "category": "Consumables & Accessories",
    "name": "drill bits 5.0 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 74,
    "category": "Hand Tools",
    "name": "Water pump pliers",
    "specs": "240 mm",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 74,
    "category": "Consumables & Accessories",
    "name": "drill bits 6.8 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 75,
    "category": "Hand Tools",
    "name": "Hammer",
    "specs": "300 g",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 75,
    "category": "Consumables & Accessories",
    "name": "drill bits 8.5 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 76,
    "category": "Hand Tools",
    "name": "Hammer",
    "specs": "1000 g",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 76,
    "category": "Consumables & Accessories",
    "name": "drill bits 10.2 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 77,
    "category": "Cutting & Drilling Accessories",
    "name": "Twist drill set",
    "specs": "HSS KM25 1-13 in a box",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 77,
    "category": "Consumables & Accessories",
    "name": "drill bits 12.0 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 78,
    "category": "General Mechanical & Miscellaneous",
    "name": "Steel square with angle",
    "specs": "DIN 858 250mm",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 78,
    "category": "Consumables & Accessories",
    "name": "drill bits 14.0 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 79,
    "category": "General Mechanical & Miscellaneous",
    "name": "Steel square with angle",
    "specs": "DIN 858 500mm",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 79,
    "category": "Consumables & Accessories",
    "name": "drill bits 17.5 mm",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 80,
    "category": "General Mechanical & Miscellaneous",
    "name": "Steel grip 16Z/2K G-clamp",
    "specs": "400 MM",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 80,
    "category": "Power Tools & Equipment",
    "name": "hand hacksaw",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 81,
    "category": "General Mechanical & Miscellaneous",
    "name": "Grains",
    "specs": "CV 120 mm",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 81,
    "category": "Consumables & Accessories",
    "name": "saw blades for hand hacksaw",
    "specs": "-----",
    "unit": "piece",
    "qty": "10"
  },
  {
    "sr": 82,
    "category": "General Mechanical & Miscellaneous",
    "name": "Cotter pin driver set",
    "specs": "---",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 82,
    "category": "Cables & Connectivity",
    "name": "unwinding device for cables",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 83,
    "category": "Cutting & Drilling Accessories",
    "name": "Handsaw",
    "specs": "300",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 83,
    "category": "Power Tools & Equipment",
    "name": "drill set size 2mm-12mm",
    "specs": "-----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 84,
    "category": "Cutting & Drilling Accessories",
    "name": "BI-METAL BLADE",
    "specs": "300mm",
    "unit": "pc",
    "qty": "5"
  },
  {
    "sr": 84,
    "category": "Cables & Connectivity",
    "name": "cable knife",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 85,
    "category": "General Mechanical & Miscellaneous",
    "name": "Files 5-pc",
    "specs": "250 MM PLAIN",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 85,
    "category": "Measuring & Testing",
    "name": "voltage tester Duspol-S",
    "specs": "-----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 86,
    "category": "Hand Tools",
    "name": "TORX allen key set",
    "specs": "T09/T10/T15/T20/T25/T27/T30/T40",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 86,
    "category": "Cables & Connectivity",
    "name": "crimping pliers for cable lug 25ÃÂ²",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 87,
    "category": "General Mechanical & Miscellaneous",
    "name": "Hand steel brush",
    "specs": "---",
    "unit": "pc",
    "qty": "2"
  },
  {
    "sr": 87,
    "category": "Cables & Connectivity",
    "name": "crimping pliers for cable lug 120ÃÂ²",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 88,
    "category": "Measuring & Testing Instruments",
    "name": "Feeler gauge",
    "specs": "0.05 - 1.00 MM 702-13",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 88,
    "category": "Cables & Connectivity",
    "name": "cable cutter up to 120 sqmm",
    "specs": "-----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 89,
    "category": "General Mechanical & Miscellaneous",
    "name": "Iron bar",
    "specs": "138 - 800MM",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 90,
    "category": "Lifting & Rigging Equipment",
    "name": "Crosby shackles",
    "specs": "3.25 ton",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 91,
    "category": "Lifting & Rigging Equipment",
    "name": "Crosby shackles",
    "specs": "4.75 ton",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 92,
    "category": "Lifting & Rigging Equipment",
    "name": "Crosby shackles",
    "specs": "8.50 ton",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 93,
    "category": "Lifting & Rigging Equipment",
    "name": "Nylon slings",
    "specs": "DIN/EN 1492-2 2to x 2000",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 94,
    "category": "Lifting & Rigging Equipment",
    "name": "Nylon slings",
    "specs": "DIN/EN 1492-2 2to x 4000",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 95,
    "category": "Lifting & Rigging Equipment",
    "name": "Nylon slings",
    "specs": "DIN/EN 1492-2 4to x 4000",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 96,
    "category": "Lifting & Rigging Equipment",
    "name": "Nylon slings",
    "specs": "DIN/EN 1492-2 6to x 4000",
    "unit": "pc",
    "qty": "4"
  },
  {
    "sr": 97,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 12 3/4\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 98,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 14 3/4\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 99,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 17 3/4\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 100,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 19 3/4\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 101,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 19 1\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 102,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 22 1\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 103,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 27 1\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 104,
    "category": "Hand Tools",
    "name": "Socket",
    "specs": "SW 32 1\" drive shaft for allen bolts",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 105,
    "category": "Hand Tools",
    "name": "Socket Key Set",
    "specs": "1/2\"",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 106,
    "category": "Measuring & Testing Instruments",
    "name": "Levelling instrument",
    "specs": "---",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 107,
    "category": "Measuring & Testing Instruments",
    "name": "Precision water level",
    "specs": "0.05mm/m",
    "unit": "pc",
    "qty": "1"
  },
  {
    "sr": 108,
    "category": "General Mechanical & Miscellaneous",
    "name": "2x scissor lift table 9m",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 109,
    "category": "General Mechanical & Miscellaneous",
    "name": "3,25 ton D-SHAKLE",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 110,
    "category": "General Mechanical & Miscellaneous",
    "name": "8,5 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 111,
    "category": "General Mechanical & Miscellaneous",
    "name": "12 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 112,
    "category": "General Mechanical & Miscellaneous",
    "name": "17 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 113,
    "category": "General Mechanical & Miscellaneous",
    "name": "25 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 114,
    "category": "General Mechanical & Miscellaneous",
    "name": "35 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 115,
    "category": "General Mechanical & Miscellaneous",
    "name": "55 ton",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 116,
    "category": "Hardware & Fasteners",
    "name": "Heavy-Duty-Eyebolts M12",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 117,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M16",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 118,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M20",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 119,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M24",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 120,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M30",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 121,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M36",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 122,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M42",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 123,
    "category": "Hardware & Fasteners",
    "name": "eyebolt M56",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 124,
    "category": "Lifting & Rigging Equipment",
    "name": "2 ton 1m Round slings DIN/EN 1492-2",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 125,
    "category": "General Mechanical & Miscellaneous",
    "name": "2 to 2m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 126,
    "category": "General Mechanical & Miscellaneous",
    "name": "2 to 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 127,
    "category": "General Mechanical & Miscellaneous",
    "name": "3 to 3m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 128,
    "category": "General Mechanical & Miscellaneous",
    "name": "4 to 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 129,
    "category": "General Mechanical & Miscellaneous",
    "name": "6 to 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 130,
    "category": "General Mechanical & Miscellaneous",
    "name": "12 to 3m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 131,
    "category": "General Mechanical & Miscellaneous",
    "name": "20 to 3m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 132,
    "category": "General Mechanical & Miscellaneous",
    "name": "10 to 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 133,
    "category": "General Mechanical & Miscellaneous",
    "name": "50 to 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 134,
    "category": "General Mechanical & Miscellaneous",
    "name": "20 to 8m",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 135,
    "category": "Lifting & Rigging Equipment",
    "name": "chain hoist 500 kg",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 136,
    "category": "Lifting & Rigging Equipment",
    "name": "chain hoist 1500 kg",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 137,
    "category": "Lifting & Rigging Equipment",
    "name": "chain hoist 3000 kg",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 138,
    "category": "General Mechanical & Miscellaneous",
    "name": "flaring device type Walterscheid \"WALFORM M-WF385X plus\" incl. flaring inserts for pipes with the diameters \n Ã˜ 12x2mm, Ã˜ 16x2.5mm, Ã˜ 20x3mm, Ã˜ 25x4mm, Ã˜ 30x5mm, Ã˜ 38x6mm, Ã˜ 42x3mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 139,
    "category": "General Mechanical & Miscellaneous",
    "name": "hot air gun",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 140,
    "category": "Consumables & Chemicals",
    "name": "industrial vacuum cleaner",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 141,
    "category": "General Mechanical & Miscellaneous",
    "name": "VDE/PE measuring device for measuring and testing the protective conductors (HT Instruments COMBI420)",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 142,
    "category": "General Mechanical & Miscellaneous",
    "name": "construction site power distributor 16A-230V, 16A-400V, 32A-400V",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 143,
    "category": "General Mechanical & Miscellaneous",
    "name": "halogen spotlights",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 144,
    "category": "Hand Tools",
    "name": "hydraulic power wrench 155 - 1131Nm (3/4\" drive shaft) + hydraulic pump and hoses e.g. HYTORC MXT 0.7",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 145,
    "category": "Hand Tools",
    "name": "hydraulic power wrench 268 - 1920Nm (3/4\" drive shaft) + hydraulic pump and hoses e.g. HYTORC MXT 1.0",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 146,
    "category": "Hand Tools",
    "name": "hydraulic power wrench 629 - 4446Nm (1\" drive shaft) + hydraulic pump and hoses e.g. HYTORC MXT 3.0",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 147,
    "category": "Hand Tools",
    "name": "hydraulic power wrench 2301 - 15857Nm (1 1/2\" drive shaft) + hydraulic pump and hoses e.g. HYTORC MXT 10",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 148,
    "category": "Hand Tools",
    "name": "hand torque wrench 50-300 Nm 1/2\" square drive",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 149,
    "category": "Hand Tools",
    "name": "hand torque wrench 250-1000 Nm 3/4\" square drive",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 150,
    "category": "Hand Tools",
    "name": "socket wrench SW 12 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 151,
    "category": "Hand Tools",
    "name": "socket wrench SW 14 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 152,
    "category": "Hand Tools",
    "name": "socket wrench SW 17 - 3/4\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 153,
    "category": "Hand Tools",
    "name": "socket wrench SW 19 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 154,
    "category": "Hand Tools",
    "name": "socket wrench SW 22 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 155,
    "category": "Hand Tools",
    "name": "socket wrench SW 19 - 1\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 156,
    "category": "Hand Tools",
    "name": "socket wrench SW 22 - 1\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 157,
    "category": "Hand Tools",
    "name": "socket wrench SW 27 - 1\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 158,
    "category": "Hand Tools",
    "name": "socket wrench SW 32 - 1\" for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 159,
    "category": "Hand Tools",
    "name": "socket wrench SW 36 - 1\" for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 160,
    "category": "Hand Tools",
    "name": "socket wrench SW 32 - 1-1/2\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 161,
    "category": "Hand Tools",
    "name": "socket wrench SW 36 - 1-1/2\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 162,
    "category": "Hand Tools",
    "name": "socket wrench SW 41 - 1-1/2\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 163,
    "category": "Hand Tools",
    "name": "socket wrench SW 46 - 1-1/2\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 164,
    "category": "Hand Tools",
    "name": "socket wrench SW 10 - 1/2\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 165,
    "category": "Hand Tools",
    "name": "socket wrench SW 12 - 1/2\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 166,
    "category": "Hand Tools",
    "name": "socket wrench SW 14 - 1/2\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 167,
    "category": "Hand Tools",
    "name": "socket wrench SW 17 - 1/2\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 168,
    "category": "Hand Tools",
    "name": "socket wrench SW 17 - 3/4\" drive square for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 169,
    "category": "Hand Tools",
    "name": "socket wrench SW 19 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 170,
    "category": "Hand Tools",
    "name": "socket wrench SW 22 - 3/4\" square drive for cylinder screws with hexagon socket",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 171,
    "category": "Hand Tools",
    "name": "socket wrench set 1/2\"",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 172,
    "category": "General Mechanical & Miscellaneous",
    "name": "step ladder 2m",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 173,
    "category": "General Mechanical & Miscellaneous",
    "name": "step ladder 4m",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 174,
    "category": "General Mechanical & Miscellaneous",
    "name": "step ladder 6m",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 175,
    "category": "Measuring & Testing Instruments",
    "name": "frame spirit level 0.10mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 176,
    "category": "Measuring & Testing Instruments",
    "name": "frame spirit level 0.02mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 177,
    "category": "Measuring & Testing Instruments",
    "name": "leveling device + tripod + measuring rod",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 178,
    "category": "Measuring & Testing Instruments",
    "name": "aluminum magnetic spirit level 500mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 179,
    "category": "Measuring & Testing Instruments",
    "name": "aluminum magnetic spirit level 1000mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 180,
    "category": "Measuring & Testing Instruments",
    "name": "digital calipers",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 181,
    "category": "Measuring & Testing Instruments",
    "name": "digital depth gauge 30mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 182,
    "category": "Cutting & Drilling Accessories",
    "name": "tape measure 3 meters",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 183,
    "category": "Measuring & Testing Instruments",
    "name": "feeler gauge (long) 0.05mm - 1.00mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 184,
    "category": "General Mechanical & Miscellaneous",
    "name": "Cross line laser",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 185,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 8-10",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 186,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 10-11",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 187,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 10-13",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 188,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 12-14",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 189,
    "category": "Hand Tools",
    "name": "double open-ended wrenches DIN895 SW 13-15",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 190,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 17-19",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 191,
    "category": "Hand Tools",
    "name": "double open-end wrench DIN895 SW 19-22",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 192,
    "category": "Hand Tools",
    "name": "double open-ended wrenches DIN895 SW 22-24",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 193,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 24-27",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 194,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 27-30",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 195,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 30-32",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 196,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 32-36",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 197,
    "category": "Hand Tools",
    "name": "ouble open-ended wrench DIN895 SW 36-41",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 198,
    "category": "Hand Tools",
    "name": "ouble open-ended wrench DIN895 SW 41-46",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 199,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 46-50",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 200,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 50-55",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 201,
    "category": "Hand Tools",
    "name": "double open-ended wrench DIN895 SW 55-60",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 202,
    "category": "Hand Tools",
    "name": "ring spanner SW 10",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 203,
    "category": "Hand Tools",
    "name": "ring spanner SW 13",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 204,
    "category": "Hand Tools",
    "name": "ring spanner SW 15",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 205,
    "category": "Hand Tools",
    "name": "ring spanner SW 17",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 206,
    "category": "Hand Tools",
    "name": "ring spanner SW 19",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 207,
    "category": "Hand Tools",
    "name": "ring spanner SW 22",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 208,
    "category": "Hand Tools",
    "name": "ring spanner SW 24",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 209,
    "category": "Hand Tools",
    "name": "ring spanner SW 27",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 210,
    "category": "Hand Tools",
    "name": "ring spanner SW 30",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 211,
    "category": "Hand Tools",
    "name": "ring spanner SW 32",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 212,
    "category": "Hand Tools",
    "name": "ring spanner SW 36",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 213,
    "category": "Hand Tools",
    "name": "ring spanner SW 41",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 214,
    "category": "Hand Tools",
    "name": "ring spanner SW 46",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 215,
    "category": "Hand Tools",
    "name": "ring spanner SW 50",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 216,
    "category": "Hand Tools",
    "name": "ring spanner SW 55",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 217,
    "category": "Hand Tools",
    "name": "impact ring spanner SW 60",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 218,
    "category": "Hand Tools",
    "name": "impact ring spanner SW 65",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 219,
    "category": "Hand Tools",
    "name": "impact ring spanner SW 70",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 220,
    "category": "Hand Tools",
    "name": "Allen key long SW 12 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 221,
    "category": "Hand Tools",
    "name": "Allen key long SW 14 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 222,
    "category": "Hand Tools",
    "name": "Allen key long SW 17 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 223,
    "category": "Hand Tools",
    "name": "Allen key long SW 19 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 224,
    "category": "Hand Tools",
    "name": "Allen key short SW 12 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 225,
    "category": "Hand Tools",
    "name": "Allen key long SW 14 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 226,
    "category": "Hand Tools",
    "name": "Allen key long SW 17 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 227,
    "category": "Hand Tools",
    "name": "Allen key long SW 19 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 228,
    "category": "Hand Tools",
    "name": "Allen key long SW 22 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 229,
    "category": "Hand Tools",
    "name": "Allen key long SW 24 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 230,
    "category": "Hand Tools",
    "name": "Allen key long SW 27 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 231,
    "category": "Hand Tools",
    "name": "Allen key long SW 32 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 232,
    "category": "Hand Tools",
    "name": "Allen key long SW 36 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 233,
    "category": "Hand Tools",
    "name": "Allen key long SW 41 DIN 911",
    "specs": "----",
    "unit": "piece",
    "qty": "3"
  },
  {
    "sr": 234,
    "category": "Hand Tools",
    "name": "TORX socket wrench set T09/T10/T15/T20/T25/T27/T",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 235,
    "category": "Hand Tools",
    "name": "set of Allen keys 1.5mm - 10mm",
    "specs": "----",
    "unit": "set",
    "qty": "3"
  },
  {
    "sr": 236,
    "category": "Hand Tools",
    "name": "pipe wrench 1\"",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 237,
    "category": "Hand Tools",
    "name": "pipe wrench 2\"",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 238,
    "category": "Hand Tools",
    "name": "pump pliers 240mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 239,
    "category": "Hand Tools",
    "name": "locksmith's hammer 400 grams",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 240,
    "category": "Hand Tools",
    "name": "locksmith's hammer 1000 grams",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 241,
    "category": "Hand Tools",
    "name": "plastic hammer / soft-faced hammer",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 242,
    "category": "Hand Tools",
    "name": "sledgehammer 5Kg",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 243,
    "category": "Hand Tools",
    "name": "sets of screwdrivers, cross and slotted",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 244,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 6.3 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 245,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 8.3 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 246,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 10.4 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 247,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 12.4 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 248,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 16.5 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 249,
    "category": "General Mechanical & Miscellaneous",
    "name": "countersink bit 20.5 mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 250,
    "category": "General Mechanical & Miscellaneous",
    "name": "grain",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 251,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M4",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 252,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M5",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 253,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M6",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 254,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M8",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 255,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M10",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 256,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M12",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 257,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M14",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 258,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M16",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 259,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M20",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 260,
    "category": "Cutting & Drilling Accessories",
    "name": "tap M24",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 261,
    "category": "Hand Tools",
    "name": "Adjustable tap wrench M4-M12",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 262,
    "category": "Hand Tools",
    "name": "Adjustable tap wrench M5-M20",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 263,
    "category": "Hand Tools",
    "name": "Ratchet for tap M24",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 264,
    "category": "Hand Tools",
    "name": "flat chisels 175mm long",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 265,
    "category": "General Mechanical & Miscellaneous",
    "name": "scraper / spatula",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 266,
    "category": "General Mechanical & Miscellaneous",
    "name": "flat scraper",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 267,
    "category": "General Mechanical & Miscellaneous",
    "name": "triangular scraper",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 268,
    "category": "Hand Tools",
    "name": "6 piece set of pin punches",
    "specs": "----",
    "unit": "set",
    "qty": "1"
  },
  {
    "sr": 269,
    "category": "General Mechanical & Miscellaneous",
    "name": "nail iron 600mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 270,
    "category": "General Mechanical & Miscellaneous",
    "name": "nail iron 1500mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 271,
    "category": "General Mechanical & Miscellaneous",
    "name": "whetstone",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 272,
    "category": "General Mechanical & Miscellaneous",
    "name": "safety glasses",
    "specs": "----",
    "unit": "piece",
    "qty": "5"
  },
  {
    "sr": 273,
    "category": "General Mechanical & Miscellaneous",
    "name": "scriber",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 274,
    "category": "General Mechanical & Miscellaneous",
    "name": "set of files",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 275,
    "category": "General Mechanical & Miscellaneous",
    "name": "deburring hand tool",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 276,
    "category": "General Mechanical & Miscellaneous",
    "name": "hand brush",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 277,
    "category": "General Mechanical & Miscellaneous",
    "name": "dustpan",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 278,
    "category": "Hand Tools",
    "name": "welding shield + 1x slag hammer + 1x wire brush",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 279,
    "category": "Consumables & Chemicals",
    "name": "Oilcan 200ml",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 280,
    "category": "Hand Tools",
    "name": "3/4\" Allen key socket 17mm + 19mm + 22mm + 24mm",
    "specs": "----",
    "unit": "set",
    "qty": "je 2"
  },
  {
    "sr": 281,
    "category": "Hand Tools",
    "name": "Ratchet box 1/2\" with extensions + hexagonal inserts 10mm - 32mm",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 282,
    "category": "Hand Tools",
    "name": "1/2\" Allen key nut 8,10,12,14,17,19",
    "specs": "----",
    "unit": "set",
    "qty": "je 2"
  },
  {
    "sr": 283,
    "category": "General Mechanical & Miscellaneous",
    "name": "pallet truck 2 tons",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 284,
    "category": "General Mechanical & Miscellaneous",
    "name": "workbench with vice",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 285,
    "category": "General Mechanical & Miscellaneous",
    "name": "stop angle DIN 858 250mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 286,
    "category": "General Mechanical & Miscellaneous",
    "name": "stop angle DIN 858 500mm",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 287,
    "category": "Hardware & Fasteners",
    "name": "all-steel screw clamp G 16Z/2K 400mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 288,
    "category": "Hardware & Fasteners",
    "name": "all-steel screw clamp G 16Z/2K 800mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 289,
    "category": "General Mechanical & Miscellaneous",
    "name": "nitrogen pressure intensifier including hoses for filling the hydraulic accumulator with nitrogen",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 290,
    "category": "Hand Tools",
    "name": "open-end wrench set 6mm - 22mm",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 291,
    "category": "General Mechanical & Miscellaneous",
    "name": "wire stripper",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 292,
    "category": "General Mechanical & Miscellaneous",
    "name": "scriber",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 293,
    "category": "Hand Tools",
    "name": "socket wrench size 5-10mm",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 294,
    "category": "Cutting & Drilling Accessories",
    "name": "small side cutter",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 295,
    "category": "Cutting & Drilling Accessories",
    "name": "large side cutter",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 296,
    "category": "Hand Tools",
    "name": "Allen key set size. 1.5-10",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 297,
    "category": "Hand Tools",
    "name": "screwdriver set",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 298,
    "category": "General Mechanical & Miscellaneous",
    "name": "grain",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 299,
    "category": "General Mechanical & Miscellaneous",
    "name": "try square",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 300,
    "category": "Measuring & Testing Instruments",
    "name": "spirit level 250mm",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 301,
    "category": "General Mechanical & Miscellaneous",
    "name": "wooden folding rule",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 302,
    "category": "Hand Tools",
    "name": "tap wrench/ratchet",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 303,
    "category": "Cutting & Drilling Accessories",
    "name": "tap each M3-M10",
    "specs": "----",
    "unit": "set",
    "qty": "2"
  },
  {
    "sr": 304,
    "category": "Hand Tools",
    "name": "multi pliers",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 305,
    "category": "Hand Tools",
    "name": "pump pliers",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 306,
    "category": "Hand Tools",
    "name": "flat pliers",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 307,
    "category": "Hand Tools",
    "name": "needle nose pliers",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 308,
    "category": "Hand Tools",
    "name": "small locksmith hammer",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 309,
    "category": "General Mechanical & Miscellaneous",
    "name": "Benning MM3 measuring device",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 310,
    "category": "General Mechanical & Miscellaneous",
    "name": "Clamp ammeter for multimeter 'Benning CC1'",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 311,
    "category": "Measuring & Testing Instruments",
    "name": "caliper",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 312,
    "category": "Cutting & Drilling Accessories",
    "name": "tape measure 3 meters",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 313,
    "category": "General Mechanical & Miscellaneous",
    "name": "deburring hand tool",
    "specs": "----",
    "unit": "piece",
    "qty": "2"
  },
  {
    "sr": 314,
    "category": "General Mechanical & Miscellaneous",
    "name": "Molykote for assembling tie rods",
    "specs": "----",
    "unit": "Kg",
    "qty": "2"
  },
  {
    "sr": 315,
    "category": "Consumables & Chemicals",
    "name": "assembling grease",
    "specs": "----",
    "unit": "Kg",
    "qty": "10"
  },
  {
    "sr": 316,
    "category": "Consumables & Chemicals",
    "name": "Loctite 243",
    "specs": "----",
    "unit": "ml",
    "qty": "2000"
  },
  {
    "sr": 317,
    "category": "Consumables & Chemicals",
    "name": "cleaning solvent",
    "specs": "----",
    "unit": "Liter",
    "qty": "200"
  },
  {
    "sr": 318,
    "category": "Consumables & Chemicals",
    "name": "rust protection oil",
    "specs": "----",
    "unit": "Liter",
    "qty": "20"
  },
  {
    "sr": 319,
    "category": "General Mechanical & Miscellaneous",
    "name": "cleaning rags",
    "specs": "----",
    "unit": "Kg",
    "qty": "200"
  },
  {
    "sr": 320,
    "category": "Consumables & Chemicals",
    "name": "roll plastic foil to protect the floor",
    "specs": "----",
    "unit": "Rolen",
    "qty": "2"
  },
  {
    "sr": 321,
    "category": "General Mechanical & Miscellaneous",
    "name": "Pipe stamp for ram assembly min. height 1,300mm (see drawing 75-599.766)",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 322,
    "category": "Consumables & Chemicals",
    "name": "Hydraulic auxiliary unit (min. 300bar // oil capacity approx. 200 liters)",
    "specs": "----",
    "unit": "piece",
    "qty": "1"
  },
  {
    "sr": 323,
    "category": "Hardware & Fasteners",
    "name": "Hydraulic connection flange including screws and O-ring (see drawing 75-344.649)",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 324,
    "category": "Hardware & Fasteners",
    "name": "Hydraulic hoses (length 10 meters) for Ermeto screw connections Ã˜20",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 325,
    "category": "General Mechanical & Miscellaneous",
    "name": "Pressure stamp for commissioning Ã˜430mm (see drawing 75-605.429)",
    "specs": "----",
    "unit": "piece",
    "qty": "8"
  },
  {
    "sr": 326,
    "category": "Hardware & Fasteners",
    "name": "Various Ermeto screw connections (T-pieces, straight connectors, angle connectorsâ€¦..)",
    "specs": "----",
    "unit": "piece",
    "qty": "je4"
  },
  {
    "sr": 327,
    "category": "General Mechanical & Miscellaneous",
    "name": "Ermeto reduction 1\" to 3/4\"",
    "specs": "----",
    "unit": "piece",
    "qty": "4"
  },
  {
    "sr": 328,
    "category": "General Mechanical & Miscellaneous",
    "name": "Gantry system for installation and pull up the main cylinder to the press frame",
    "specs": "----",
    "unit": "",
    "qty": ""
  }
];
// 2. CONFIGURATION
const API_BASE = 'http://localhost:5000/api/price';

const SUPPLIERS = [
    // Existing 5
    { key: 'moglix', label: 'Moglix', icon: 'fas fa-store', cls: 'moglix' },
    { key: 'industrybuying', label: 'Industrybuying', icon: 'fas fa-industry', cls: 'industrybuying' },
    { key: 'lntsufin', label: 'L&T-SuFin', icon: 'fas fa-building', cls: 'lntsufin' },
    { key: 'amazonin', label: 'Amazon.in', icon: 'fab fa-amazon', cls: 'amazonin' },
    { key: 'flipkart', label: 'Flipkart', icon: 'fas fa-shopping-cart', cls: 'flipkart' },

    // NEW VENDORS
    { key: 'technocart', label: 'Technocart', icon: 'fas fa-microchip', cls: 'technocart' },
    { key: 'toolsdepot', label: 'Tools Depot', icon: 'fas fa-warehouse', cls: 'toolsdepot' },
    { key: 'sparevillage', label: 'SpareVillage', icon: 'fas fa-village', cls: 'sparevillage' },
    { key: 'mjvaluemart', label: 'MJ Valuemart', icon: 'fas fa-handshake', cls: 'mjvaluemart' },
];

const BATCH_SIZE = 3;
const REFRESH_DELAY = 500;

// 3. DOM REFERENCES (unchanged)
const grid = document.getElementById('toolGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const clearBtn = document.getElementById('clearFilters');
const resultCount = document.getElementById('resultCount');
const refreshBtn = document.getElementById('refreshBtn');
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const themeToggle = document.getElementById('themeToggle');
const apiStatus = document.getElementById('apiStatus');
const apiStatusText = document.getElementById('apiStatusText');

let currentData = [...toolsData];
let isRefreshing = false;

// 4. UTILITY FUNCTIONS
function buildSearchQuery(item) {
    let q = `${item.name} ${item.specs}`.replace(/----/g, '').replace(/\s+/g, ' ').trim();
    return encodeURIComponent(q);
}

function getInitials(name) {
    const words = name.split(' ');
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
}

function getSearchUrl(key, query) {
    const encoded = encodeURIComponent(query);
    const base = {
        // Existing
        moglix: `https://www.moglix.com/search?q=${encoded}`,
        industrybuying: `https://www.industrybuying.com/search?q=${encoded}`,
        lntsufin: `https://www.lntsufin.com/search?q=${encoded}`,
        amazonin: `https://www.amazon.in/s?k=${encoded}`,
        flipkart: `https://www.flipkart.com/search?q=${encoded}`,
        
        // NEW
        technocart: `https://www.technocart.com/search?q=${encoded}`,
        toolsdepot: `https://www.indiamart.com/search?q=${encoded}`,
        sparevillage: `https://www.sparevillage.com/SearchResultPage?product=${encoded}`,
        mjvaluemart: `https://www.mjvaluemart.com/search?q=${encoded}`,
    };
    return base[key] || '#';
}

function formatCurrency(amount) {
    if (!amount || amount === 'N/A' || amount === 'Click to search') return amount;
    return amount;
}

// 5. API CALLS (unchanged)
async function fetchPriceAndUrl(query, source = 'amazonin') {
    try {
        const resp = await fetch(`${API_BASE}?query=${encodeURIComponent(query)}&source=${source}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        return { 
            price: data.price || 'N/A', 
            url: data.url || '#',
            title: data.title || 'N/A'
        };
    } catch (err) {
        console.warn(`Fetch error for "${query}":`, err.message);
        return { price: '⚠️ Offline', url: '#', title: 'Error' };
    }
}

async function checkAPIStatus() {
    try {
        const resp = await fetch('http://localhost:5000/api/health');
        if (resp.ok) {
            apiStatus.className = 'status-dot online';
            apiStatusText.textContent = 'API Online';
            return true;
        }
    } catch {
        apiStatus.className = 'status-dot offline';
        apiStatusText.textContent = 'API Offline';
        return false;
    }
}

// 6. RENDER FUNCTIONS (unchanged, but now handles all suppliers)
function populateCategories(data) {
    const cats = [...new Set(data.map(d => d.category))].sort();
    categoryFilter.innerHTML = `<option value="all">📂 All Categories</option>`;
    cats.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        categoryFilter.appendChild(opt);
    });
}

function updateKPIs(data) {
    document.getElementById('totalItems').textContent = data.length;
    const uniqueCats = new Set(data.map(d => d.category)).size;
    document.getElementById('totalCategories').textContent = uniqueCats;
    const totalQty = data.reduce((sum, d) => sum + (Number(d.qty) || 0), 0);
    document.getElementById('totalQty').textContent = totalQty.toLocaleString();
    document.getElementById('totalSuppliers').textContent = SUPPLIERS.length;

    // Analytics section
    const analyticsTotalTools = document.getElementById('analyticsTotalTools');
    const analyticsCategories = document.getElementById('analyticsCategories');
    const analyticsSuppliers = document.getElementById('analyticsSuppliers');
    if (analyticsTotalTools) analyticsTotalTools.textContent = data.length;
    if (analyticsCategories) analyticsCategories.textContent = uniqueCats;
    if (analyticsSuppliers) analyticsSuppliers.textContent = SUPPLIERS.length;
}

function renderCards(data) {
    updateKPIs(data);

    if (data.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-box-open"></i>
                <h3>No tools match your filters</h3>
                <p style="color:var(--text-light);font-size:14px;">Try adjusting your search or category.</p>
            </div>
        `;
        resultCount.textContent = 'Showing 0 tools';
        return;
    }

    let html = '';
    data.forEach(item => {
        const query = buildSearchQuery(item);
        const initials = getInitials(item.name);
        const imgUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=1a4f73&color=fff&size=120&font-size=0.5`;

        let supplierButtons = '';
        SUPPLIERS.forEach(s => {
            const url = getSearchUrl(s.key, item.name + ' ' + item.specs);
            supplierButtons += `
                <a href="${url}" target="_blank" rel="noopener" class="supplier-btn ${s.cls}" title="Search on ${s.label}">
                    <i class="${s.icon}"></i> ${s.label}
                </a>
            `;
        });

        html += `
            <div class="tool-card" data-sr="${item.sr}" data-name="${item.name}" data-specs="${item.specs}" data-category="${item.category}">
                <div class="card-img">
                    <img src="${imgUrl}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'" />
                    <div class="initials">${initials}</div>
                </div>
                <div class="card-body">
                    <span class="tool-category">${item.category}</span>
                    <div class="tool-name">${item.name}</div>
                    <div class="tool-specs"><i class="fas fa-ruler" style="color:var(--text-light);margin-right:6px;"></i>${item.specs}</div>
                    <div class="price-row">
                        <span class="price-badge loading">⏳ Fetching...</span>
                        <a href="#" target="_blank" rel="noopener" class="buynow-btn" style="opacity:0.5;pointer-events:none;">
                            <i class="fas fa-shopping-bag"></i> Fetching...
                        </a>
                    </div>
                    <div class="tool-meta">
                        <span><strong>Qty:</strong> ${item.qty}</span>
                        <span><strong>Unit:</strong> ${item.unit}</span>
                        <span><strong>#${item.sr}</strong></span>
                    </div>
                    <div class="supplier-links">${supplierButtons}</div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
    resultCount.textContent = `Showing ${data.length} tools`;

    document.querySelectorAll('.card-img img').forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            const parent = this.closest('.card-img');
            const init = parent.querySelector('.initials');
            if (init) init.style.display = 'block';
        });
    });
}
// 6a. RENDER VENDOR GRID
function renderVendors() {
    const vendorGrid = document.getElementById('vendorGrid');
    if (!vendorGrid) return;

    // Vendor details with colours and descriptions
    const vendorDetails = {
        moglix: { icon: 'fas fa-store', color: '#1a3a5c', desc: 'Heavy Machinery & Equipment' },
        industrybuying: { icon: 'fas fa-industry', color: '#e31837', desc: 'MRO Spares & Consumables' },
        lntsufin: { icon: 'fas fa-building', color: '#003057', desc: 'Heavy Machinery & Construction' },
        amazonin: { icon: 'fab fa-amazon', color: '#ff9900', desc: 'General E-commerce' },
        flipkart: { icon: 'fas fa-shopping-cart', color: '#2874f0', desc: 'General E-commerce' },
        technocart: { icon: 'fas fa-microchip', color: '#0056a7', desc: 'Heavy Machinery & Equipment' },
        toolsdepot: { icon: 'fas fa-warehouse', color: '#e67e22', desc: 'Industrial Tooling & Consumables' },
        sparevillage: { icon: 'fas fa-village', color: '#27ae60', desc: 'MRO Spares & Consumables' },
        mjvaluemart: { icon: 'fas fa-handshake', color: '#8e44ad', desc: 'MRO Spares & Industrial Components' },
        snapdeal: { icon: 'fas fa-bag-shopping', color: '#ff6600', desc: 'General E-commerce' },
    };

    let html = '';
    SUPPLIERS.forEach(s => {
        const details = vendorDetails[s.key] || { icon: 'fas fa-store', color: '#94a3b8', desc: 'Industrial Supplier' };
        const searchUrl = getSearchUrl(s.key, 'tools');
        html += `
            <a href="${searchUrl}" target="_blank" rel="noopener" class="vendor-card">
                <span class="vendor-icon"><i class="${details.icon}"></i></span>
                <div class="vendor-name">${s.label}</div>
                <div class="vendor-desc">${details.desc}</div>
                <div class="vendor-color-bar" style="background:${details.color};"></div>
            </a>
        `;
    });

    vendorGrid.innerHTML = html;
}
// 7. FILTER LOGIC (unchanged)
function filterTools() {
    const term = searchInput.value.toLowerCase().trim();
    const cat = categoryFilter.value;

    const filtered = toolsData.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(term) ||
            item.specs.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term);
        const matchCat = cat === 'all' || item.category === cat;
        return matchSearch && matchCat;
    });

    currentData = filtered;
    renderCards(filtered);
}

searchInput.addEventListener('input', filterTools);
categoryFilter.addEventListener('change', filterTools);

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = 'all';
    filterTools();
});

// 8. REFRESH PRICES (unchanged)
async function refreshPrices() {
    if (isRefreshing) return;
    isRefreshing = true;
    
    refreshBtn.disabled = true;
    refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Fetching...';

    const apiOnline = await checkAPIStatus();
    if (!apiOnline) {
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Fetch Prices';
        isRefreshing = false;
        return;
    }

    const cards = document.querySelectorAll('.tool-card');
    const items = [];

    cards.forEach(card => {
        const name = card.dataset.name;
        const specs = card.dataset.specs;
        const query = `${name} ${specs}`.replace(/----/g, '').trim();
        if (query) {
            items.push({ card, query, sr: card.dataset.sr });
        }
    });

    let priceSum = 0;
    let priceCount = 0;

    for (let i = 0; i < items.length; i += BATCH_SIZE) {
        const batch = items.slice(i, i + BATCH_SIZE);

        await Promise.all(batch.map(async ({ card, query }) => {
            const badge = card.querySelector('.price-badge');
            const buyBtn = card.querySelector('.buynow-btn');

            if (!badge) return;

            badge.textContent = '⏳ ...';
            badge.className = 'price-badge loading';
            if (buyBtn) {
                buyBtn.textContent = '⏳ ...';
                buyBtn.style.opacity = '0.5';
                buyBtn.style.pointerEvents = 'none';
                buyBtn.href = '#';
            }

            const { price, url } = await fetchPriceAndUrl(query, 'amazonin');

            const displayPrice = formatCurrency(price);
            badge.textContent = displayPrice;
            badge.className = 'price-badge';
            
            if (price.includes('Error') || price.includes('Offline') || price === 'N/A') {
                badge.classList.add('error');
            } else {
                const cleanPrice = price.replace(/[₹,]/g, '').trim();
                const numPrice = parseFloat(cleanPrice);
                if (!isNaN(numPrice)) {
                    priceSum += numPrice;
                    priceCount++;
                }
            }

            if (buyBtn) {
                buyBtn.href = url;
                buyBtn.style.opacity = '1';
                buyBtn.style.pointerEvents = 'auto';
                if (url === '#' || url === getSearchUrl('amazonin', query)) {
                    buyBtn.style.background = '#94a3b8';
                    buyBtn.textContent = '🔍 Search';
                } else {
                    buyBtn.style.background = '#22c55e';
                    buyBtn.textContent = '🛒 Buy Now';
                }
            }
        }));

        if (i + BATCH_SIZE < items.length) {
            await new Promise(r => setTimeout(r, REFRESH_DELAY));
        }
    }

    const avgPrice = priceCount > 0 ? (priceSum / priceCount) : 0;
    const avgPriceEl = document.getElementById('avgPrice');
    if (avgPrice > 0) {
        avgPriceEl.textContent = `₹${avgPrice.toFixed(0)}`;
        avgPriceEl.classList.remove('loading');
    } else {
        avgPriceEl.textContent = '-';
    }

    refreshBtn.disabled = false;
    refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Fetch Prices';
    isRefreshing = false;
}

refreshBtn.addEventListener('click', refreshPrices);

// 9. SIDEBAR TOGGLE (unchanged)
sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    }
});

// 10. DARK / LIGHT MODE (unchanged)
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    if (newTheme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
}

themeToggle.addEventListener('click', toggleTheme);

const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
if (savedTheme === 'dark') {
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    icon.className = 'fas fa-sun';
    text.textContent = 'Light Mode';
}
// Settings page theme toggle
const settingsThemeToggle = document.getElementById('settingsThemeToggle');
if (settingsThemeToggle) {
    settingsThemeToggle.addEventListener('click', () => {
        themeToggle.click(); // Trigger the main theme toggle
    });
}
// 11. SIDEBAR NAVIGATION – Show/Hide Sections
const navLinks = document.querySelectorAll('.sidebar-nav a');
const sections = {
    dashboard: document.getElementById('section-dashboard'),
    vendors: document.getElementById('section-vendors'),
    analytics: document.getElementById('section-analytics'),
    settings: document.getElementById('section-settings'),
};

// Hide all sections
function hideAllSections() {
    Object.values(sections).forEach(section => {
        if (section) section.classList.remove('active');
    });
}

// Show a specific section
function showSection(sectionId) {
    hideAllSections();
    if (sections[sectionId]) {
        sections[sectionId].classList.add('active');
    }
    // Update active nav link
    document.querySelectorAll('.sidebar-nav li').forEach(li => li.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-nav a[data-section="${sectionId}"]`);
    if (activeLink) {
        activeLink.closest('li').classList.add('active');
    }
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
    }
}

// Add click handlers to nav links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.dataset.section;
        if (section && sections[section]) {
            showSection(section);
        }
    });
});

// Make showSection globally accessible (for other functions)
window.showSection = showSection;
// 12. INIT
function init() {
    populateCategories(toolsData);
    renderCards(toolsData);
    renderVendors();  // <-- ADD THIS LINE
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    checkAPIStatus();
    setTimeout(() => {
        refreshPrices();
    }, 1000);
    console.log('🏢 BALSONS RFQ Tool Searcher Pro v3.0 loaded.');
    console.log(`📦 ${toolsData.length} tools loaded.`);
    console.log(`🔗 ${SUPPLIERS.length} suppliers configured.`);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}