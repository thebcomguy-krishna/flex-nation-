import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterGalleryItems,
  formatEnquiryWhatsAppMessage,
  validateEnquiryForm,
  type EnquiryFormValues,
} from './enquiry';
import { GALLERY_ITEMS } from '../data/clubData';

test('validateEnquiryForm rejects empty required fields with clear messages', () => {
  const result = validateEnquiryForm({
    fullName: '   ',
    phone: '',
    email: '',
    membershipInterest: '',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    notes: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.membershipInterest);
});

test('validateEnquiryForm rejects malformed email and short phone numbers', () => {
  const result = validateEnquiryForm({
    fullName: 'Aarav Rao',
    phone: '91485',
    email: 'invalid-email',
    membershipInterest: 'Annual Membership',
    preferredTime: 'Evening (5:00 PM – 9:00 PM)',
    notes: '',
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, undefined);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
});

test('validateEnquiryForm accepts valid Indian phone formats and email', () => {
  const validValues: EnquiryFormValues = {
    fullName: 'Meera Nair',
    phone: '+91 91485 26555',
    email: 'meera.nair@example.com',
    membershipInterest: 'Monthly Membership',
    preferredTime: 'Morning (6:00 AM – 11:00 AM)',
    notes: 'Interested in strength floor and sauna access.',
  };

  const result = validateEnquiryForm(validValues);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppUrl strips formatting from phone number and encodes message', () => {
  const url = buildWhatsAppUrl('+91 91485-26555', 'Hello Flex Nation & Team!');
  assert.equal(
    url,
    'https://wa.me/919148526555?text=Hello%20Flex%20Nation%20%26%20Team!'
  );
});

test('formatEnquiryWhatsAppMessage includes all submitted enquiry details', () => {
  const msg = formatEnquiryWhatsAppMessage({
    fullName: 'Vikram Singh',
    phone: '9876543210',
    email: 'vikram@example.com',
    membershipInterest: 'Personal Training & Trial',
    preferredTime: 'Midday (11:00 AM – 5:00 PM)',
    notes: 'Looking for 1-on-1 strength coaching.',
  });

  assert.match(msg, /Personal Training & Trial/);
  assert.match(msg, /Vikram Singh/);
  assert.match(msg, /Looking for 1-on-1 strength coaching/);
});

test('filterGalleryItems filters accurately by category and preserves all on all', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.equal(all.length, GALLERY_ITEMS.length);

  const recovery = filterGalleryItems(GALLERY_ITEMS, 'recovery');
  assert.ok(recovery.length > 0);
  assert.ok(recovery.every((item) => item.category === 'recovery'));

  const training = filterGalleryItems(GALLERY_ITEMS, 'training');
  assert.ok(training.length > 0);
  assert.ok(training.every((item) => item.category === 'training'));
});
