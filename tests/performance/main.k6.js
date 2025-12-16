import { setup as rampSetup, teardown as rampTeardown } from './ramp_load_test.k6.js';
import { setup as waveSetup, teardown as waveTeardown } from './wave_load_test.k6.js';
import { setup as enduranceSetup, teardown as enduranceTeardown } from './endurance_test.k6.js';

export function setup() {
  // Initialize shared test data or resources needed across scenarios
  console.log('Setting up shared test resources...');
  
  // Call individual setup functions if they exist
  if (typeof rampSetup === 'function') rampSetup();
  if (typeof waveSetup === 'function') waveSetup();
  if (typeof enduranceSetup === 'function') enduranceSetup();
  
  console.log('Shared test resources initialized');
}

export function teardown() {
  // Clean up any shared resources after all scenarios complete
  console.log('Tearing down shared test resources...');
  
  // Call individual teardown functions if they exist
  if (typeof rampTeardown === 'function') rampTeardown();
  if (typeof waveTeardown === 'function') waveTeardown();
  if (typeof enduranceTeardown === 'function') enduranceTeardown();
  
  console.log('Shared test resources cleaned up');
}

export { default as rampLoadTest } from './ramp_load_test.k6.js';
export { default as waveLoadTest } from './wave_load_test.k6.js';
export { default as enduranceTest } from './endurance_test.k6.js';