'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createGame}=require('../game-model.js');
const words=['cat','fat','hat','sat','can','fan','man','ran','van','has'];
const ordered=()=>0.999999;
test('one game presents ten unique words, each fixed to a bush',()=>{
  const game=createGame(words,ordered); const start=game.snapshot();
  assert.deepEqual(start.bushWords,words); assert.equal(start.target,'cat');
  assert.equal(start.round,1);assert.equal(start.phase,'playing');
});
test('wrong answers record the target and put it at the back of the queue',()=>{
  const game=createGame(words,ordered);
  assert.deepEqual(game.answer('fat'),{correct:false,selected:'fat',target:'cat'});
  assert.equal(game.snapshot().phase,'feedback');
  assert.equal(game.answer('cat'),null);
  game.next(); assert.equal(game.snapshot().target,'fat');
  assert.deepEqual(game.snapshot().missed,['cat']);
  for(let i=0;i<8;i++){game.answer(game.snapshot().target);game.next();}
  assert.equal(game.snapshot().target,'has'); assert.equal(game.snapshot().round,10);
  game.answer('has');game.next();const s=game.snapshot();
  assert.equal(s.phase,'complete');assert.equal(s.hits,9);assert.equal(s.misses,1);
  assert.deepEqual(s.roundResults,[false,true,true,true,true,true,true,true,true,true]);
});
test('rejects malformed word sets and unknown choices',()=>{
  assert.throws(()=>createGame(['cat'],ordered));
  const g=createGame(words,ordered);assert.equal(g.answer('unknown'),null);assert.equal(g.snapshot().round,1);
});
test('each bush keeps the same hidden animal throughout the game',()=>{
  const g=createGame(words,ordered);const initial=g.snapshot().bushAnimals;
  assert.equal(initial.length,10);assert.ok(initial.every(x=>x==='cat'||x==='dog'));
  g.answer(g.snapshot().target);g.next();assert.deepEqual(g.snapshot().bushAnimals,initial);
  initial[0]='changed';assert.notEqual(g.snapshot().bushAnimals[0],'changed');
});
