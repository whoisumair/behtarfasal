'use strict';

const CROPS = [
  { name: 'Wheat', season: 'rabi', soils: ['loam', 'clay', 'silt'], water: 'medium', temp: [12, 25], rain: [150, 400], sowing: 'Nov–Dec', note: 'Pakistan\'s main Rabi staple; reliable on loam with tube-well irrigation.' },
  { name: 'Mustard', season: 'rabi', soils: ['loam', 'sandy'], water: 'low', temp: [10, 25], rain: [100, 300], sowing: 'Oct–Nov', note: 'Low water need and good oilseed price; suits lighter soils.' },
  { name: 'Chickpea (Chana)', season: 'rabi', soils: ['sandy', 'loam'], water: 'low', temp: [15, 30], rain: [100, 350], sowing: 'Oct–Nov', note: 'Drought-tolerant pulse that also fixes nitrogen in the soil.' },
  { name: 'Potato', season: 'rabi', soils: ['loam', 'silt'], water: 'high', temp: [15, 25], rain: [200, 500], sowing: 'Oct / Jan', note: 'High return per acre where water and cool nights are available.' },
  { name: 'Cotton', season: 'kharif', soils: ['loam', 'clay'], water: 'medium', temp: [25, 38], rain: [300, 700], sowing: 'Apr–May', note: 'Cash crop for hot plains; needs timely sprays and picking labour.' },
  { name: 'Rice', season: 'kharif', soils: ['clay', 'silt'], water: 'high', temp: [25, 35], rain: [600, 1500], sowing: 'May–Jun (nursery)', note: 'Only where standing water can be maintained all season.' },
  { name: 'Maize', season: 'kharif', soils: ['loam', 'silt'], water: 'medium', temp: [21, 32], rain: [300, 600], sowing: 'Feb–Mar / Jul–Aug', note: 'Fast-growing feed and food crop; two crops a year are possible.' },
  { name: 'Sugarcane', season: 'kharif', soils: ['loam', 'clay', 'silt'], water: 'high', temp: [25, 38], rain: [500, 1200], sowing: 'Feb–Mar / Sep–Oct', note: 'Long-duration crop; lock the land for a full year, so plan cash flow.' },
  { name: 'Mung Bean', season: 'kharif', soils: ['sandy', 'loam'], water: 'low', temp: [25, 38], rain: [150, 400], sowing: 'Jun–Jul', note: 'Short-duration pulse for low-water fields; improves soil health.' },
];

const WATER_RANK = { low: 1, medium: 2, high: 3 };

function scoreCrop(crop, field) {
  if (crop.season !== field.season) return null;
  let score = 0;
  const reasons = [];
  if (crop.soils.includes(field.soil)) { score += 30; reasons.push(`suits ${field.soil} soil`); }
  const waterGap = WATER_RANK[field.water] - WATER_RANK[crop.water];
  if (waterGap >= 0) { score += 30; reasons.push('your water supply covers its need'); }
  else if (waterGap === -1) { score += 12; reasons.push('possible, but water will be tight'); }
  else reasons.push('needs much more water than you have');
  if (field.temp >= crop.temp[0] && field.temp <= crop.temp[1]) { score += 20; reasons.push('temperature is in its ideal range'); }
  else if (Math.abs(field.temp - crop.temp[0]) <= 4 || Math.abs(field.temp - crop.temp[1]) <= 4) { score += 10; reasons.push('temperature is close to ideal'); }
  if (field.rain >= crop.rain[0] && field.rain <= crop.rain[1]) { score += 20; reasons.push('rainfall matches its requirement'); }
  else if (field.rain < crop.rain[0]) { score += 8; reasons.push('rainfall is low, irrigation must cover the gap'); }
  return { ...crop, score, reasons };
}

function recommend(field) {
  return CROPS.map((c) => scoreCrop(c, field)).filter(Boolean)
    .sort((a, b) => b.score - a.score).slice(0, 3);
}

if (typeof module !== 'undefined') module.exports = { recommend, CROPS };

if (typeof document !== 'undefined') {
  document.getElementById('recommendBtn').addEventListener('click', () => {
    const field = {
      soil: document.getElementById('soil').value,
      season: document.getElementById('season').value,
      water: document.getElementById('water').value,
      temp: parseFloat(document.getElementById('temp').value),
      rain: parseFloat(document.getElementById('rain').value),
    };
    document.getElementById('results').innerHTML = recommend(field).map((c, i) => `
      <article class="crop">
        <div class="row"><h3>${i + 1}. ${c.name}</h3><span class="score">${c.score}/100 match</span></div>
        <p>${c.note}</p>
        <p class="meta">Sowing: ${c.sowing} · Why: ${c.reasons.join('; ')}.</p>
      </article>`).join('');
  });
}
