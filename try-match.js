(()=>{
 const root=document.querySelector('#try-match'),pitch=root.querySelector('.mini-pitch'),goat=root.querySelector('#demo-goat'),rival=root.querySelector('#demo-rival'),ball=root.querySelector('#demo-ball'),action=root.querySelector('.demo-action'),reset=root.querySelector('.demo-reset'),title=root.querySelector('#demo-title'),copy=root.querySelector('#demo-copy'),meter=root.querySelector('.shot-meter'),marker=root.querySelector('.shot-marker'),score=root.querySelector('.demo-score');
 let step=0,timer=0,raf=0,started=0,position=0;
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('paused');
 const move=(el,x,y)=>{el.style.setProperty('--x',x+'%');el.style.setProperty('--y',y+'%')};
 function stop(){clearTimeout(timer);cancelAnimationFrame(raf)}
 function message(t,c){title.textContent=t;copy.textContent=c;root.querySelectorAll('.demo-steps span').forEach((el,i)=>el.setAttribute('aria-current',i===Math.min(step,2)?'step':'false'))}
 function ready(){stop();step=0;pitch.classList.remove('skill','scored');move(goat,20,65);move(rival,55,46);move(ball,40,58);rival.style.transform='';meter.hidden=true;action.disabled=false;action.textContent='공을 향해 달려가기';score.textContent='나 0 : 0 상대';message('01. 달려든다','빈 공을 먼저 차지해 봐. 아래 버튼을 누르면 출발!')}
 function tick(now){position=(Math.sin((now-started)/520)+1)*50;marker.style.left='calc('+position+'% - 3px)';raf=requestAnimationFrame(tick)}
 function aim(){meter.hidden=false;started=performance.now();if(reduced()){position=50;marker.style.left='calc(50% - 3px)'}else raf=requestAnimationFrame(tick)}
 action.addEventListener('click',()=>{
  if(step===0){step=1;move(goat,35,59);action.disabled=true;message('공을 잡았어!','앞을 막은 펭귄을 스킬로 밀어내 보자.');timer=setTimeout(()=>{action.disabled=false;action.textContent='들이받기 사용';},650)}
  else if(step===1){step=2;pitch.classList.add('skill');move(goat,47,54);move(rival,65,29);rival.style.transform='translate(-50%,-70%) rotate(35deg)';move(ball,55,58);action.disabled=true;message('02. 뒤집는다','골문이 열렸어! 노란 구간에 맞춰 슛을 눌러 봐.');timer=setTimeout(()=>{pitch.classList.remove('skill');action.disabled=false;action.textContent='지금 슛!';aim();message('03. 넣는다',reduced()?'움직임을 줄인 모드야. 슛 버튼으로 골을 넣어 봐.':'움직이는 표시가 노란 구간에 들어오면 슛!');},750)}
  else if(step===2){stop();step=3;meter.hidden=true;const hit=reduced()||position>=38&&position<=62;move(ball,92,hit?51:79);action.disabled=true;message(hit?'멋진 슛!':'아깝다, 골대 옆으로! ',hit?'공이 골문으로 날아가고 있어.':'다시 도전해서 노란 구간을 노려 봐.');timer=setTimeout(()=>{if(hit){pitch.classList.add('scored');score.textContent='나 1 : 0 상대';message('GOAL! 네가 만든 한 골.','이제 진짜 경기장에서 다른 선수들과 겨뤄 봐.')}action.disabled=false;action.textContent='한 번 더 도전';},650)}
  else ready();
 });reset.addEventListener('click',ready);
 document.querySelector('.soundless').addEventListener('click',()=>{if(step===2){cancelAnimationFrame(raf);aim()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else if(step===2){cancelAnimationFrame(raf);aim()}});
 ready();
})();
