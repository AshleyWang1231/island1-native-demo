(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.IslandWordAudio=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  function createWordAudio(words,AudioConstructor){
    const clips=new Map();let current=null;
    function prepare(word){
      const index=words.indexOf(word);if(index<0)throw Error('Unknown word');
      if(!clips.has(word)){
        const clip=new AudioConstructor();clip.preload='auto';clip.src=`assets/words/new_${index}.mp3`;clip.load();clips.set(word,clip);
      }
      return clips.get(word);
    }
    function stop(){if(current){current.pause();current.currentTime=0;current=null;}}
    function play(word){stop();current=prepare(word);current.currentTime=0;const result=current.play();if(result&&typeof result.catch==='function')result.catch(()=>{});}
    return {prepare,play,stop};
  }
  return {createWordAudio};
});
