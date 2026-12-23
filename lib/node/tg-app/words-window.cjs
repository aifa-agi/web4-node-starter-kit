'use strict'
// @local — the Pult's own list and window, plain JS inlined into lib/node/tg-app/page.cjs (no React there); nothing else draws it
// THE ELEMENTS' WORDS (core step 1002; Roma, 2026-12-22, Telegram 3855: «представь что у нас сотни или 1000 элементов и каждой шлёт
// уведомление … достаточно будет отправлять исчезающую надпись один раз в несколько минут: у вас икс уведомления от элементов открыть ведёт в
// пульт»). On the Pult's home — ONE row: how many and from whom (`state.words`, the count alone). Its window asks the door for the words
// (`words-door.ts`) when it opens: the elements, each with its newest line; an element opens into its words, whole; «Прочитано всё» takes them
// away. The words themselves — lib/node/notices.cjs, the kinds of QUIET.
// 🔒 SOURCE and CSS are string literals: the core's build minifies this file and a function's text would lose its names (✗ 788-2).
const CSS = '.win h1+.wd{margin-top:12px}.wd .bell{width:18px;height:18px}.wdb+.row::before{content:"";position:absolute;left:56px;right:0;top:0;height:1px;background:var(--line)}.wd .ln{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.wd .cnt{flex:none;min-width:22px;height:22px;border-radius:11px;padding:0 7px;background:var(--btn);color:var(--btnfg);font-size:13px;font-weight:600;line-height:22px;text-align:center;font-variant-numeric:tabular-nums}.wd .tm{flex:none;color:var(--hint);font-size:12px;font-variant-numeric:tabular-nums}.wdb{padding:10px 14px 12px 56px;font-size:15px;text-wrap:pretty;overflow-wrap:anywhere;white-space:pre-wrap;position:relative}.wdb .tm{color:var(--hint);font-size:12px;margin-bottom:2px;white-space:normal}.wdb+.wdb::before{content:"";position:absolute;left:56px;right:0;top:0;height:1px;background:var(--line)}'

const SOURCE = String.raw`
// 1002: the elements' words — one row at home, a list by element in the window, no carousel however many they are
var wdOpen=null,WDL=null,wdAsk=0,BELL='<svg class="bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/></svg>';
function wdBy(list){var by={},order=[];list.forEach(function(n){if(!by[n.from]){by[n.from]={id:n.from,who:n.who||n.from,list:[]};order.push(by[n.from])}by[n.from].list.push(n)});return order}
function wdFace(g){var e=last&&(last.elements||[]).filter(function(x){return x.id===g.id})[0];return tile(e||{id:g.id,name:g.who,on:true})}
// an hour alone is today's; an older word carries its day
function wdTime(iso){var d=new Date(iso),n=new Date();return d.toDateString()===n.toDateString()?hm(iso):tm(iso)}
function wordsRow(s){var g=s.words,g1=el('div','group wd');g1.setAttribute('data-block','tg-app-words');var r=el('div','row');r.setAttribute('role','button');
  var t=el('span','tile');t.style.background='var(--btn)';t.innerHTML=BELL;r.appendChild(t);var mid=el('div','mid');mid.appendChild(el('div','nm',plural(W.wdCount,g.n)));
  var names=g.names.join(', ');mid.appendChild(el('div','ln',g.els>g.names.length?W.wdMore.replace('{names}',names).replace('{n}',g.els-g.names.length):names));r.appendChild(mid);r.appendChild(el('span','chev','›'));
  r.onclick=function(){wdOpen=null;WDL=null;openWin('words','all')};g1.appendChild(r);return g1}
// asked once per opening; an answer to an older opening is dropped
function wdLoad(){var me=++wdAsk;call({action:'words'}).then(function(d){if(me!==wdAsk||!win||win.kind!=='words')return;WDL=d&&d.ok?{list:d.list||[],upto:d.upto}:{err:reasonText(d&&d.reason)};win.node=null;if(last)render(last)})}
function wdSig(){return 'w'+wdOpen+'|'+(!WDL?'-':WDL.err?'!':WDL.upto+'|'+WDL.list.length)}
function wordsWin(){var w=el('div','win');w.setAttribute('data-block','tg-app-words-window');w.appendChild(el('h1',null,W.wdTitle));
  if(!WDL){var st=el('div','chk');st.appendChild(el('span','spin'));st.appendChild(el('span',null,W.wdLoading));w.appendChild(st);wdLoad();return w}
  if(WDL.err){w.appendChild(el('div','err',WDL.err));w.appendChild(btn('big',W.wdAgain,function(){tap();WDL=null;win.node=null;render(last)}));return w}
  if(!WDL.list.length){w.appendChild(el('div','body',W.wdNone));return w}
  var box=el('div','group wd');wdBy(WDL.list).forEach(function(g){var on=wdOpen===g.id,r=el('div','row'+(on?' open':''));r.setAttribute('role','button');r.setAttribute('aria-expanded',on?'true':'false');r.appendChild(wdFace(g));var mid=el('div','mid'),top=el('div','top1');top.appendChild(el('span','nm',g.who));if(!on)top.appendChild(el('span','tm',wdTime(g.list[0].at)));mid.appendChild(top);
    if(!on)mid.appendChild(el('div','ln',g.list[0].text));r.appendChild(mid);if(g.list.length>1)r.appendChild(el('span','cnt',g.list.length));r.appendChild(el('span','chev','›'));r.onclick=function(){tap();wdOpen=on?null:g.id;win.node=null;render(last)};box.appendChild(r);
    if(on)g.list.forEach(function(n){var b=el('div','wdb');b.appendChild(el('div','tm',wdTime(n.at)));b.appendChild(document.createTextNode(n.text));box.appendChild(b)})});
  w.appendChild(box);var msg=el('div');w.appendChild(btn('big',W.wdAll,function(b){tap();b.disabled=true;msg.className='';msg.textContent='';call({action:'wordsSeen',upto:WDL.upto}).then(function(d){if(d&&d.ok){WDL=null;closeWin(W.wdDone);return}b.disabled=false;msg.className='err';msg.textContent=reasonText(d&&d.reason)})}));w.appendChild(msg);return w}
function plural(f,n){var k='other';try{k=new Intl.PluralRules(lang).select(n)}catch(e){}return (f[k]||f.other).replace('{n}',n)}
`

const WORDS = {
  ru: { wdHead: 'Элементы пишут', wdTitle: 'Элементы пишут', wdCount: { one: '{n} сообщение', few: '{n} сообщения', many: '{n} сообщений', other: '{n} сообщения' }, wdMore: '{names} и ещё {n}', wdLoading: 'Загружаю сообщения…', wdNone: 'Новых сообщений нет ✓', wdAgain: 'Ещё раз', wdAll: 'Прочитано всё', wdDone: '✓ Прочитано' },
  en: { wdHead: 'Your elements write', wdTitle: 'Your elements write', wdCount: { one: '{n} message', other: '{n} messages' }, wdMore: '{names} and {n} more', wdLoading: 'Loading the messages…', wdNone: 'No new messages ✓', wdAgain: 'Try again', wdAll: 'All read', wdDone: '✓ Read' },
}

module.exports = { CSS, SOURCE, WORDS }
