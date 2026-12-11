(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.IslandNavigation=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  'use strict';
  const positions=[[452.55,224.7],[246.35,252.8],[642.7,288.05],[152.45,343.9],[427.05,362.45],[242.45,431.1],[627.85,408.9],[153.75,514.3],[435.45,493.9],[640.6,526.1]];
  const links=[[1,2,4],[0,3,5],[0,6],[1,5,7],[0,3,6,8],[1,7,8],[2,4,9],[3,5],[4,5,9],[6,8]];
  const directions={ArrowLeft:[-1,0],Numpad4:[-1,0],ArrowRight:[1,0],Numpad6:[1,0],ArrowUp:[0,-1],Numpad8:[0,-1],ArrowDown:[0,1],Numpad2:[0,1]};
  function navigate(current,key){
    if(!Number.isInteger(current)||current<0||current>=positions.length)throw Error('Invalid bush index');
    const direction=directions[key];if(!direction)return current;
    let result=current,best=0;
    for(const candidate of links[current]){
      const dx=positions[candidate][0]-positions[current][0],dy=positions[candidate][1]-positions[current][1];
      const length=Math.hypot(dx,dy),dot=(dx*direction[0]+dy*direction[1])/length;
      if(dot>=.4&&dot>best){best=dot;result=candidate;}
    }
    return result;
  }
  return {navigate};
});
