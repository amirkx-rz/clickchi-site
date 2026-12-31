import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  formatCopiedLabel,
  isSafeExternalUrl,
  toggleFaqId,
  toPersianDigits,
} from './siteHelpers';
import { BRAND, PROJECTS } from '../data/siteContent';

test('toPersianDigits converts ASCII numerals accurately', () => {
  assert.equal(toPersianDigits(1404), '۱۴۰۴');
  assert.equal(toPersianDigits('Step 01 of 03'), 'Step ۰۱ of ۰۳');
  assert.equal(toPersianDigits(''), '');
});

test('filterProjects returns all projects for "all" and filters specific categories', () => {
  const all = filterProjects(PROJECTS, 'all');
  assert.equal(all.length, PROJECTS.length);

  const qrOnly = filterProjects(PROJECTS, 'qr');
  assert.equal(qrOnly.length, 1);
  assert.equal(qrOnly[0].id, 'yasin-king-food');
  assert.equal(qrOnly[0].liveUrl, BRAND.yasinMenuUrl);

  const catalogOnly = filterProjects(PROJECTS, 'catalog');
  assert.equal(catalogOnly.length, 1);
  assert.equal(catalogOnly[0].category, 'catalog');
});

test('toggleFaqId opens a closed item and closes an already open item', () => {
  assert.equal(toggleFaqId(null, 'faq-delivery'), 'faq-delivery');
  assert.equal(toggleFaqId('faq-delivery', 'faq-delivery'), null);
  assert.equal(toggleFaqId('faq-delivery', 'faq-pricing'), 'faq-pricing');
});

test('isSafeExternalUrl permits http/https and rejects unsafe protocols', () => {
  assert.equal(isSafeExternalUrl(BRAND.instagramUrl), true);
  assert.equal(isSafeExternalUrl(BRAND.yasinMenuUrl), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,hi'), false);
  assert.equal(isSafeExternalUrl(undefined), false);
});

test('formatCopiedLabel switches cleanly between idle and copied states', () => {
  assert.equal(formatCopiedLabel(false, 'کپی آیدی اینستاگرام'), 'کپی آیدی اینستاگرام');
  assert.equal(formatCopiedLabel(true, 'کپی آیدی اینستاگرام'), 'کپی شد');
});
