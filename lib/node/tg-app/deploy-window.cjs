'use strict'
// @local — the Pult's own window, plain JS inlined into lib/node/tg-app/page.cjs (no React there); nothing else draws it
// THE DEPLOY WINDOW INSIDE TELEGRAM (node step 1008-1). Roma, 2026-12-23 (fractera.ai, 1444): «возвращает кнопку и выполнение действия прямо из
// Telegram мини приложения». Design: Intent — the person on the phone who has just said «разверни»: see what goes to the site, press once,
// watch or leave. Focal — one blue «Развернуть», nothing beside it (R2: words to the agent and the commits are folds under the card).
// The faces of one card: what goes live → the course in three steps with the usual time → «Новая версия на сайте» or «Сайт не тронут».
// Feel — calm: the site is open all the time, and the window says so before and during. The state is the node's (deploy-door.ts), asked
// every two seconds only while the work goes; closing the window stops nothing, opening it again shows where it stands.
// 1008-3 (R7): the way back stands at the end, folded under the card — never beside «Открыть сайт»: which version, what stays as it is now, one
// press inside the fold; from it the same window follows the return, and the fold then offers the version that was left.
// 🔒 SOURCE and CSS are string literals: the core's build minifies this file and a function's text would lose its names (✗ 788-2).
const CSS = '.dp-name{font-size:20px;font-weight:700;letter-spacing:-.02em;line-height:1.2;margin-top:4px;overflow-wrap:anywhere}.dp-site{display:inline-block;margin-top:3px;color:var(--link);font-size:14px;text-decoration:none;overflow-wrap:anywhere}' +
  '.dp-lines{margin:14px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px}.dp-lines li{position:relative;padding-left:17px;line-height:1.35;text-wrap:pretty}.dp-lines li::before{content:"";position:absolute;left:2px;top:.5em;width:6px;height:6px;border-radius:50%;background:var(--btn)}.dp-lines li.w{color:var(--warn)}.dp-lines li.w::before{background:var(--warn)}.dp-lines li.m{color:var(--hint)}.dp-lines li.m::before{background:var(--line)}' +
  '.dp-calm{margin-top:14px;font-size:13px;color:var(--hint);text-wrap:pretty}.dp-new{margin-bottom:12px;padding:10px 12px;border-radius:10px;background:var(--bg);font-size:14px;font-weight:600;text-wrap:pretty}' +
  '.dp-st{display:flex;align-items:center;gap:10px;min-height:34px;color:var(--hint)}.dp-st .i{flex:none;width:18px;display:grid;place-items:center;font-weight:700}.dp-st .x{flex:1;min-width:0}.dp-st .c{font-variant-numeric:tabular-nums;font-size:14px}.dp-st.now{color:var(--fg);font-weight:600}.dp-st.ok .i{color:var(--ok)}.dp-steps{margin-top:12px}' +
  '.dp-steps .bar{margin:4px 0 8px 28px}.dp-steps .bar i{transition:width 1s linear}.dp-end{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-size:28px;font-weight:700;margin:4px 0 12px;color:var(--ok);background:color-mix(in srgb,var(--ok) 16%,transparent);animation:dpin .25s cubic-bezier(.23,1,.32,1)}.dp-end.bad{color:var(--warn);background:color-mix(in srgb,var(--warn) 14%,transparent)}' +
  '.dp-v{margin-top:4px;font-weight:600;line-height:1.35;overflow-wrap:anywhere;text-wrap:pretty}.dp-cm{font-size:13px;color:var(--hint);line-height:1.4;padding:5px 0;overflow-wrap:anywhere}.dp-cm+.dp-cm{border-top:1px solid var(--line)}.win[data-dp=run] .cancel,.win[data-dp=done] .cancel{display:none}@keyframes dpin{from{opacity:0;transform:scale(.92)}}@media (prefers-reduced-motion:reduce){.dp-end{animation:none}.dp-steps .bar i{transition:none}}'

const SOURCE = String.raw`
// 1008-1: the deployment's window — what goes live, «Развернуть», the course, the end
var dpTick=null;
function dpT(s){s=Math.max(0,Math.round(s));var m=Math.floor(s/60),x=s%60;return m?m+' '+W.mm+(x?' '+x+' '+W.ss:''):x+' '+W.ss}
function dpWhen(t){try{return new Date(t).toLocaleString(document.documentElement.lang||undefined,{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}catch(e){return''}}
function dpClock(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function deployBox(w,box,a,msg){var h=w.querySelector('h1'),ask=a.text,ex=el('div'),face='',ui=null,since=0,usual=null,print=null;
  box.setAttribute('data-block','tg-app-deploy');w.insertBefore(ex,box.nextSibling);
  var q=function(b){return call(Object.assign({action:'deploy',id:a.id},b))};
  var bad=function(r){msg.className='err';msg.textContent=reasonText(r)};
  var clear=function(k,title){face=k;w.setAttribute('data-dp',k);h.textContent=title||ask;box.textContent='';ex.textContent='';msg.className='';msg.textContent='';box.appendChild(msg);ui=null};
  var put=function(n){box.insertBefore(n,msg);return n};
  var head=function(label,name,site){put(el('div','l',label));put(el('div','dp-name',name));
    if(site){var u=el('a','dp-site',site.replace(/^https?:\/\//,''));u.href=site;u.onclick=function(e){e.preventDefault();tap();openLink(site)};put(u)}};
  var say=function(){var b=el('div'),ta=el('textarea','ans'),tools=el('div','tools'),m2=el('div');ta.rows=3;ta.maxLength=4000;ta.placeholder=W.dpSayHint;ta.setAttribute('data-block','tg-app-deploy-say');b.appendChild(ta);b.appendChild(tools);voiceBtn(tools,ta,m2,b);var fx=filesBox(tools,b,a,m2);
    b.appendChild(btn('big soft',W.dpSaySend,function(t){tap();var v=ta.value.trim();if(!v&&!fx.count()){m2.className='err';m2.textContent=W.answerEmpty;ta.focus();return}t.disabled=true;
      q({do:'say',reply:v}).then(function(d){t.disabled=false;if(d&&d.ok){ta.value='';m2.className='okl';m2.textContent=W.dpSaid}else{m2.className='err';m2.textContent=reasonText(d&&d.reason)}})}));b.appendChild(m2);return b};
  var go=function(label){var g=btn('big',label,function(b){tap();b.disabled=true;msg.className='';msg.textContent='';q({do:'go',print:print}).then(function(d){
      if(d&&d.ok)return draw(d);if(d&&d.reason==='changed'&&d.sheet)return drawAsk(d.sheet,W.dpChanged);b.disabled=false;bad(d&&d.reason)})});g.setAttribute('data-block','tg-app-deploy-go');return g};
  var list=function(s){var ul=el('ul','dp-lines'),n=s.lines.length?s.lines:[s.settings?W.dpSettings:W.dpRebuild];n.forEach(function(t){ul.appendChild(el('li',null,t))});
    if(s.more)ul.appendChild(el('li','m',W.dpMore.replace('{n}',s.more)));if(s.dirty)ul.appendChild(el('li','w',W.dpDirty.replace('{n}',s.dirty)));return ul};
  var folds=function(s){if(s.count){var c=el('div');s.subjects.forEach(function(t){c.appendChild(el('div','dp-cm',t))});c.appendChild(el('div','dp-cm',(s.running||'—')+' → '+s.commit));fold(ex,W.dpDetails.replace('{n}',s.count),c)}fold(ex,W.dpSay,say())};
  var drawAsk=function(s,why){clear('ask');print=s.print;if(s.nothing){put(el('div','body',W.dpNothing));if(s.site)put(btn('big',W.dpOpen,function(){tap();openLink(s.site)}));return}
    if(why)put(el('div','dp-new',why));head(W.dpGoes,s.name,s.site);put(list(s));put(el('div','dp-calm',(s.open===false?W.dpStops:W.dpStays)+' '+(s.seconds?W.dpTakes.replace('{t}',s.seconds<50?W.dpMinute:Math.max(1,Math.round(s.seconds/60))+' '+W.mm):W.dpTakesFew)));put(go(W.dpGo));folds(s)};
  var beat=function(){if(!box.isConnected){clearInterval(dpTick);dpTick=null;return}if(!ui||face!=='run'||ui.at<0)return;var s=(Date.now()-since)/1000;ui.rows[ui.at].c.textContent=dpClock(s);if(usual)ui.bar.style.width=Math.min(96,Math.round(s/usual*100))+'%'};
  var back=function(v,again){var b=el('div'),n=el('div','dp-v'),c=el('div','dp-calm'),m=el('div');var words=function(x){v=x;n.textContent=x.subject;c.textContent=(x.at?W.dpBackAt.replace('{t}',dpWhen(x.at))+' ':'')+W.dpBackStays};words(v);
    b.appendChild(n);b.appendChild(c);var g=btn('big soft',W.dpBackGo,function(t){tap();t.disabled=true;m.className='';m.textContent='';q({do:'back',to:v.version}).then(function(d){
      if(d&&d.ok&&d.card){a=Object.assign({},a,{id:d.card});if(win){win.id=d.card;win.keep=true}face='';return draw(d)}t.disabled=false;m.className='err';if(d&&d.back){words(d.back);m.textContent=W.dpBackChanged}else m.textContent=reasonText(d&&d.reason)})});
    g.setAttribute('data-block','tg-app-deploy-back');b.appendChild(g);b.appendChild(m);fold(ex,again?W.dpForward:W.dpBack,b)};
  var drawRun=function(r){if(face!=='run'){clear('run',r.returned?W.dpBackRunning:W.dpRunning);if(win)win.keep=true;head(W.dpTo,r.name,null);if(r.returned)put(el('div','dp-v',r.returned));ui={rows:[],at:-1};var st=put(el('div','dp-steps'));st.setAttribute('data-block','tg-app-deploy-course');
      [r.returned?W.dpBackBuild:W.dpBuild,W.dpSwitch,W.dpCheck].forEach(function(t,i){var o=el('div','dp-st');o.i=el('span','i','·');o.c=el('span','c');o.appendChild(o.i);o.appendChild(el('span','x',t));o.appendChild(o.c);st.appendChild(o);ui.rows.push(o);
        if(!i){var b=el('div','bar');ui.bar=el('i');ui.bar.style.width='0%';b.appendChild(ui.bar);st.appendChild(b);ui.track=b}});
      ui.note=put(el('div','dp-calm'));put(el('div','dp-calm',W.dpLeave));ui.pre=el('pre');fold(ex,W.dpLog,ui.pre);if(!dpTick)dpTick=setInterval(beat,1000)}
    usual=r.usual;since=Date.now()-(r.elapsed||0)*1000;ui.at=r.state==='checking'?2:r.state==='switching'?1:r.state==='queued'?-1:0;
    ui.rows.forEach(function(o,i){var ok=i<ui.at,now=i===ui.at;o.className='dp-st'+(ok?' ok':now?' now':'');if(o.s!==(ok?2:now?1:0)){o.s=ok?2:now?1:0;o.i.textContent=ok?'✓':now?'':'·';if(now)o.i.appendChild(el('span','spin'))}if(!now)o.c.textContent=''});
    ui.track.style.display=ui.at===0&&usual?'':'none';ui.note.textContent=r.state==='queued'?W.dpQueued.replace('{name}',r.behind||'…'):ui.at===2?(r.returned?W.dpBackChecking:W.dpChecking):r.retry?W.dpRetry:(r.open===false?W.dpShut:r.returned?W.dpBackOpen:W.dpOpenAll)+(usual&&ui.at===0?' '+W.dpUsual.replace('{t}',dpT(usual)):'');
    if(r.log&&r.log.length){ui.pre.textContent=r.log.join('\n')}beat();if(!runPoll)runPoll=setInterval(see,2000)};
  var over=function(){if(runPoll){clearInterval(runPoll);runPoll=null}};
  var drawDone=function(r,v){over();if(face==='done')return;clear('done',r.returned?W.dpBackDone:W.dpDone);if(win)win.keep=true;put(el('div','dp-end','✓'));head(W.dpNow,r.name,r.site);post('web_app_trigger_haptic_feedback',{type:'notification',notification_type:'success'});
    put(el('div','dp-calm',(r.seconds?W.dpTook.replace('{t}',dpT(r.seconds))+' ':'')+(r.seen==='here'?W.dpHere:r.returned?W.dpBackAgent:W.dpAgent)));if(r.site)put(btn('big',W.dpOpen,function(){tap();openLink(r.site)}));put(btn('big soft',W.dpClose,function(){closeWin();load()}));if(v)back(v,!!r.returned)};
  var drawFail=function(r,s,ch){over();if(face==='bad'&&!ch)return;if(ch&&s)return drawAsk(s,W.dpFixed);clear('bad',W.dpFailed);if(s)print=s.print;post('web_app_trigger_haptic_feedback',{type:'notification',notification_type:'error'});var k=(r.cause&&r.cause.kind)||'unknown';
    put(el('div','dp-end bad','!'));put(el('div',null,r.previousUp===false?W.dpDown:W.dpUp));put(el('div','dp-calm',(W.dpCauses[k]||W.dpCauses.unknown)+(k==='guard'&&r.cause.detail?' '+r.cause.detail:'')+' '+W.dpAgentKnows));put(go(W.dpAgain));
    if(r.log&&r.log.length){var p=el('pre',null,r.log.join('\n'));fold(ex,W.dpTail,p)}fold(ex,W.dpSay,say())};
  var draw=function(d){var r=d.run,k=r&&r.state;if(k==='done')return drawDone(r,d.back);if(k==='failed')return drawFail(r,d.sheet,d.changed);if(k==='gone'){over();if(win)win.keep=false;return closeWin(W.cardClosed)}
    if(k==='ask'||k==='again')return drawAsk(d.sheet,d.changed||k==='again'?(r.reason==='late'?W.dpLate:W.dpChanged):null);drawRun(r)};
  var see=function(){if(!box.isConnected&&face){over();return}q({do:'status'}).then(function(d){if(d&&d.ok)draw(d);else if(!face)bad(d&&d.reason)})};
  box.appendChild(msg);var sp=el('div','chk');sp.appendChild(el('span','spin'));put(sp);see()}
`

const WORDS = {
  ru: {
    actDeploy: 'Развернуть…', dpTileRun: 'Выкладываю на сайт — можно посмотреть ход', dpTileBad: 'Не получилось, сайт не тронут — откройте', dpTileSee: 'Посмотреть ход',
    dpGoes: 'На сайт уйдёт', dpMore: 'и ещё изменений: {n}', dpSettings: 'Новые настройки сайта', dpRebuild: 'Та же версия, собранная заново', dpDirty: 'Агент ещё правит файлы ({n}) — недоделанное тоже уйдёт на сайт',
    dpStays: 'Сайт всё время открыт: пока собирается новая версия, люди видят прежнюю.', dpStops: 'На время сборки сайт остановится и откроется уже с новой версией.', dpShut: 'Сайт остановлен до конца сборки.', dpChecking: 'Новая версия уже включена, смотрю на сайт снаружи.', dpTakes: 'Займёт около {t}.', dpMinute: 'минуты', dpTakesFew: 'Займёт несколько минут.', dpGo: 'Развернуть',
    dpDetails: 'Подробности · {n}', dpSay: 'Написать агенту', dpSayHint: 'Что поправить сначала? Напишите, надиктуйте или приложите файл', dpSaySend: 'Отправить агенту', dpSaid: '✓ Агент получил ваши слова. На сайте ничего не изменилось.',
    dpRunning: 'Выкладываю на сайт', dpTo: 'Элемент', dpBuild: 'Собираю новую версию', dpSwitch: 'Переключаю сайт на неё', dpCheck: 'Проверяю, что сайт открывается', dpOpenAll: 'Сайт открыт, люди видят прежнюю версию.', dpUsual: 'Обычно сборка занимает {t}.',
    dpLeave: 'Окно можно закрыть: работа не остановится, а карточка будет ждать в Пульте.', dpLog: 'Что происходит сейчас', dpQueued: 'Сейчас собирается «{name}». Ваша сборка начнётся сразу после неё.', dpRetry: 'Первая попытка сорвалась из-за памяти или сети — собираю ещё раз.',
    dpDone: 'Новая версия на сайте', dpNow: 'Уже открыто', dpTook: 'Заняло {t}.', dpAgent: 'Агент тоже посмотрит сайт и напишет, если что-то не так.', dpHere: 'Сайт отвечает на самом узле, снаружи проверить не вышло: сеть молчала. Агент проверит ещё раз.', dpOpen: 'Открыть сайт', dpClose: 'Закрыть',
    dpBack: 'Вернуть прежнюю версию', dpBackAt: 'Встала на сайт {t}.', dpBackStays: 'Вернётся только код: настройки, боты, записи агента и то, что вы добавили сами, останутся как сейчас. Версия, которая на сайте теперь, сохранится в истории.', dpBackGo: 'Вернуть её на сайт', dpBackChanged: 'Пока окно было открыто, прежней стала другая версия. Посмотрите и нажмите ещё раз.', dpForward: 'Передумали? Вернуть новую версию', dpBackCard: 'Вернуть прежнюю версию: {name}',
    dpBackRunning: 'Возвращаю прежнюю версию', dpBackBuild: 'Собираю прежнюю версию', dpBackOpen: 'Сайт открыт, люди пока видят нынешнюю версию.', dpBackChecking: 'Прежняя версия уже включена, смотрю на сайт снаружи.', dpBackDone: 'Прежняя версия снова на сайте', dpBackAgent: 'Агент узнает о возврате и спросит, что было не так.',
    dpFailed: 'Не получилось', dpUp: 'Сайт не тронут: прежняя версия продолжает работать.', dpDown: 'Прежняя версия тоже не отвечает.', dpAgentKnows: 'Агент уже знает и разбирается.', dpAgain: 'Повторить', dpTail: 'Последние строки журнала',
    dpCauses: { memory: 'Компьютеру не хватило памяти.', network: 'Оборвалась сеть.', access: 'Сборке не хватило прав на папку.', types: 'В новом коде ошибка.', seo: 'В новом коде ошибка.', guard: 'Проверка остановила сборку:', cut: 'Сборка прервалась на середине.', silent: 'Новая версия собралась, но сайт не ответил.', 'other-commit': 'Пока шла сборка, код изменился.', unknown: 'Причина пока не ясна.' },
    dpChanged: 'Пока карточка ждала, агент добавил новое. Вот свежий список — нажмите ещё раз.', dpFixed: 'Агент исправил код. Вот свежий список — нажмите ещё раз.', dpLate: 'Прошлое нажатие ждало слишком долго и сгорело — нажмите ещё раз.', dpNothing: 'Эта версия уже на сайте, выкладывать нечего.',
  },
  en: {
    actDeploy: 'Deploy…', dpTileRun: 'Going live — you can watch it', dpTileBad: 'It did not work, the site is untouched — open it', dpTileSee: 'Watch it',
    dpGoes: 'Going live', dpMore: 'and {n} more changes', dpSettings: 'New site settings', dpRebuild: 'The same version, built again', dpDirty: 'The agent is still editing files ({n}) — unfinished work goes live too',
    dpStays: 'The site stays open: while the new version is built, people see the previous one.', dpStops: 'The site stops for the build and opens with the new version.', dpShut: 'The site is stopped until the build ends.', dpChecking: 'The new version is on, looking at the site from outside.', dpTakes: 'It takes about {t}.', dpMinute: 'a minute', dpTakesFew: 'It takes a few minutes.', dpGo: 'Deploy',
    dpDetails: 'Details · {n}', dpSay: 'Write to the agent', dpSayHint: 'What should change first? Write, dictate or attach a file', dpSaySend: 'Send to the agent', dpSaid: '✓ The agent has your words. Nothing changed on the site.',
    dpRunning: 'Going live', dpTo: 'Element', dpBuild: 'Building the new version', dpSwitch: 'Switching the site to it', dpCheck: 'Checking that the site opens', dpOpenAll: 'The site is open, people see the previous version.', dpUsual: 'A build usually takes {t}.',
    dpLeave: 'You can close this window: the work goes on, and the card waits in the Pult.', dpLog: 'What is happening now', dpQueued: '«{name}» is being built now. Yours starts right after it.', dpRetry: 'The first try broke for want of memory or network — building again.',
    dpDone: 'The new version is live', dpNow: 'Open now', dpTook: 'It took {t}.', dpAgent: 'The agent looks at the site too and writes if something is wrong.', dpHere: 'The site answers on the node itself; it could not be checked from outside, the network was silent. The agent looks again.', dpOpen: 'Open the site', dpClose: 'Close',
    dpBack: 'Bring back the earlier version', dpBackAt: 'It went live {t}.', dpBackStays: 'Only the code comes back: settings, bots, the agent’s records and what you added yourself stay as they are now. The version on the site today stays in the history.', dpBackGo: 'Put it back on the site', dpBackChanged: 'While this window was open another version became the earlier one. Look at it and press again.', dpForward: 'Changed your mind? Bring back the new version', dpBackCard: 'Bring back the earlier version: {name}',
    dpBackRunning: 'Bringing the earlier version back', dpBackBuild: 'Building the earlier version', dpBackOpen: 'The site is open, people still see the version of today.', dpBackChecking: 'The earlier version is on, looking at the site from outside.', dpBackDone: 'The earlier version is live again', dpBackAgent: 'The agent hears about the return and will ask what was wrong.',
    dpFailed: 'It did not work', dpUp: 'The site is untouched: the previous version keeps working.', dpDown: 'The previous version does not answer either.', dpAgentKnows: 'The agent knows and is on it.', dpAgain: 'Try again', dpTail: 'The last lines of the log',
    dpCauses: { memory: 'The computer ran out of memory.', network: 'The network broke off.', access: 'The build had no right to a folder.', types: 'There is an error in the new code.', seo: 'There is an error in the new code.', guard: 'A check stopped the build:', cut: 'The build was cut off halfway.', silent: 'The new version was built, but the site did not answer.', 'other-commit': 'The code changed while it was being built.', unknown: 'The cause is not clear yet.' },
    dpChanged: 'The agent added something while the card waited. Here is the fresh list — press again.', dpFixed: 'The agent fixed the code. Here is the fresh list — press again.', dpLate: 'Your earlier press waited too long and expired — press again.', dpNothing: 'This version is live already, there is nothing to deploy.',
  },
}

const ERRORS = {
  ru: { 'preview-pending': 'У этого элемента ждёт решения предпросмотр: сначала «Принять» или «Отклонить».', 'not-installed': 'Этот элемент ещё не установлен.', 'no-element': 'Такого элемента на узле нет.', 'no-code': 'У элемента нет сохранённой версии.', 'no-previous': 'Более ранней версии в журнале нет.', 'already-running': 'Сейчас собирается другое — попробуйте через несколько минут.', 'folder-busy': 'Агент сейчас объединяет изменения в этой папке — попробуйте, когда он закончит.', 'same-version': 'На сайте уже ровно этот код.', 'git-failed': 'Не вышло: git отказал, ничего не изменилось.', 'answer-empty': 'Сначала напишите или приложите файл.' },
  en: { 'preview-pending': 'A preview of this element waits: «Accept» or «Reject» it first.', 'not-installed': 'This element is not installed yet.', 'no-element': 'There is no such element on the node.', 'no-code': 'The element has no saved version.', 'no-previous': 'The journal knows no earlier version.', 'already-running': 'Something else is being built now — try again in a few minutes.', 'folder-busy': 'The agent is merging changes in this folder — try again when it is done.', 'same-version': 'The site already runs exactly this code.', 'git-failed': 'It did not work: git refused, nothing changed.', 'answer-empty': 'Write something or attach a file first.' },
}

module.exports = { CSS, SOURCE, WORDS, ERRORS }
