'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createWordAudio}=require('../word-audio.js');

function makeAudioHarness(){
  const made=[];
  class FakeAudio {
    constructor(){this.src='';this.currentTime=0;this.loads=0;this.plays=0;this.pauses=0;made.push(this);}
    load(){this.loads++;}
    play(){this.plays++;return Promise.resolve();}
    pause(){this.pauses++;}
  }
  return {made,FakeAudio};
}
test('only loads the requested word and reuses its audio',()=>{
  const {made,FakeAudio}=makeAudioHarness();
  const bank=createWordAudio(['cat','fat','hat'],FakeAudio);
  assert.equal(made.length,0);
  bank.prepare('fat');assert.equal(made.length,1);
  assert.equal(made[0].src,'assets/words/new_1.mp3');assert.equal(made[0].loads,1);
  bank.prepare('fat');bank.play('fat');assert.equal(made.length,1);assert.equal(made[0].plays,1);
  bank.prepare('cat');assert.equal(made.length,2);assert.equal(made[1].src,'assets/words/new_0.mp3');
});
test('replaying or changing a word stops the previous clip; invalid words do not load',()=>{
  const {made,FakeAudio}=makeAudioHarness();const bank=createWordAudio(['cat','fat'],FakeAudio);
  assert.throws(()=>bank.prepare('unknown'));assert.equal(made.length,0);
  bank.play('cat');made[0].currentTime=2;bank.play('fat');
  assert.equal(made[0].pauses,1);assert.equal(made[0].currentTime,0);
  bank.stop();assert.equal(made[1].pauses,1);
});
