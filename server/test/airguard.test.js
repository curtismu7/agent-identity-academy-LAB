import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { VERTICALS, DEFAULT_VERTICAL, DEFAULT_CAST, verticalFrom, loadCast, fill, unfilled } from '../src/cast.js';
import { buildStory, USER_TOKEN, AGENT_TOKEN, EXCHANGED_TOKEN } from '../src/story.js';
import { DIAGRAM_NAMES, buildDiagram, rawDiagram } from '../src/diagramData.js';
import { AIRLINE, flightNumber, findRetiredNames } from '../src/brand/airlineBrand.js';

const ROOT = new URL('../../', import.meta.url);
const readRoot = (p) => fs.readFileSync(new URL(p, ROOT), 'utf8');

// Brands and words that belong to the other packs, the earlier airline names and the earlier banking story.
const RETIRED = /Fabrikam|Northwind|Contoso|Harbor|Vellum|Meridian|Skyline Air|Tessera|bank|accounts:|portfolio|investment/i;

const TOKENS = ['castBrand', 'castAgentId', 'castClientId', 'castHost'];

test('there are four packs and airlines is the default (the shared airline brand)', () => {
  assert.deepEqual(Object.keys(VERTICALS).sort(), ['airlines', 'finance', 'health', 'retail']);
  assert.equal(DEFAULT_VERTICAL, 'airlines');
  assert.equal(fill('{{castBrand}}', DEFAULT_CAST), AIRLINE.name);
  assert.equal(DEFAULT_CAST.castHost, AIRLINE.host);
});

test('every pack defines exactly the four tokens, and the airlines pack fills them with no undefined token', () => {
  for (const [id, pack] of Object.entries(VERTICALS)) assert.deepEqual(Object.keys(pack).sort(), [...TOKENS].sort(), id);
  const text = TOKENS.map((t) => `{{${t}}}`).join(' ');
  assert.deepEqual(unfilled(text, VERTICALS.airlines), []);
  assert.ok(!/\{\{/.test(fill(text, VERTICALS.airlines)));
});

test('an unknown vertical falls back to airlines; the older packs still render their own brand', () => {
  assert.equal(verticalFrom('no-such-vertical'), 'airlines');
  assert.equal(loadCast(null, 'no-such-vertical').castBrand, AIRLINE.name);
  assert.equal(loadCast(null, 'finance').castBrand, 'Fabrikam Bank');
  assert.equal(loadCast(null, 'health').castBrand, 'Contoso Health');
  assert.equal(loadCast(null, 'retail').castBrand, 'Northwind Retail');
});

test('a saved customer config still overrides the brand on top of a pack', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'aia-cast-')), 'customer.config.json');
  fs.writeFileSync(f, JSON.stringify({ cast: { brand: 'Example Co', host: 'exampleco' } }));
  const c = loadCast(f, 'finance');
  assert.equal(c.castBrand, 'Example Co');
  assert.equal(c.castHost, 'exampleco');
  assert.equal(c.castAgentId, 'payments-agent');
});

test('the default story is the airline story: brand, agent id and sample claims', () => {
  const s = JSON.stringify(buildStory());
  assert.ok(s.includes(AIRLINE.name), 'the story names the airline from the brand file');
  assert.ok(s.includes(flightNumber(214)), 'flight ids come from flightNumber()');
  assert.ok(!/\{\{/.test(s), 'no unfilled token reaches the page');
  assert.equal(AGENT_TOKEN.sub, DEFAULT_CAST.castAgentId);
  assert.equal(AGENT_TOKEN.sub, 'passenger-chat-agent');
  assert.equal(USER_TOKEN.client_id, `${AIRLINE.host}-web`);
  assert.equal(EXCHANGED_TOKEN.scope, 'itinerary:read');
});

test('no old-brand, retired-airline or banking wording anywhere in the airline run (story, diagrams, talk track, content pack)', () => {
  const story = JSON.stringify(buildStory());
  assert.doesNotMatch(story, RETIRED);
  for (const name of DIAGRAM_NAMES) {
    assert.doesNotMatch(JSON.stringify(rawDiagram(name)), RETIRED, `diagram ${name}`);
    assert.doesNotMatch(JSON.stringify(buildDiagram(DEFAULT_CAST, name)), RETIRED, `built diagram ${name}`);
  }
  assert.doesNotMatch(readRoot('docs/talk-track.md'), RETIRED, 'docs/talk-track.md');
  assert.doesNotMatch(readRoot('content-pack.json'), RETIRED, 'content-pack.json');
  assert.doesNotMatch(readRoot('README.md'), RETIRED, 'README.md');
});

test('the rendered airline run names no retired airline name (findRetiredNames over story, diagrams, talk track, content pack, README)', () => {
  const texts = {
    story: JSON.stringify(buildStory()),
    'docs/talk-track.md': readRoot('docs/talk-track.md'),
    'content-pack.json': readRoot('content-pack.json'),
    'README.md': readRoot('README.md'),
  };
  for (const name of DIAGRAM_NAMES) {
    const built = buildDiagram({}, name);
    texts[`diagram ${name}`] = JSON.stringify(built);
    assert.ok(!/\{\{/.test(texts[`diagram ${name}`]), `diagram ${name}: no unfilled token reaches the page`);
  }
  for (const [where, text] of Object.entries(texts)) assert.deepEqual(findRetiredNames(text), [], where);
  assert.ok(JSON.stringify(buildDiagram({}, 'aia-digital-assistant')).includes(AIRLINE.name), 'the diagram the page loads names the airline');
});

test('a customer config brand still wins over the airline default, in the cast and in a built diagram', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'aia-cast-')), 'customer.config.json');
  fs.writeFileSync(f, JSON.stringify({ cast: { brand: 'Example Co' } }));
  const c = loadCast(f);
  assert.equal(c.castBrand, 'Example Co');
  assert.equal(c.castHost, AIRLINE.host);
  const d = JSON.stringify(buildDiagram(c, 'aia-digital-assistant'));
  assert.ok(d.includes('Example Co MCP') && !d.includes(AIRLINE.name));
});

test('customer.config.example.json (JSON, cannot import the brand) names the airline from the brand file', () => {
  const { cast } = JSON.parse(readRoot('customer.config.example.json'));
  assert.equal(cast.brand, AIRLINE.name);
  assert.equal(cast.host, AIRLINE.host);
});
