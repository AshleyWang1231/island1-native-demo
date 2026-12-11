'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {awardForHits,completeGame,claimReward}=require('../rewards.js');
test('uses the original standard-game score-to-nuggets table',()=>{
  assert.deepEqual(Array.from({length:11},(_,i)=>awardForHits(i)),[1,1,2,3,4,5,6,7,8,9,10]);
  assert.throws(()=>awardForHits(11));assert.throws(()=>awardForHits(-1));
});
test('a finished game is stored first, and claiming its reward is idempotent',()=>{
  const finished=completeGame({nuggets:3}, {hits:7,missed:['cat'],seconds:40},'run-1');
  assert.equal(finished.nuggets,3);assert.equal(finished.pending.award,7);
  const claimed=claimReward(finished,'run-1');assert.equal(claimed.nuggets,10);
  assert.equal(claimed.pending,null);assert.deepEqual(claimReward(claimed,'run-1'),claimed);
  assert.deepEqual(claimReward(finished,'different-run'),finished);
});
