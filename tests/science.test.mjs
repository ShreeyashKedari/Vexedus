import test from 'node:test';
import assert from 'node:assert/strict';
import {schwarzschildRadius,escapeVelocity,timeRate,C} from '../src/scienceCore.js';

test('Schwarzschild radius is about 2.95 km per solar mass and linear in mass',()=>{
  const one=schwarzschildRadius(1),ten=schwarzschildRadius(10);
  assert.ok(Math.abs(one/1000-2.953)<0.01);
  assert.ok(Math.abs(ten/one-10)<1e-12);
});
test('Newtonian escape speed follows the inverse square-root radius relation',()=>{
  const a=escapeVelocity(10,1e7),b=escapeVelocity(10,4e7);
  assert.ok(Math.abs(a/(b*2)-1)<1e-12);
  assert.ok(a<C);
});
test('stationary Schwarzschild clock rate is only defined outside the horizon',()=>{
  const rs=schwarzschildRadius(10);
  assert.ok(Number.isNaN(timeRate(10,rs)));
  assert.ok(Math.abs(timeRate(10,2*rs)-Math.sqrt(.5))<1e-12);
  assert.ok(Number.isNaN(timeRate(0,rs*2)));
});
