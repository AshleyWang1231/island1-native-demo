(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.IslandRewards=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const table=[1,1,2,3,4,5,6,7,8,9,10];
  function awardForHits(hits){if(!Number.isInteger(hits)||hits<0||hits>10)throw Error('Invalid score');return table[hits];}
  function completeGame(profile,result,id){
    if(!id||!result||!Array.isArray(result.missed)||!Number.isFinite(result.seconds)||result.seconds<0)throw Error('Invalid result');
    const award=awardForHits(result.hits);
    return {...profile,nuggets:profile.nuggets||0,lastResult:{...result,missed:result.missed.slice()},pending:{id,award}};
  }
  function claimReward(profile,id){
    if(!profile.pending||profile.pending.id!==id)return profile;
    return {...profile,nuggets:profile.nuggets+profile.pending.award,pending:null};
  }
  return {awardForHits,completeGame,claimReward};
});
