import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getRouteSeo,
  normalizePathname,
  parseAppRoute,
  validateInquirySubmission,
} from './siteRouter';

test('normalizePathname strips trailing slashes, query strings, and normalizes case', () => {
  assert.equal(normalizePathname('/Construction/'), '/construction');
  assert.equal(normalizePathname('/projects/shloka?ref=hero#top'), '/projects/shloka');
  assert.equal(normalizePathname('/'), '/');
});

test('parseAppRoute resolves every Abhisarga section and dynamic project routes', () => {
  assert.deepEqual(parseAppRoute('/'), { name: 'home', path: '/' });
  assert.deepEqual(parseAppRoute('/construction'), { name: 'construction', path: '/construction' });
  assert.deepEqual(parseAppRoute('/development'), { name: 'development', path: '/development' });
  assert.deepEqual(parseAppRoute('/marquee'), { name: 'marquee', path: '/marquee' });
  assert.deepEqual(parseAppRoute('/architecture'), { name: 'architecture', path: '/architecture' });
  assert.deepEqual(parseAppRoute('/design'), { name: 'design', path: '/design' });
  assert.deepEqual(parseAppRoute('/management'), { name: 'management', path: '/management' });
  assert.deepEqual(parseAppRoute('/projects'), { name: 'projects', path: '/projects' });
  assert.deepEqual(parseAppRoute('/projects/the-hub'), {
    name: 'project-detail',
    path: '/projects/the-hub',
    slug: 'the-hub',
  });
  assert.deepEqual(parseAppRoute('/privacy'), { name: 'privacy', path: '/privacy' });
  assert.deepEqual(parseAppRoute('/terms'), { name: 'terms', path: '/terms' });
  assert.deepEqual(parseAppRoute('/unknown/nested/route'), { name: 'home', path: '/' });
});

test('getRouteSeo builds specific branded titles for fixed and dynamic project routes', () => {
  const detail = parseAppRoute('/projects/shloka');
  const meta = getRouteSeo(detail, 'Shloka');
  assert.match(meta.title, /Shloka \| ABHISARGA/);
  assert.match(meta.description, /Shloka/);
});

test('validateInquirySubmission rejects invalid names or emails and accepts valid payloads', () => {
  const invalid = validateInquirySubmission({
    name: 'A',
    email: 'invalid-email',
    interest: 'Residential Projects',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);

  const valid = validateInquirySubmission({
    name: 'Aarav Mehta',
    email: 'aarav@abhisarga.com',
    interest: 'Residential Projects',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
