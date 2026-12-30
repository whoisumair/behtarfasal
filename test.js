const assert = require('node:assert');
const { recommend } = require('./app.js');

const rabi = recommend({ soil: 'loam', season: 'rabi', water: 'medium', temp: 20, rain: 250 });
assert.strictEqual(rabi[0].name, 'Wheat');
assert.ok(rabi.every((c) => c.season === 'rabi'));

const dry = recommend({ soil: 'sandy', season: 'kharif', water: 'low', temp: 32, rain: 200 });
assert.strictEqual(dry[0].name, 'Mung Bean');

const wet = recommend({ soil: 'clay', season: 'kharif', water: 'high', temp: 30, rain: 900 });
assert.ok(['Rice', 'Sugarcane'].includes(wet[0].name));

console.log('All BehtarFasal recommendation tests passed.');
