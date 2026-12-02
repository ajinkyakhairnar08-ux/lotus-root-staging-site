// Unsplash photos used on the service pages. Every id below was confirmed to load, and the
// description comes from Unsplash's own caption for that photo. Hosted on images.unsplash.com
// (already allowed in next.config.ts). Free to use under the Unsplash licence.

type Photo = { id: string; alt: string };

export const PHOTOS: Record<string, Photo> = {
  // construction and site
  "site-team": { id: "1541888946425-d81bb19240f5", alt: "Construction team standing together on a building site" },
  "site-hardhat": { id: "1587582423116-ec07293f0395", alt: "Construction worker in a hard hat on a building frame" },
  "site-workers": { id: "1768926968986-a88590ce5025", alt: "Construction workers in hard hats and safety vests on site" },
  "tablet-hardhat": { id: "1659353588681-a3584fce131d", alt: "Engineer in a yellow hard hat reviewing a tablet on site" },
  crane: { id: "1535732759880-bbd5c7265e3f", alt: "Tower crane against the sky" },
  "crane-city": { id: "1485083269755-a7b559a4fe5e", alt: "Cranes above city buildings under construction" },
  "unfinished-building": { id: "1545994107-d7823d40abb8", alt: "Building under construction" },
  // drawings, models and design
  "architect-draft": { id: "1503387762-592deb58ef4e", alt: "Architect drafting with a pencil and ruler" },
  "blueprint-draft": { id: "1503387837-b154d5074bd2", alt: "Person drafting on a blueprint" },
  "blueprint-elevation": { id: "1721244654392-9c912a6eb236", alt: "Blueprint of a building elevation with windows" },
  "blueprints-tools": { id: "1603901622056-0a5bee231395", alt: "Architectural blueprints with drafting pencils and a ruler" },
  "blueprints-spread": { id: "1762146828422-50a8bd416d3c", alt: "Architectural blueprints spread out on a surface" },
  "caliper-drawings": { id: "1764737734436-7eb904d3a4ab", alt: "Measuring technical drawings with a dial caliper" },
  "review-plans": { id: "1608303588026-884930af2559", alt: "Team reviewing architectural blueprints at a desk" },
  "model-building": { id: "1653164579768-ea97833b3b03", alt: "Architectural model of a building" },
  "floor-plan": { id: "1786550860329-f813516e9705", alt: "Top-down floor plan of a house" },
  "cad-screens": { id: "1747999918007-e3442cabb23a", alt: "Designer working across multiple computer screens" },
  "cad-desk": { id: "1783540108072-7e4e4007856e", alt: "Dual monitors on a modern design studio desk" },
  "drawing-city": { id: "1644158767445-79390e879319", alt: "Blue technical drawing of a city with skyscrapers" },
  "modern-interior": { id: "1758800601052-37b407129be1", alt: "Modern wooden interior with curved architectural elements" },
  "glass-tower": { id: "1783674134357-e3f9945d3e7d", alt: "Modern glass skyscraper against a clear blue sky" },
  "glass-building": { id: "1621831337128-35676ca30868", alt: "White and blue glass-walled building" },
  // surveying and scanning
  "surveyor-station": { id: "1766830110938-0ea8a6d78ecb", alt: "Surveyor using a total station in a field" },
  "scanner-tripod": { id: "1682663810771-89d21838530f", alt: "Survey instrument on a tripod in front of a construction site" },
  "scanner-3d": { id: "1752056012968-5b094676afa9", alt: "3D scanner capturing an object" },
  // data centre
  "dc-aisle": { id: "1584169417032-d34e8d805e8b", alt: "Data centre aisle with metal equipment racks" },
  "dc-rack-lights": { id: "1762163516269-3c143e04175c", alt: "Server rack with blinking green lights" },
  "dc-racks": { id: "1695668548342-c0c1ad479aee", alt: "Rack of servers in a server room" },
  "dc-cabinets": { id: "1784652852605-6945598f2af3", alt: "Data centre with rows of white server cabinets" },
  "dc-fans": { id: "1782094673136-5198a372980c", alt: "Close-up of server cooling fans in a data centre" },
  "dc-cables": { id: "1558494949-ef010cbdcc31", alt: "Structured network cabling" },
  // electrical
  "elec-switchbox": { id: "1544724569-5f546fd6f2b5", alt: "Electrical switch box with circuit breakers and wiring" },
  "elec-testing": { id: "1758101755915-462eddc23f57", alt: "Electrician testing an electrical panel with a multimeter" },
  "elec-panel": { id: "1780034766312-73825064806c", alt: "Open industrial electrical control panel" },
  "industrial-ceiling": { id: "1766984702553-be155b143c80", alt: "Industrial ceiling with lighting and building services" },
  // mechanical, plumbing, fire
  "duct-run": { id: "1615309662243-70f6df917b59", alt: "Metal ventilation ductwork" },
  "vent-pipe": { id: "1574334292321-4844f63aefef", alt: "Vent pipe and ductwork" },
  "pipes-building": { id: "1707596830261-9c6138a6dd3b", alt: "Pipes and services inside a building" },
  "pipes-metal": { id: "1538474705339-e87de81450e8", alt: "Metal pipes" },
  "plumb-exposed": { id: "1768321913920-d3ac011e0683", alt: "Exposed plumbing pipes and electrical conduit in a wall" },
  "plumb-wall": { id: "1768321918210-a775e4c88f08", alt: "Plumbing and electrical work inside a wall under construction" },
  "pipes-valves": { id: "1650551182991-b07558247564", alt: "Pipes and valves in a plant room" },
  "valves-red": { id: "1759148414485-5f624fe9d1ea", alt: "Row of industrial valves with red wheels" },
  extinguisher: { id: "1585585825759-979ec75438cc", alt: "Red fire extinguisher mounted on a white wall" },
  "hydrant-valve": { id: "1577678923709-758495cb4497", alt: "Red and grey hydrant gate valve" },
  "hydrant-site": { id: "1687694820364-9d250c054cb2", alt: "Fire main in a building under construction" },
  "valve-gauge": { id: "1761758674188-2b8e4c89c5e2", alt: "Red valve with a pressure gauge" },
  "ceiling-install": { id: "1785682118449-21da8825754d", alt: "Construction worker on a lift installing ceiling components" },
  // places and digital
  "london-aerial": { id: "1513635269975-59663e0ac1ad", alt: "Aerial view of the London skyline" },
  "big-ben": { id: "1486299267070-83823f5448dd", alt: "Big Ben, London" },
  "manchester-aerial": { id: "1515586838455-8f8f940d6853", alt: "Aerial view of city centre buildings" },
  "liverpool-hall": { id: "1566328386822-c11d1b46d320", alt: "Historic waterfront building" },
  "liverpool-clock": { id: "1566328386707-8d4e0a5f945e", alt: "Large building with a clock on the top" },
  "glasgow-spire": { id: "1783372634047-32c7858287b6", alt: "Contemporary building with a curved roof and a tall spire" },
  "glasgow-dome": { id: "1638553556180-bc9142c14b7a", alt: "Tall building with a golden dome" },
  "seo-laptop": { id: "1460925895917-afdab827c52f", alt: "Laptop showing website analytics charts" },
  "seo-team": { id: "1522071820081-009f0129c71c", alt: "Team working together on laptops around a table" },
  "seo-workshop": { id: "1552664730-d307ca884978", alt: "Team planning a strategy with sticky notes on a wall" },
  "seo-strategy": { id: "1533750349088-cd871a92f312", alt: "Marketing strategy notes and books on a desk" },
  analytics: { id: "1551288049-bebda4e38f71", alt: "Graphs of performance analytics on a laptop screen" },
};

export function photoUrl(key: string, width = 1200): string {
  const p = PHOTOS[key];
  if (!p) throw new Error(`Unknown photo key: ${key}`);
  return `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=${width}&q=75`;
}

export function photoAlt(key: string): string {
  return PHOTOS[key]?.alt ?? "";
}
