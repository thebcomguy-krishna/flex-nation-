import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowWelcomePopup } from './welcomePopup';

test('shouldShowWelcomePopup shows popup by default on normal visits', () => {
  assert.equal(shouldShowWelcomePopup(''), true);
  assert.equal(shouldShowWelcomePopup('?ref=college'), true);
  assert.equal(shouldShowWelcomePopup('?autostart=0'), true);
});

test('shouldShowWelcomePopup skips popup when autostart=1 or autostart=true is set', () => {
  assert.equal(shouldShowWelcomePopup('?autostart=1'), false);
  assert.equal(shouldShowWelcomePopup('?ref=demo&autostart=1'), false);
  assert.equal(shouldShowWelcomePopup('autostart=true'), false);
});
