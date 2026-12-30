
const poems=[["The wrong question","“Isn’t the moon beautiful?”\nI ask, for the third time this week.\n\nSomewhere above Pokhara\na very tired moon\nputs down her silver bucket,\nsits on the edge of a cloud\nand says,\n“Jagdish. Ask her yourself.”"],["One stop further","Suppose we meet on a crowded bus.\nYour sleeve catches on my watch.\n\nFor once in its small, obedient life\nthe second hand has a choice.\n\nI miss my stop\ntrying to free a single thread\nas slowly, as honestly,\nas a dishonest man can."],["The far side","I used to think intimacy meant\na passport to the far side of you.\n\nNow I picture a room\nwhere you can shut the door,\nsing badly, change your mind,\nbe nobody’s wife for an hour.\n\nOutside, I am teaching the hinges\nhow to keep a secret."],["Static","Some nights my pride gets excellent reception.\nI hear the smallest injury in stereo\nand miss your whole sentence.\n\nLet me start again.\n\nI heard you say you were lonely.\nI started listing all the times I was there.\n\nHow lonely that must have been."],["Without the moon","I love you.\n\nThere. That took me four poems.\n\nI want to kiss you in the kitchen\nand feel you start to laugh\nbecause even now, with your hands in my hair,\nI’m reaching past you\nto turn the gas down.\n\nI want the years it takes\nto get good at doing both."]];
const get=id=>document.getElementById(id);
let current=0;
const speech=window.speechSynthesis;
function stopVoice(){if(speech)speech.cancel();get('voice').textContent='Read aloud'}
function selectStation(n,jump=false){
 stopVoice();
 current=(n+5)%5;
 const [title,words]=poems[current];
 const freq=document.querySelectorAll('.freq b')[current].textContent;
 get('station').textContent=freq+' FM  /  Poem 0'+(current+1)+' of 05';
 get('song').textContent=title;
 get('poem').textContent=words;
 get('caption').textContent=freq+' FM · '+title+' — Slide the tuner or press I–V';
 get('needle').style.left=(10+20*current)+'%';
 get('tune').value=current;
 get('tune').setAttribute('aria-valuetext',title);
 document.querySelector('.dial').style.setProperty('--turn',(current*60-120)+'deg');
 document.querySelectorAll('.keys button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===current);b.setAttribute('aria-label',poems[i][0])});
 get('next').textContent=current===4?'Replay ↻':'Next poem →';
 if(jump)get('broadcast').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
get('tune').oninput=e=>selectStation(+e.target.value);
if(speech&&window.SpeechSynthesisUtterance){
 const btn=get('voice');btn.hidden=false;
 btn.onclick=()=>{
 if(speech.speaking){stopVoice();return}
 const u=new SpeechSynthesisUtterance(poems[current][1]);u.lang='en-US';u.rate=.86;
 u.onend=()=>btn.textContent='Read aloud';
 u.onerror=e=>btn.textContent=e.error==='canceled'?'Read aloud':'Retry narration';
 btn.textContent='Stop reading';speech.speak(u)
 };
 window.addEventListener('pagehide',stopVoice)
}
function clock(){get('clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kathmandu'})+' NPT'}
clock();setInterval(clock,15000);selectStation(0);


