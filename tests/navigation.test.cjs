'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {navigate}=require('../navigation.js');
test('direction keys choose a linked bush in the requested direction',()=>{
  assert.equal(navigate(0,'ArrowLeft'),1);
  assert.equal(navigate(0,'ArrowRight'),2);
  assert.equal(navigate(0,'ArrowDown'),4);
  assert.equal(navigate(0,'ArrowUp'),0);
  assert.equal(navigate(9,'ArrowLeft'),8);
  assert.equal(navigate(7,'ArrowUp'),3);
});
test('numpad movement matches arrows and invalid input leaves the selection unchanged',()=>{
  for(const [arrow,numpad] of [['ArrowLeft','Numpad4'],['ArrowRight','Numpad6'],['ArrowUp','Numpad8'],['ArrowDown','Numpad2']]){
    for(let i=0;i<10;i++)assert.equal(navigate(i,arrow),navigate(i,numpad));
  }
  assert.equal(navigate(2,'KeyA'),2);
  assert.throws(()=>navigate(10,'ArrowDown'));
});
