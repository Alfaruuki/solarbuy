"use client"

import React from "react";

export type ProductItem = {
  name: string;
  image: string;
  description: string;
  specs: string[];
  price: string;
  installment6: string;
  installment12: string;
  installment24: string;
};

export type Tag = {
  id: string;
  label: string;
  icon: string;
  items: ProductItem[];
};

export const TAGS: Tag[] = [
  {
    id: "ess",
    label: "All-in-One ESS",
    icon: "🔋",
    items: [
      { name: "Tesla Powerwall 3", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "13.5 kWh capacity with built-in inverter. Seamless backup during outages with 11.5 kW continuous output.", price: "₦3,250,000", installment6: "₦542,000/mo", installment12: "₦271,000/mo", installment24: "₦135,000/mo", specs: ["13.5 kWh usable capacity", "11.5 kW continuous output", "Built-in inverter", "96% round-trip efficiency"] },
      { name: "LG RESU 16H Prime", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "16 kWh high-voltage lithium battery. Compact design, 90% depth of discharge, 10-year warranty.", price: "₦2,850,000", installment6: "₦475,000/mo", installment12: "₦238,000/mo", installment24: "₦119,000/mo", specs: ["16 kWh capacity", "450V nominal voltage", "90% depth of discharge", "10-year warranty"] },
      { name: "Sonnen Eco 20", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "20 kWh intelligent storage with smart energy management. Made in Germany, 10,000 cycle life.", price: "₦4,100,000", installment6: "₦683,000/mo", installment12: "₦342,000/mo", installment24: "₦171,000/mo", specs: ["20 kWh storage capacity", "10,000 cycles at 80% DoD", "Smart energy management", "Integrated battery inverter"] },
      { name: "Enphase IQ Battery 10T", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "10.08 kWh modular LFP battery. Grid-forming microinverter tech, indoor/outdoor rated.", price: "₦2,450,000", installment6: "₦408,000/mo", installment12: "₦204,000/mo", installment24: "₦102,000/mo", specs: ["10.08 kWh capacity", "3.84 kW continuous power", "LFP chemistry", "Indoor/outdoor rated IP55"] },
      { name: "BYD Battery-Box HVM", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "Scalable 8.3–22.1 kWh per tower. Cobalt-free lithium iron phosphate cells for safety.", price: "₦2,680,000", installment6: "₦447,000/mo", installment12: "₦223,000/mo", installment24: "₦112,000/mo", specs: ["8.3–22.1 kWh scalable", "Cobalt-free LFP cells", "Operating range -10°C to +50°C", "5-year product warranty"] },
    ],
  },
  {
    id: "charge",
    label: "Charge Controllers",
    icon: "⚡",
    items: [
      { name: "Victron SmartSolar MPPT 150/100", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "150V PV input, 100A charge. Bluetooth built-in, ultra-fast MPPT tracking, 98% peak efficiency.", price: "₦485,000", installment6: "₦81,000/mo", installment12: "₦40,000/mo", installment24: "₦20,000/mo", specs: ["150V max PV input", "100A charge current", "98% peak efficiency", "Bluetooth built-in"] },
      { name: "Outback Flexmax FM80", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "80A MPPT controller for 12–60V systems. Field-proven in off-grid installations worldwide.", price: "₦520,000", installment6: "₦87,000/mo", installment12: "₦43,000/mo", installment24: "₦22,000/mo", specs: ["80A output current", "12–60V system voltage", "150V max PV open circuit", "5-year warranty"] },
      { name: "EPEVER Tracer 4210AN", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "40A MPPT, 100V max PV. Budget-friendly with RS485 communication for remote monitoring.", price: "₦185,000", installment6: "₦31,000/mo", installment12: "₦15,000/mo", installment24: "₦8,000/mo", specs: ["40A rated current", "100V max PV voltage", "RS485 communication", "LCD display included"] },
      { name: "Renogy Rover 60A MPPT", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "60A 12/24/36/48V auto-detect. Die-cast aluminum housing, temperature compensation built in.", price: "₦275,000", installment6: "₦46,000/mo", installment12: "₦23,000/mo", installment24: "₦11,000/mo", specs: ["60A rating", "12–48V auto-detect", "Die-cast aluminum housing", "Temperature compensation"] },
      { name: "Morningstar TriStar TS-60", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "60A PWM controller. Industrial-grade, IP20 rated, trusted for telecom and remote sites.", price: "₦320,000", installment6: "₦53,000/mo", installment12: "₦27,000/mo", installment24: "₦13,000/mo", specs: ["60A PWM charging", "12/24/48V systems", "IP20 industrial rating", "5-year warranty"] },
    ],
  },
  {
    id: "inv",
    label: "Inverters",
    icon: "🔌",
    items: [
      { name: "SMA Sunny Boy 7.7 kW", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "7.7 kW grid-tie string inverter. Secure Power Supply for backup during daylight outages.", price: "₦890,000", installment6: "₦148,000/mo", installment12: "₦74,000/mo", installment24: "₦37,000/mo", specs: ["7.7 kW AC output", "Secure Power Supply", "98% peak efficiency", "24-hour monitoring"] },
      { name: "Fronius Primo 8.2 kW", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "8.2 kW single-phase with SnapINverter design. Wi-Fi and Ethernet connectivity standard.", price: "₦945,000", installment6: "₦158,000/mo", installment12: "₦79,000/mo", installment24: "₦39,000/mo", specs: ["8.2 kW maximum output", "SnapINverter design", "Wi-Fi + Ethernet", "MPPT voltage range 150-800V"] },
      { name: "SolarEdge HD-Wave SE7600H", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "7.6 kW HD-Wave technology inverter. Works with power optimizers for panel-level MPPT.", price: "₦1,050,000", installment6: "₦175,000/mo", installment12: "₦88,000/mo", installment24: "₦44,000/mo", specs: ["7.6 kW output", "HD-Wave technology", "Panel-level MPPT", "99% weighted efficiency"] },
      { name: "Growatt SPF 5000 ES", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "5 kW 48V off-grid inverter/charger. Built-in MPPT solar charger, pure sine wave output.", price: "₦420,000", installment6: "₦70,000/mo", installment12: "₦35,000/mo", installment24: "₦18,000/mo", specs: ["5 kW rated power", "48V DC system", "Built-in 80A MPPT", "Pure sine wave output"] },
      { name: "Deye 8kW Hybrid Inverter", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "8 kW single-phase hybrid. Dual MPPT, 48V battery, grid-tie and off-grid modes supported.", price: "₦1,150,000", installment6: "₦192,000/mo", installment12: "₦96,000/mo", installment24: "₦48,000/mo", specs: ["8 kW rated output", "Dual MPPT trackers", "48V battery voltage", "Grid-tie + off-grid modes"] },
    ],
  },
  {
    id: "portgen",
    label: "Portable Gen",
    icon: "🔋",
    items: [
      { name: "Jackery Explorer 2000 Pro", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "2,160 Wh LiFePO4 station. 2,200W AC output, solar recharge in 2.5 hours via 6× SolarSaga panels.", price: "₦1,850,000", installment6: "₦308,000/mo", installment12: "₦154,000/mo", installment24: "₦77,000/mo", specs: ["2,160 Wh capacity", "2,200W AC inverter", "LiFePO4 battery", "2.5 hr solar recharge"] },
      { name: "EcoFlow Delta Pro", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "3.6 kWh expandable to 25 kWh. 3,600W output, X-Boost to 4,500W for heavy appliances.", price: "₦2,200,000", installment6: "₦367,000/mo", installment12: "₦183,000/mo", installment24: "₦92,000/mo", specs: ["3.6 kWh base capacity", "3,600W AC output", "X-Boost 4,500W", "Expandable to 25 kWh"] },
      { name: "Bluetti AC200MAX", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "2,048 Wh modular power. Dual MPPT accepts up to 1,400W solar, 30A RV outlet built-in.", price: "₦1,650,000", installment6: "₦275,000/mo", installment12: "₦138,000/mo", installment24: "₦69,000/mo", specs: ["2,048 Wh capacity", "Dual 700W MPPT", "30A RV outlet", "Modular expansion ready"] },
      { name: "Goal Zero Yeti 1500X", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "1,516 Wh lithium station. 2,000W AC inverter, MPPT charge controller, Wi-Fi monitoring.", price: "₦1,420,000", installment6: "₦237,000/mo", installment12: "₦118,000/mo", installment24: "₦59,000/mo", specs: ["1,516 Wh capacity", "2,000W pure sine wave", "Integrated MPPT", "Wi-Fi monitoring app"] },
      { name: "Anker PowerHouse 767", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "2,048 Wh GaNPrime technology. 2,400W output, 5-year warranty, quiet 30dB operation.", price: "₦1,980,000", installment6: "₦330,000/mo", installment12: "₦165,000/mo", installment24: "₦82,000/mo", specs: ["2,048 Wh capacity", "2,400W AC output", "GaNPrime technology", "30 dB quiet operation"] },
    ],
  },
  {
    id: "bundles",
    label: "Bundles",
    icon: "📦",
    items: [
      { name: "Starter Solar Kit 3kW", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "3 kW system: 8× 450W panels + 5 kW inverter + roof mounts. Ideal for small homes.", price: "₦3,800,000", installment6: "₦633,000/mo", installment12: "₦317,000/mo", installment24: "₦158,000/mo", specs: ["3,600W total panel capacity", "8× 450W monocrystalline panels", "5 kW hybrid inverter", "Complete mounting hardware"] },
      { name: "Home Complete 5kW", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "5 kW kit: 12× panels + hybrid inverter + 10 kWh battery. Full home backup ready.", price: "₦5,200,000", installment6: "₦867,000/mo", installment12: "₦433,000/mo", installment24: "₦217,000/mo", specs: ["5,400W panel capacity", "12× 450W panels", "10 kWh battery storage", "Full home backup"] },
      { name: "Off-Grid Cabin Bundle", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "2.4 kW off-grid: panels, MPPT controller, inverter, 5 kWh battery. Remote living ready.", price: "₦2,850,000", installment6: "₦475,000/mo", installment12: "₦238,000/mo", installment24: "₦119,000/mo", specs: ["2,400W solar array", "5 kWh lithium battery", "MPPT charge controller", "Pure sine wave inverter"] },
      { name: "Business Solar 10kW", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "10 kW commercial: 24× bifacial panels + 10 kW inverter. Reduce operational costs 80%.", price: "₦8,950,000", installment6: "₦1,492,000/mo", installment12: "₦746,000/mo", installment24: "₦373,000/mo", specs: ["10,800W total capacity", "24× bifacial panels", "10 kW three-phase inverter", "80% cost reduction"] },
      { name: "Premium 7.2kW + Battery", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "7.2 kW premium: PERC panels + hybrid inverter + 15 kWh battery. Zero-bill potential.", price: "₦6,500,000", installment6: "₦1,083,000/mo", installment12: "₦542,000/mo", installment24: "₦271,000/mo", specs: ["7,200W panel capacity", "15 kWh battery storage", "Premium PERC panels", "Zero electricity bill"] },
    ],
  },
  {
    id: "accessories",
    label: "Accessories",
    icon: "🔧",
    items: [
      { name: "MC4 Connectors Pack", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "20-pair male/female MC4 connectors. IP67 rated, UV-resistant, compatible with all standard panels.", price: "₦38,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦2,000/mo", specs: ["20 pairs included", "IP67 weatherproof rating", "UV-resistant housing", "Compatible with all panels"] },
      { name: "Mounting Rails Kit", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "Anodized aluminum rails, 4× 2.4 m. Includes L-feet, T-bolts, and end caps for 4 panels.", price: "₦125,000", installment6: "₦21,000/mo", installment12: "₦10,000/mo", installment24: "₦5,000/mo", specs: ["4× 2.4 m aluminum rails", "Anodized corrosion resistant", "Includes all mounting hardware", "Fits 4 standard panels"] },
      { name: "AC Combiner Box", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "4-string AC combiner with surge protection. NEMA 4X enclosure for outdoor installation.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["4-string AC input", "Built-in surge protection", "NEMA 4X enclosure", "Outdoor rated"] },
      { name: "Solar Cable 6mm² 100m", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Double-insulated PV1-F cable. UV and weather resistant, rated for 90°C continuous use.", price: "₦165,000", installment6: "₦28,000/mo", installment12: "₦14,000/mo", installment24: "₦7,000/mo", specs: ["6mm² cross-section", "100 m length", "PV1-F certified", "90°C temperature rating"] },
      { name: "Grounding Lug Set", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "10-pack tin-plated copper lugs. Accepts 6–14 AWG wire, mounts to panel frames directly.", price: "₦22,000", installment6: "₦4,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["10 lugs per pack", "Tin-plated copper", "Accepts 6–14 AWG", "Panel frame direct mount"] },
    ],
  },
  {
    id: "freezer",
    label: "Freezers",
    icon: "❄",
    items: [
      { name: "DC Solar Freezer 100L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "100L chest freezer, 12/24V DC. Consumes only 0.5 kWh/day, perfect for off-grid vaccine storage.", price: "₦420,000", installment6: "₦70,000/mo", installment12: "₦35,000/mo", installment24: "₦18,000/mo", specs: ["100 L capacity", "12/24V DC operation", "0.5 kWh daily consumption", "Vaccine storage certified"] },
      { name: "AC/DC Chest Freezer 200L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "200L dual-voltage freezer. Auto-switches between AC and DC, holds temperature 48 hrs without power.", price: "₦580,000", installment6: "₦97,000/mo", installment12: "₦48,000/mo", installment24: "₦24,000/mo", specs: ["200 L chest capacity", "AC/DC dual voltage", "48 hr temperature hold", "Auto-switching controller"] },
      { name: "Solar Upright Freezer 150L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "150L upright with 4 shelves. DC compressor, digital thermostat, lockable door for security.", price: "₦520,000", installment6: "₦87,000/mo", installment12: "₦43,000/mo", installment24: "₦22,000/mo", specs: ["150 L upright", "4 wire shelves", "DC brushless compressor", "Lockable door"] },
      { name: "Mini Solar Cooler 50L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "50L portable cooler/freezer. Runs on 12V car or solar, weighs 8 kg, great for camping.", price: "₦195,000", installment6: "₦32,000/mo", installment12: "₦16,000/mo", installment24: "₦8,000/mo", specs: ["50 L capacity", "8 kg lightweight", "12V DC operation", "Portable dual-use cooler"] },
      { name: "Commercial Solar Freezer 400L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "400L commercial chest. Heavy-duty DC compressor, dual-lid design, 5-year compressor warranty.", price: "₦1,250,000", installment6: "₦208,000/mo", installment12: "₦104,000/mo", installment24: "₦52,000/mo", specs: ["400 L commercial capacity", "Heavy-duty DC compressor", "Dual-lid design", "5-year compressor warranty"] },
    ],
  },
  {
    id: "appliances",
    label: "Appliances",
    icon: "🏠",
    items: [
      { name: "Solar DC Ceiling Fan", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "56-inch DC ceiling fan. Consumes 25W, remote control, 3-speed settings, silent operation.", price: "₦65,000", installment6: "₦11,000/mo", installment12: "₦5,000/mo", installment24: "₦3,000/mo", specs: ["56-inch blade span", "25W power consumption", "Remote control included", "3-speed reversible motor"] },
      { name: "Solar TV 32\" 12V", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "32-inch LED TV, 12V DC direct. Built-in digital tuner, HDMI, USB playback, 30W consumption.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["32-inch LED display", "12V DC direct input", "30W low consumption", "Built-in digital tuner"] },
      { name: "DC Air Conditioner 1.5HP", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "1.5 HP DC inverter split AC. Runs directly on solar panels, cools 20 m² room efficiently.", price: "₦1,350,000", installment6: "₦225,000/mo", installment12: "₦112,000/mo", installment24: "₦56,000/mo", specs: ["1.5 HP cooling capacity", "DC inverter technology", "Cools 20 m² room", "1,200W peak power"] },
      { name: "Solar Water Pump 1HP", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "1 HP DC submersible pump. Lifts water 60 m, flow rate 3,000 L/hr, dry-run protection.", price: "₦380,000", installment6: "₦63,000/mo", installment12: "₦32,000/mo", installment24: "₦16,000/mo", specs: ["1 HP motor power", "60 m lift capacity", "3,000 L/hr flow rate", "Dry-run protection"] },
      { name: "Solar Refrigerator 150L", image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80", description: "150L DC fridge/freezer combo. Brushless compressor, consumes 0.4 kWh/day, 5 temperature zones.", price: "₦650,000", installment6: "₦108,000/mo", installment12: "₦54,000/mo", installment24: "₦27,000/mo", specs: ["150 L total capacity", "0.4 kWh daily usage", "Brushless compressor", "5 adjustable zones"] },
    ],
  },
  {
    id: "panels",
    label: "Panels",
    icon: "☀",
    items: [
      { name: "Monocrystalline 450W", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "450W half-cut mono PERC. 22.6% efficiency, 25-year power output warranty, 144 cells.", price: "₦290,000", installment6: "₦48,000/mo", installment12: "₦24,000/mo", installment24: "₦12,000/mo", specs: ["450W maximum power", "22.6% efficiency", "25-year output warranty", "144 half-cut cells"] },
      { name: "Bifacial 550W Panel", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "550W dual-glass bifacial. Generates up to 25% more from reflected light, 30-year lifespan.", price: "₦420,000", installment6: "₦70,000/mo", installment12: "₦35,000/mo", installment24: "₦18,000/mo", specs: ["550W rated power", "Dual-glass construction", "25% additional rear gain", "30-year expected lifespan"] },
      { name: "Polycrystalline 330W", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "330W 72-cell poly panel. Economical choice for large arrays, positive power tolerance.", price: "₦165,000", installment6: "₦28,000/mo", installment12: "₦14,000/mo", installment24: "₦7,000/mo", specs: ["330W output", "72 multicrystalline cells", "Positive tolerance 0–+5W", "1,990 × 1,956 mm size"] },
      { name: "Portable Folding 200W", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "200W foldable monocrystalline. Weighs 6 kg, folds to briefcase size, built-in USB outputs.", price: "₦380,000", installment6: "₦63,000/mo", installment12: "₦32,000/mo", installment24: "₦16,000/mo", specs: ["200W unfolded power", "6 kg portable weight", "Built-in MC4 + USB", "Folds to briefcase size"] },
      { name: "PERC Half-Cell 480W", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "480W PERC half-cut. Lower temperature coefficient, better shade tolerance, 120 half-cells.", price: "₦350,000", installment6: "₦58,000/mo", installment12: "₦29,000/mo", installment24: "₦15,000/mo", specs: ["480W maximum rating", "120 half-cut PERC cells", "-0.34%/°C temp coefficient", "Improved shade tolerance"] },
    ],
  },
  {
    id: "support",
    label: "Support Items",
    icon: "🛠",
    items: [
      { name: "Tilt Mount Bracket Set", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Adjustable 15°–45° tilt brackets for 4 panels. Galvanized steel, pre-assembled hardware.", price: "₦95,000", installment6: "₦16,000/mo", installment12: "₦8,000/mo", installment24: "₦4,000/mo", specs: ["Fits 4 solar panels", "15°–45° tilt adjustment", "Galvanized steel", "Pre-assembled hardware"] },
      { name: "Ballasted Flat Roof Mount", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "Flat roof system, no penetration required. Holds 10° fixed tilt, wind-tunnel tested to 160 km/h.", price: "₦320,000", installment6: "₦53,000/mo", installment12: "₦27,000/mo", installment24: "₦13,000/mo", specs: ["Zero roof penetration", "10° fixed tilt angle", "Tested to 160 km/h wind", "Concrete ballast compatible"] },
      { name: "Pole Mount Kit Adjustable", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "Top-of-pole mount for 4–8 panels. Galvanized steel, 360° azimuth, 15°–60° tilt adjustment.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["Holds 4–8 panels", "360° rotation", "15°–60° tilt range", "Galvanized steel finish"] },
      { name: "Rail Splice Kit 10-Pack", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "Splice connectors for joining mounting rails. Includes self-tapping screws and grounding pins.", price: "₦45,000", installment6: "₦8,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["10 splices per pack", "Self-tapping screws", "Grounding pins included", "Universal rail fit"] },
      { name: "End Clamp Set 30mm", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "10-pair 30mm anodized end clamps. Fits standard framed panels, EPDM rubber padding included.", price: "₦32,000", installment6: "₦5,000/mo", installment12: "₦3,000/mo", installment24: "₦1,000/mo", specs: ["10 pairs (20 clamps)", "30mm frame thickness", "Anodized aluminum", "EPDM rubber padding"] },
    ],
  },
  {
    id: "batt",
    label: "Batteries",
    icon: "🔋",
    items: [
      { name: "Lithium 48V 200Ah", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "10.24 kWh LiFePO4 battery. Built-in BMS, 6,000+ cycles at 80% DoD, wall or floor mount.", price: "₦1,850,000", installment6: "₦308,000/mo", installment12: "₦154,000/mo", installment24: "₦77,000/mo", specs: ["10.24 kWh capacity", "48V 200Ah", "6,000+ cycles", "Built-in BMS"] },
      { name: "LiFePO4 24V 100Ah", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "2.56 kWh 24V lithium pack. Compact 19-inch rack size, parallel up to 4 units for 10 kWh.", price: "₦580,000", installment6: "₦97,000/mo", installment12: "₦48,000/mo", installment24: "₦24,000/mo", specs: ["2.56 kWh capacity", "24V 100Ah", "19-inch rack mount", "Parallel up to 4 units"] },
      { name: "Gel Deep Cycle 12V 200Ah", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Maintenance-free gel battery. 1,200 cycles at 50% DoD, spill-proof for indoor use.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["12V 200Ah", "1,200 cycles at 50% DoD", "Spill-proof sealed", "Maintenance-free"] },
      { name: "AGM Battery 12V 150Ah", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "Sealed AGM deep cycle. Low self-discharge, vibration resistant, ideal for solar backup.", price: "₦195,000", installment6: "₦32,000/mo", installment12: "₦16,000/mo", installment24: "₦8,000/mo", specs: ["12V 150Ah", "Deep cycle rated", "Low self-discharge", "Vibration resistant"] },
      { name: "Sodium-Ion 48V 100Ah", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "Next-gen sodium-ion battery. Safer chemistry, wider temp range (-20°C to +60°C), abundant materials.", price: "₦950,000", installment6: "₦158,000/mo", installment12: "₦79,000/mo", installment24: "₦40,000/mo", specs: ["48V 100Ah", "-20°C to +60°C range", "Sodium-ion chemistry", "Non-flammable cells"] },
    ],
  },
  {
    id: "cableacc",
    label: "Cable Acc.",
    icon: "🔌",
    items: [
      { name: "Solar Cable 4mm² 100m", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "TUV-certified PV1-F cable. Black/red pair, UV and ozone resistant, rated 1.8 kV DC.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["4mm² cross-section", "100 m length", "TUV PV1-F certified", "1.8 kV DC rated"] },
      { name: "Extension Cable 10m MC4", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "Pre-made 10 m 4mm² extension. MC4 male-to-female connectors, plug and play ready.", price: "₦32,000", installment6: "₦5,000/mo", installment12: "₦3,000/mo", installment24: "₦1,000/mo", specs: ["10 m length", "4mm² cable", "MC4 male/female ends", "Plug-and-play ready"] },
      { name: "Y-Branch Connector Pair", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "MC4 Y-branch for parallel wiring. Rated 1000V/30A, simplifies string configurations.", price: "₦15,000", installment6: "₦2,000/mo", installment12: "₦1,000/mo", installment24: "₦1,000/mo", specs: ["1,000V rated", "30A max current", "Parallel connection", "UV-stabilized material"] },
      { name: "Cable Gland Waterproof", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "IP68 nylon cable glands, 10-pack. For routing cables through enclosures and junction boxes.", price: "₦12,000", installment6: "₦2,000/mo", installment12: "₦1,000/mo", installment24: "₦0/mo", specs: ["10 glands per pack", "IP68 waterproof", "Nylon construction", "For 6–14mm cable"] },
      { name: "Crimp Tool + Connectors", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "Professional MC4 crimping tool. Includes 20 pairs of connectors, ratcheting mechanism for precise crimps.", price: "₦65,000", installment6: "₦11,000/mo", installment12: "₦5,000/mo", installment24: "₦3,000/mo", specs: ["Ratcheting crimp tool", "20 pairs MC4 included", "Precision crimping dies", "Ergonomic handles"] },
    ],
  },
  {
    id: "elecacc",
    label: "Elec. Acc.",
    icon: "⚙",
    items: [
      { name: "AC Disconnect Switch 30A", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "NEMA 3R outdoor rated AC disconnect. 30A, 600V, lockable handle for safety compliance.", price: "₦55,000", installment6: "₦9,000/mo", installment12: "₦5,000/mo", installment24: "₦2,000/mo", specs: ["30A rated current", "600V AC", "NEMA 3R outdoor", "Lockable handle"] },
      { name: "DC Isolator 600V 32A", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "IP66 DC rotary isolator. Breaks load under fault conditions, required by IEC standards.", price: "₦48,000", installment6: "₦8,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["32A rating", "600V DC", "IP66 weatherproof", "IEC 60947-3 certified"] },
      { name: "Surge Protection Device", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "Type 2 AC surge protector. Protects inverter from grid surges, replaceable cartridge module.", price: "₦35,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦1,000/mo", specs: ["Type 2 protection", "AC side rated", "Replaceable cartridge", "Visual status indicator"] },
      { name: "Residual Current Device", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "30 mA RCD breaker, 2-pole. Essential safety device for AC side of solar installation.", price: "₦28,000", installment6: "₦5,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["30 mA sensitivity", "2-pole 40A", "AC type RCD", "DIN rail mount"] },
      { name: "Busbar Copper 150A", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "Tinned copper busbar with 8 studs. Rated 150A continuous, for battery bank consolidation.", price: "₦42,000", installment6: "₦7,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["150A continuous rating", "8 terminal studs", "Tinned copper", "Battery bank use"] },
    ],
  },
  {
    id: "dccables",
    label: "DC Cables",
    icon: "🔌",
    items: [
      { name: "Battery Cable 35mm² 1m", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "35mm² flexible copper cable pair. Pre-crimped M8 lugs, rated 200A, silicone jacket.", price: "₦45,000", installment6: "₦8,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["35mm² cross-section", "1 m pair length", "200A rated", "M8 lugs pre-crimped"] },
      { name: "PV Wire 10 AWG 100ft", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "UL-listed 10 AWG photovoltaic wire. 600V rated, sunlight resistant, for string wiring.", price: "₦75,000", installment6: "₦12,000/mo", installment12: "₦6,000/mo", installment24: "₦3,000/mo", specs: ["10 AWG thicknes", "100 ft length", "600V rated", "UL listed PV wire"] },
      { name: "Battery Interconnect 50mm²", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "50mm² inter-battery links, 30 cm. Tin-plated lugs both ends, flexible for tight spaces.", price: "₦28,000", installment6: "₦5,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["50mm² heavy duty", "30 cm length", "Tin-plated lugs", "Flexible strand construction"] },
      { name: "Pre-made MC4 Cable Set", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "5× 2 m MC4 cables with connectors. 4mm² cross-section, ready for panel interconnection.", price: "₦55,000", installment6: "₦9,000/mo", installment12: "₦5,000/mo", installment24: "₦2,000/mo", specs: ["5× 2 m cables", "4mm² cross-section", "MC4 terminated ends", "Pre-assembled ready"] },
      { name: "Grounding Cable 16mm² 20m", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "Green/yellow 16mm² earth cable. Flexible copper, PVC jacket, for array grounding system.", price: "₦38,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦2,000/mo", specs: ["16mm² cross-section", "20 m length", "Green/yellow jacket", "Fine strand flexible"] },
    ],
  },
  {
    id: "led",
    label: "LED Lighting",
    icon: "💡",
    items: [
      { name: "12V LED Bulb 9W E27", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "9W DC LED bulb, warm white 3000K. Equivalent to 60W incandescent, 50,000-hour lifespan.", price: "₦4,500", installment6: "₦1,000/mo", installment12: "₦0/mo", installment24: "₦0/mo", specs: ["9W power usage", "12V DC operation", "800 lumens output", "50,000 hour life"] },
      { name: "Solar Floodlight 100W", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "100W outdoor flood with remote panel. 8,000 lumens, motion sensor, dusk-to-dawn mode.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["100W LED output", "8,000 lumens", "Remote panel design", "Motion sensor + timer"] },
      { name: "LED Tube 18W DC", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "120 cm 18W LED tube, 12/24V DC. Direct wire, no ballast, 1,800 lumens, daylight white.", price: "₦12,000", installment6: "₦2,000/mo", installment12: "₦1,000/mo", installment24: "₦0/mo", specs: ["18W consumption", "1,800 lumens", "120 cm length", "Direct wire 12/24V DC"] },
      { name: "LED Strip 5m 12V Warm", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "5 m self-adhesive LED strip, 2700K. 300 SMD LEDs, cuttable every 3 LEDs, IP65 rated.", price: "₦18,000", installment6: "₦3,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["5 m length", "300 SMD 5050 LEDs", "IP65 waterproof", "Cuttable per 3 LEDs"] },
      { name: "Solar Garden Light Set 4pk", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "4-pack stainless steel pathway lights. Built-in solar panel and battery, auto on at dusk.", price: "₦35,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦1,000/mo", specs: ["4 lights per pack", "Stainless steel housing", "Integrated solar + battery", "Auto dusk-on"] },
    ],
  },
  {
    id: "lighting",
    label: "Lighting",
    icon: "💡",
    items: [
      { name: "Solar Home Light Kit", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Complete home kit: 3 bulbs + 10W panel + 6Ah battery. Phone charging USB port included.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["3× LED bulbs", "10W solar panel", "6Ah backup battery", "USB phone charging"] },
      { name: "Outdoor Wall Sconce DC", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "12V DC outdoor wall light. Die-cast aluminum, IP54, integrated 8W LED, modern black finish.", price: "₦42,000", installment6: "₦7,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["8W integrated LED", "12V DC supply", "IP54 weather rating", "Die-cast aluminum body"] },
      { name: "Ceiling Panel Light 24W", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "24W square DC panel light. 2,400 lumens, 600×600 mm grid compatible, flicker-free driver.", price: "₦28,000", installment6: "₦5,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["24W output", "2,400 lumens", "600×600 mm size", "Flicker-free driver"] },
      { name: "Solar Powered Desk Lamp", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "Portable study lamp with integrated solar panel. 3 brightness levels, 8-hour runtime, USB output.", price: "₦25,000", installment6: "₦4,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["Integrated solar panel", "3 brightness levels", "8-hour runtime", "USB output port"] },
      { name: "Emergency Light 12V DC", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "Dual-head emergency spotlight. Auto-on during power loss, 12V DC with backup battery.", price: "₦18,000", installment6: "₦3,000/mo", installment12: "₦2,000/mo", installment24: "₦1,000/mo", specs: ["Dual LED heads", "Automatic power-on", "12V DC input", "Built-in backup battery"] },
    ],
  },
  {
    id: "street",
    label: "Street Lights",
    icon: "🚦",
    items: [
      { name: "All-in-One Solar Street 60W", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "60W integrated street light. Panel, battery, and LED in one unit, 6,000 lumens, motion sensor.", price: "₦320,000", installment6: "₦53,000/mo", installment12: "₦27,000/mo", installment24: "₦13,000/mo", specs: ["60W LED power", "6,000 lumens", "All-in-one design", "Motion sensor"] },
      { name: "Solar Street Light 100W", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "100W split-type solar street. 10,000 lumens, remote panel placement, 3 nights autonomy.", price: "₦480,000", installment6: "₦80,000/mo", installment12: "₦40,000/mo", installment24: "₦20,000/mo", specs: ["100W rated power", "10,000 lumens", "Split panel design", "3 nights autonomy"] },
      { name: "Split Solar Street 80W", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "80W street with separate solar panel. LiFePO4 battery, aluminum housing, 5 m pole included.", price: "₦520,000", installment6: "₦87,000/mo", installment12: "₦43,000/mo", installment24: "₦22,000/mo", specs: ["80W LED output", "LiFePO4 battery", "Aluminum housing", "5 m pole included"] },
      { name: "Solar Floodlight 200W", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "200W high-power solar flood. 20,000 lumens, remote control timer, adjustable panel angle.", price: "₦125,000", installment6: "₦21,000/mo", installment12: "₦10,000/mo", installment24: "₦5,000/mo", specs: ["200W flood power", "20,000 lumens", "Remote timer control", "Adjustable panel angle"] },
      { name: "Motion Sensor Solar 50W", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "50W smart street light. PIR motion detection adjusts brightness, IP66, 36-hour backup.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["50W LED", "PIR motion sensor", "IP66 rated", "36-hour backup runtime"] },
    ],
  },
];

type FloatingTagsProps = {
  onSelect: (tag: Tag) => void;
};

export default function FloatingTags({ onSelect }: FloatingTagsProps) {
  return (
    <>
      <div className="floating-tag tag-left-top" role="button" onClick={() => onSelect(TAGS[0])}>
        <span className="ft-icon">{TAGS[0].icon}</span>
        <span className="ft-label">{TAGS[0].label}</span>
      </div>
      <div className="floating-tag tag-left-mid" role="button" onClick={() => onSelect(TAGS[1])}>
        <span className="ft-icon">{TAGS[1].icon}</span>
        <span className="ft-label">{TAGS[1].label}</span>
      </div>
      <div className="floating-tag tag-left-bottom" role="button" onClick={() => onSelect(TAGS[2])}>
        <span className="ft-icon">{TAGS[2].icon}</span>
        <span className="ft-label">{TAGS[2].label}</span>
      </div>
      <div className="floating-tag tag-right-top" role="button" onClick={() => onSelect(TAGS[3])}>
        <span className="ft-icon">{TAGS[3].icon}</span>
        <span className="ft-label">{TAGS[3].label}</span>
      </div>
      <div className="floating-tag tag-right-mid" role="button" onClick={() => onSelect(TAGS[4])}>
        <span className="ft-icon">{TAGS[4].icon}</span>
        <span className="ft-label">{TAGS[4].label}</span>
      </div>
      <div className="floating-tag tag-right-bottom" role="button" onClick={() => onSelect(TAGS[5])}>
        <span className="ft-icon">{TAGS[5].icon}</span>
        <span className="ft-label">{TAGS[5].label}</span>
      </div>
    </>
  );
}