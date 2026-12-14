'use strict'
// @local — the Pult's own reminder screen, plain JS inlined into lib/node/tg-app/page.cjs (no React there); nothing else draws it
// A REMINDER'S SCREEN (core step 967; Roma, Telegram 1064, 1072, 1075, 1080, 1082). The header fixed on top, the element's talk in Telegram
// as a chat loaded 10 at a time (lib/node/notice-talk.cjs through the Pult's door `talk`), four buttons fixed below in a grid 2×2, the sheet
// of «Отложить» (`snooze`, lib/node/tg-app/notice-door.ts). page-window.cjs opens it for a notice of the kind `reminder`.
// 🔒 SOURCE and CSS are string literals: the core's build minifies this file and a function's text would lose its names (✗ 788-2).
const CSS = `.win.nwin{position:fixed;inset:0;z-index:5;display:flex;flex-direction:column;background:var(--bg);margin:0}.nwin .nhd{padding:14px 16px 10px;box-shadow:0 1px 0 var(--line)}.nwin .nhd h1{font-size:20px;line-height:1.25;margin-top:4px}.nwin .nsub{font-size:14px;color:var(--hint);margin-top:4px}
.nwin .nfeed{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 12px 12px}.nwin .nld{display:flex;justify-content:center;padding:8px}.nwin .nld:empty{display:none}.nwin .nempty{text-align:center;color:var(--hint);font-size:14px;padding:24px 12px;text-wrap:pretty}
.nwin .nday{margin:12px auto 2px;width:max-content;max-width:90%;font-size:12px;color:var(--hint);background:var(--card);padding:3px 10px;border-radius:10px}.nwin .ncr{display:flex;flex-direction:column;margin-top:8px}.nwin .ncr.me{align-items:flex-end}.nwin .ncr.ag{align-items:flex-start}
.nwin .nbub{max-width:82%;padding:8px 11px;border-radius:16px;font-size:14px;line-height:1.38;cursor:pointer;overflow-wrap:anywhere}.nwin .nbub span{white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}.nwin .nbub.full span{display:block}
.nwin .me .nbub{background:color-mix(in srgb,var(--btn) 18%,var(--card));border-bottom-right-radius:6px}.nwin .ag .nbub{background:var(--card);border-bottom-left-radius:6px}.nwin .ntm{font-size:11px;color:var(--hint);margin:3px 6px 0;font-variant-numeric:tabular-nums}
.nwin .nimg{display:block;max-width:100%;max-height:320px;border-radius:12px;margin:0 0 6px;object-fit:cover}.nwin .nmsg:empty{display:none}.nwin .nmsg{padding:8px 16px 0}.nwin .ngrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 12px calc(14px + env(safe-area-inset-bottom));box-shadow:0 -1px 0 var(--line)}
.nwin .ngrid button.b{min-height:46px;margin:0;border-radius:12px;font-size:15px;font-weight:600;background:var(--card);color:var(--link)}.nwin .ngrid button.b.pri{background:var(--btn);color:var(--btnfg)}.nwin .ngrid .wide{grid-column:1/-1}
.nwin .nscrim{position:fixed;inset:0;z-index:6;background:rgba(0,0,0,.28)}.nwin .nsheet{position:fixed;left:0;right:0;bottom:0;z-index:7;background:var(--card);border-radius:16px 16px 0 0;padding:6px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.18)}
.nwin .nsht{font-size:13px;color:var(--hint);text-align:center;padding:10px 0 6px}.nwin .nopt{padding:13px 2px;color:var(--link);font-size:16px;cursor:pointer}.nwin .nopt+.nopt{box-shadow:inset 0 1px 0 var(--line)}.nwin .nopt[aria-busy=true]{color:var(--hint)}
.nwin .nx{margin-top:8px;text-align:center;padding:12px;border-radius:12px;background:var(--bg);font-weight:600;cursor:pointer}
`

const SOURCE = String.raw`
// 967 (Roma, Telegram 1064, 1072, 1075, 1080, 1082): a reminder's window is a screen of its own — the header fixed on top (kind · who ·
// time, the words without a bare address); the talk of that element in Telegram as a chat (the person right, the agent left), opened
// where the matter was talked about and loaded 10 at a time up and down (notice-talk.cjs); four buttons fixed below in a grid 2×2 —
// «Desktop» (the matter's address in the browser), «Telegram Mini App» (the element bot's main Mini App with the matter in start_param;
// without a Main Mini App Telegram opens the bot's chat, core.telegram.org/api/links), «Отложить» (a sheet of six times — the core's
// calendar brings it back, notice-door.ts), «Выполнено» (closes it). Other notices keep their «Понятно».
var SNOOZE=[30,60,240,1440,10080,43200];
function plainText(t){return String(t||'').split('\n').map(function(l){return l.replace(/\s*[—–-]?\s*https?:\/\/\S+/g,'').replace(/\s+$/,'')}).filter(function(l){return l.trim()}).join('\n')}
function matterLink(t){var m=/https?:\/\/[^\s«»"]+/.exec(String(t||''));if(!m)return null;var u=m[0].replace(/[).,;]+$/,''),seg=u.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();return{url:u,param:/^[A-Za-z0-9_-]{1,64}$/.test(seg)?seg:null}}
var PICS={};
// 968-A5: a picture of the element's chat — through the core (talkFile), never the element's own address; kept for the next draw
function pic(n,l,f,im){var k=l.c+'#'+f.i;if(PICS[k]){im.src=PICS[k];return}call({action:'talkFile',id:n.id,c:l.c,i:f.i}).then(function(d){if(d&&d.ok&&/^image\//.test(d.type)){PICS[k]='data:'+d.type+';base64,'+d.data;im.src=PICS[k]}else im.remove()})}
function dayOf(iso){try{return new Date(iso).toLocaleDateString(lang,{day:'numeric',month:'long'})}catch(e){return iso.slice(0,10)}}
function talkFeed(n,feed){var top=el('div','nld'),list=el('div'),bot=el('div','nld'),st={lines:[],more:false,newer:false,busy:false,prev:0,ready:false};
  feed.appendChild(top);feed.appendChild(list);feed.appendChild(bot);
  function draw(){list.replaceChildren();if(!st.lines.length)return;if(!st.more)list.appendChild(el('div','nday',W.talkStart));var day=null;
    st.lines.forEach(function(l){var d=dayOf(l.t);if(d!==day){day=d;list.appendChild(el('div','nday',d))}var r=el('div','ncr '+(l.who==='person'?'me':'ag')),b=el('div','nbub');(l.files||[]).forEach(function(f){var im=el('img','nimg');im.alt='';b.appendChild(im);pic(n,l,f,im)});if(l.text)b.appendChild(el('span',null,l.text));
      b.onclick=function(){b.classList.toggle('full')};r.appendChild(b);r.appendChild(el('div','ntm',(l.who==='person'?W.you:(n.who||''))+' · '+hm(l.t)));list.appendChild(r)})}
  function fail(box,d){box.replaceChildren();box.appendChild(el('div','nempty',d&&d.reason==='own-app'?W.talkOwn:W.talkFail))}
  function page(dir){if(st.busy)return;st.busy=true;var box=dir==='up'?top:bot,q={action:'talk',id:n.id};if(dir==='up')q.before=st.lines[0].c||st.lines[0].t;if(dir==='down')q.after=st.lines[st.lines.length-1].c||st.lines[st.lines.length-1].t;
    box.replaceChildren();box.appendChild(el('div','spin'));
    call(q).then(function(d){box.replaceChildren();st.busy=false;if(!d||!d.ok)return fail(box,d);var h=feed.scrollHeight,tp=feed.scrollTop;
      if(dir==='up'){st.lines=d.lines.concat(st.lines);st.more=!!d.more;draw();feed.scrollTop=tp+(feed.scrollHeight-h)}
      else if(dir==='down'){st.lines=st.lines.concat(d.lines);st.newer=!!d.newer;draw()}
      else{st.lines=d.lines;st.more=!!d.more;st.newer=!!d.newer;draw();if(!st.lines.length)list.appendChild(el('div','nempty',W.talkEmpty));feed.scrollTop=feed.scrollHeight;st.prev=feed.scrollTop;setTimeout(function(){st.ready=true},400)}})}
  feed.onscroll=function(){if(!st.ready||st.busy)return;var down=feed.scrollTop>st.prev;st.prev=feed.scrollTop;
    if(!down&&st.more&&feed.scrollTop<60)page('up');else if(down&&st.newer&&feed.scrollHeight-feed.scrollTop-feed.clientHeight<60)page('down')};
  page('first')}
function laterSheet(w,n,msg){var sc=el('div','nscrim'),sh=el('div','nsheet');sh.setAttribute('data-block','tg-app-notice-later-sheet');sh.appendChild(el('div','nsht',W.laterTitle));
  function shut(){sc.remove();sh.remove()}
  W.laterOpts.forEach(function(t,i){var o=el('div','nopt',t);o.setAttribute('role','button');o.setAttribute('data-block','tg-app-notice-later-'+SNOOZE[i]);
    o.onclick=function(){if(o.getAttribute('aria-busy')==='true')return;o.setAttribute('aria-busy','true');tap();call({action:'snooze',id:n.id,minutes:SNOOZE[i]}).then(function(d){if(d&&d.ok)return closeWin(W.laterDone.replace('{when}',W.laterBack[i]));o.removeAttribute('aria-busy');shut();msg.className='err';msg.textContent=reasonText(d&&d.reason)})};sh.appendChild(o)});
  var x=el('div','nx',W.laterCancel);x.setAttribute('role','button');x.onclick=shut;sc.onclick=shut;sh.appendChild(x);w.appendChild(sc);w.appendChild(sh)}
function reminderWin(w,n,msg){w.className='win nwin';var hd=el('div','nhd');hd.setAttribute('data-block','tg-app-notice-head');hd.appendChild(el('div','kd',(W.nkinds[n.kind]||n.kind)+(n.who?' · '+n.who:'')+' · '+hm(n.at)));
  var txt=plainText(n.text)||n.text,ls=txt.split('\n');hd.appendChild(el('h1',null,ls[0].slice(0,140)));if(ls.length>1)hd.appendChild(el('div','nsub',ls.slice(1).join(' · ')));w.appendChild(hd);
  var feed=el('div','nfeed');feed.setAttribute('data-block','tg-app-notice-feed');w.appendChild(feed);talkFeed(n,feed);
  msg.className='nmsg';w.appendChild(msg);var g=el('div','ngrid');g.setAttribute('data-block','tg-app-notice-grid');
  var ml=matterLink(n.text),e=((last&&last.elements)||[]).filter(function(x){return x.id===n.from})[0],bot=e&&e.agent&&e.agent.bot&&e.agent.botReady!==false?e.agent.bot:null,top=[];
  function cell(cls,label,mark,fn){var b=btn(cls,label,fn);b.setAttribute('data-block',mark);return b}
  if(ml)top.push(cell('',W.openDesktop,'tg-app-notice-desktop',function(){tap();openLink(ml.url)}));
  if(bot)top.push(cell('',W.openMiniApp,'tg-app-notice-miniapp',function(){tap();post('web_app_open_tg_link',{path_full:'/'+bot+(ml&&ml.param?'?startapp='+ml.param:'')})}));
  if(top.length===1)top[0].classList.add('wide');top.forEach(function(b){g.appendChild(b)});
  g.appendChild(cell('',W.later,'tg-app-notice-later',function(){tap();laterSheet(w,n,msg)}));
  g.appendChild(cell('pri',W.noticeDone,'tg-app-notice-done',function(b){tap();b.disabled=true;call({action:'seen',id:n.id}).then(function(d){if(d&&d.ok)closeWin(W.cardClosed);else if(d&&d.reason==='offline'){keepSeenLater(seenLater().concat([n.id]));closeWin(W.seenLater)}else{b.disabled=false;msg.className='nmsg err';msg.textContent=reasonText(d&&d.reason)}})}));
  w.appendChild(g);return w}
`

module.exports = { CSS, SOURCE }
