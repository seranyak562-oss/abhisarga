import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleGalleryIndex,
  filterGalleryByCategory,
  formatStudioTime,
  validateConsultationForm,
} from './studioLogic';

test('cycleGalleryIndex wraps cleanly in both directions', () => {
  assert.equal(cycleGalleryIndex(0, 'next', 4), 1);
  assert.equal(cycleGalleryIndex(3, 'next', 4), 0);
  assert.equal(cycleGalleryIndex(0, 'prev', 4), 3);
  assert.equal(cycleGalleryIndex(2, 'prev', 4), 1);
  assert.equal(cycleGalleryIndex(0, 'next', 0), 0);
});

test('filterGalleryByCategory handles All and specific categories', () => {
  const sample = [
    { id: '1', category: 'Residence' },
    { id: '2', category: 'Architecture' },
    { id: '3', category: 'Interior' },
  ];
  assert.equal(filterGalleryByCategory(sample, 'All').length, 3);
  assert.deepEqual(
    filterGalleryByCategory(sample, 'architecture').map((i) => i.id),
    ['2'],
  );
});

test('formatStudioTime returns formatted time and handles invalid zone gracefully', () => {
  const fixedDate = new Date('2026-06-01T12:00:00Z');
  const ist = formatStudioTime(fixedDate, 'Asia/Kolkata');
  assert.equal(ist.includes('5:30'), true);
  assert.equal(formatStudioTime(fixedDate, 'Invalid/Zone'), '12:00 PM');
});

test('validateConsultationForm rejects empty/invalid inputs and accepts complete inquiries', () => {
  const invalid = validateConsultationForm({
    name: '',
    email: 'not-an-email',
    scope: '',
    location: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.scope);
  assert.ok(invalid.errors.message);

  const valid = validateConsultationForm({
    name: 'Aarav Mehta',
    email: 'aarav@example.com',
    scope: 'Interiors',
    location: 'Gurugram',
    message: 'Full interior architecture for a 7,500 sq ft residence in DLF Phase 5.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
