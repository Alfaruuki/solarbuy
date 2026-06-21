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
      { name: "Huawei Luna 2000 15kWh", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "15 kWh modular battery system. Works with SUN2000 inverters, 98% efficiency, IP65 rated.", price: "₦3,100,000", installment6: "₦517,000/mo", installment12: "₦258,000/mo", installment24: "₦129,000/mo", specs: ["15 kWh expandable capacity", "98% efficiency", "IP65 outdoor rated", "Modular up to 30 kWh"] },
      { name: "SunSynk 8kW Hybrid + Battery", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "8kW hybrid inverter with 10 kWh LFP battery. Popular in Nigeria for whole-home backup.", price: "₦2,950,000", installment6: "₦492,000/mo", installment12: "₦246,000/mo", installment24: "₦123,000/mo", specs: ["8 kW inverter output", "10 kWh LiFePO4 battery", "Dual MPPT tracker", "Parallel up to 3 units"] },
      { name: "Arnergy Solar 3.5kW", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Nigerian-made integrated solar system. 3.5kW with 7.2 kWh battery, designed for local conditions.", price: "₦1,850,000", installment6: "₦308,000/mo", installment12: "₦154,000/mo", installment24: "₦77,000/mo", specs: ["3.5 kW inverter", "7.2 kWh LFP battery", "Made in Nigeria", "1-year free maintenance"] },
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
      { name: "Phocos CX MPPT 100/20", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "100V 20A MPPT for small solar systems. High efficiency, rugged design for harsh climates.", price: "₦95,000", installment6: "₦16,000/mo", installment12: "₦8,000/mo", installment24: "₦4,000/mo", specs: ["100V max PV input", "20A charge current", "Rugged aluminum body", "5-year warranty"] },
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
      { name: "Victron MultiPlus-II 48V", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "5kVA 48V inverter/charger. Pure sine wave, PowerAssist technology, works off-grid or grid-tied.", price: "₦680,000", installment6: "₦113,000/mo", installment12: "₦57,000/mo", installment24: "₦28,000/mo", specs: ["5 kVA continuous power", "PowerAssist technology", "Pure sine wave output", "50A battery charger"] },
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
      { name: "DJI Power 1000", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "1,024 Wh portable station. 2,200W AC output, SDC port for fast DJI drone charging.", price: "₦980,000", installment6: "₦163,000/mo", installment12: "₦82,000/mo", installment24: "₦41,000/mo", specs: ["1,024 Wh capacity", "2,200W AC output", "SDC fast-charge port", "20 ms UPS switchover"] },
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
      { name: "Lumos Solar Home 200", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "Pay-as-you-go solar home kit. 200W panel + 4 lights + radio + phone charging. No upfront cost.", price: "₦185,000", installment6: "₦31,000/mo", installment12: "₦15,000/mo", installment24: "₦8,000/mo", specs: ["200W solar panel", "4× LED bulbs + radio", "USB phone charging", "Pay-as-you-go billing"] },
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
      { name: "Solar Panel Cleaning Kit", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "Professional cleaning kit with telescopic pole, soft brush, and deionizing water filter.", price: "₦65,000", installment6: "₦11,000/mo", installment12: "₦5,000/mo", installment24: "₦3,000/mo", specs: ["3 m telescopic pole", "Soft microfiber brush head", "Deionizing water cartridge", "Carry bag included"] },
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
      { name: "LONGi Hi-MO 5 540W", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "540W bifacial module with 21.2% efficiency. Hydrogenated N-type cell technology by LONGi.", price: "₦410,000", installment6: "₦68,000/mo", installment12: "₦34,000/mo", installment24: "₦17,000/mo", specs: ["540W rated power", "21.2% module efficiency", "N-type hydrogenated cell", "30-year linear degradation"] },
      { name: "PERC Half-Cell 480W", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "480W PERC half-cut. Lower temperature coefficient, better shade tolerance, 120 half-cells.", price: "₦350,000", installment6: "₦58,000/mo", installment12: "₦29,000/mo", installment24: "₦15,000/mo", specs: ["480W maximum rating", "120 half-cut PERC cells", "-0.34%/°C temp coefficient", "Improved shade tolerance"] },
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
      { name: "Pylontech US5000", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "4.8 kWh 48V lithium rack battery. 15-year design life, 6,000 cycles, works with most inverters.", price: "₦1,250,000", installment6: "₦208,000/mo", installment12: "₦104,000/mo", installment24: "₦52,000/mo", specs: ["4.8 kWh capacity", "48V nominal voltage", "6,000 cycle lifetime", "BMS communication ready"] },
    ],
  },
  {
    id: "cables",
    label: "Cables",
    icon: "🔌",
    items: [
      { name: "Solar Cable 4mm² 100m", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "TUV-certified PV1-F cable. Black/red pair, UV and ozone resistant, rated 1.8 kV DC.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["4mm² cross-section", "100 m length", "TUV PV1-F certified", "1.8 kV DC rated"] },
      { name: "Battery Cable 35mm² 1m", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "35mm² flexible copper cable pair. Pre-crimped M8 lugs, rated 200A, silicone jacket.", price: "₦45,000", installment6: "₦8,000/mo", installment12: "₦4,000/mo", installment24: "₦2,000/mo", specs: ["35mm² cross-section", "1 m pair length", "200A rated", "M8 lugs pre-crimped"] },
      { name: "PV Wire 10 AWG 100ft", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "UL-listed 10 AWG photovoltaic wire. 600V rated, sunlight resistant, for string wiring.", price: "₦75,000", installment6: "₦12,000/mo", installment12: "₦6,000/mo", installment24: "₦3,000/mo", specs: ["10 AWG thickness", "100 ft length", "600V rated", "UL listed PV wire"] },
      { name: "Grounding Cable 16mm² 20m", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Green/yellow 16mm² earth cable. Flexible copper, PVC jacket, for array grounding system.", price: "₦38,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦2,000/mo", specs: ["16mm² cross-section", "20 m length", "Green/yellow jacket", "Fine strand flexible"] },
    ],
  },
  {
    id: "electrical",
    label: "Electrical",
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
    id: "lighting",
    label: "Lighting",
    icon: "💡",
    items: [
      { name: "12V LED Bulb 9W E27", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "9W DC LED bulb, warm white 3000K. Equivalent to 60W incandescent, 50,000-hour lifespan.", price: "₦4,500", installment6: "₦1,000/mo", installment12: "₦0/mo", installment24: "₦0/mo", specs: ["9W power usage", "12V DC operation", "800 lumens output", "50,000 hour life"] },
      { name: "Solar Floodlight 100W", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "100W outdoor flood with remote panel. 8,000 lumens, motion sensor, dusk-to-dawn mode.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["100W LED output", "8,000 lumens", "Remote panel design", "Motion sensor + timer"] },
      { name: "LED Tube 18W DC", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "120 cm 18W LED tube, 12/24V DC. Direct wire, no ballast, 1,800 lumens, daylight white.", price: "₦12,000", installment6: "₦2,000/mo", installment12: "₦1,000/mo", installment24: "₦0/mo", specs: ["18W consumption", "1,800 lumens", "120 cm length", "Direct wire 12/24V DC"] },
      { name: "Solar Garden Light Set 4pk", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "4-pack stainless steel pathway lights. Built-in solar panel and battery, auto on at dusk.", price: "₦35,000", installment6: "₦6,000/mo", installment12: "₦3,000/mo", installment24: "₦1,000/mo", specs: ["4 lights per pack", "Stainless steel housing", "Integrated solar + battery", "Auto dusk-on"] },
      { name: "Solar Home Light Kit", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "Complete home kit: 3 bulbs + 10W panel + 6Ah battery. Phone charging USB port included.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["3× LED bulbs", "10W solar panel", "6Ah backup battery", "USB phone charging"] },
    ],
  },
  {
    id: "street",
    label: "Street Lights",
    icon: "🚦",
    items: [
      { name: "All-in-One Solar Street 60W", image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80", description: "60W integrated street light. Panel, battery, and LED in one unit, 6,000 lumens, motion sensor.", price: "₦320,000", installment6: "₦53,000/mo", installment12: "₦27,000/mo", installment24: "₦13,000/mo", specs: ["60W LED power", "6,000 lumens", "All-in-one design", "Motion sensor"] },
      { name: "Solar Street Light 100W", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "100W split-type solar street. 10,000 lumens, remote panel placement, 3 nights autonomy.", price: "₦480,000", installment6: "₦80,000/mo", installment12: "₦40,000/mo", installment24: "₦20,000/mo", specs: ["100W rated power", "10,000 lumens", "Split panel design", "3 nights autonomy"] },
      { name: "Solar Floodlight 200W", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", description: "200W high-power solar flood. 20,000 lumens, remote control timer, adjustable panel angle.", price: "₦125,000", installment6: "₦21,000/mo", installment12: "₦10,000/mo", installment24: "₦5,000/mo", specs: ["200W flood power", "20,000 lumens", "Remote timer control", "Adjustable panel angle"] },
      { name: "Motion Sensor Solar 50W", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "50W smart street light. PIR motion detection adjusts brightness, IP66, 36-hour backup.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["50W LED", "PIR motion sensor", "IP66 rated", "36-hour backup runtime"] },
    ],
  },
  {
    id: "mounting",
    label: "Mounting",
    icon: "🛠",
    items: [
      { name: "Tilt Mount Bracket Set", image: "https://images.unsplash.com/photo-1466611663907-b8c2e8c499a5?w=600&q=80", description: "Adjustable 15°–45° tilt brackets for 4 panels. Galvanized steel, pre-assembled hardware.", price: "₦95,000", installment6: "₦16,000/mo", installment12: "₦8,000/mo", installment24: "₦4,000/mo", specs: ["Fits 4 solar panels", "15°–45° tilt adjustment", "Galvanized steel", "Pre-assembled hardware"] },
      { name: "Ballasted Flat Roof Mount", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80", description: "Flat roof system, no penetration required. Holds 10° fixed tilt, wind-tunnel tested to 160 km/h.", price: "₦320,000", installment6: "₦53,000/mo", installment12: "₦27,000/mo", installment24: "₦13,000/mo", specs: ["Zero roof penetration", "10° fixed tilt angle", "Tested to 160 km/h wind", "Concrete ballast compatible"] },
      { name: "Pole Mount Kit Adjustable", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", description: "Top-of-pole mount for 4–8 panels. Galvanized steel, 360° azimuth, 15°–60° tilt adjustment.", price: "₦280,000", installment6: "₦47,000/mo", installment12: "₦23,000/mo", installment24: "₦12,000/mo", specs: ["Holds 4–8 panels", "360° rotation", "15°–60° tilt range", "Galvanized steel finish"] },
      { name: "Crimp Tool + Connectors Set", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80", description: "Professional MC4 crimping tool. Includes 20 pairs of connectors, ratcheting mechanism for precise crimps.", price: "₦65,000", installment6: "₦11,000/mo", installment12: "₦5,000/mo", installment24: "₦3,000/mo", specs: ["Ratcheting crimp tool", "20 pairs MC4 included", "Precision crimping dies", "Ergonomic handles"] },
      { name: "AC Combiner Box", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80", description: "4-string AC combiner with surge protection. NEMA 4X enclosure for outdoor installation.", price: "₦85,000", installment6: "₦14,000/mo", installment12: "₦7,000/mo", installment24: "₦4,000/mo", specs: ["4-string AC input", "Built-in surge protection", "NEMA 4X enclosure", "Outdoor rated"] },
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