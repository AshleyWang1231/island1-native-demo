(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.IslandGame=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  function shuffled(items,random){
    const result=items.slice();
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      if(!Number.isInteger(j)||j<0||j>i) throw Error('Invalid random source');
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  function createGame(words,random=Math.random){
    if(!Array.isArray(words)||words.length!==10||words.some(w=>typeof w!=='string'||!w.trim())||new Set(words).size!==10) throw Error('Expected ten unique words');
    const bushWords=shuffled(words,random), queue=shuffled(words,random), missed=[],roundResults=[];
    const bushAnimals=words.map(()=>random()<.5?'cat':'dog');
    let round=1,hits=0,misses=0,phase='playing';
    function snapshot(){return {bushWords:bushWords.slice(),bushAnimals:bushAnimals.slice(),target:queue[0]??null,round,hits,misses,missed:missed.slice(),roundResults:roundResults.slice(),phase};}
    return {
      snapshot,
      answer(selected){
        if(phase!=='playing'||!bushWords.includes(selected)) return null;
        const target=queue.shift(),correct=selected===target;
        roundResults.push(correct);
        if(correct) hits++; else {misses++;missed.push(target);queue.push(target);}
        phase='feedback';return {correct,selected,target};
      },
      next(){
        if(phase!=='feedback') return false;
        if(round===10) phase='complete'; else {round++;phase='playing';}
        return true;
      }
    };
  }
  return {createGame};
});
