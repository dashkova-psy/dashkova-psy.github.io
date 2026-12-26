(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('motion-ready');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');observer.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -15px 0px'});
$$('[data-enter],[data-word-reveal]').forEach(e=>observer.observe(e));
// Ensure the first screen's typography is present before waiting for scroll.
requestAnimationFrame(()=>$$('#top [data-enter],#top [data-word-reveal]').forEach(e=>e.classList.add('entered')));

const switchRoot=$('#balance [style*="height:220vh"]');
let switchFirst,switchSecond,knob,track;
if(switchRoot){
 const grid=$('[style*="display:grid"]',switchRoot);switchFirst=grid?.firstElementChild;switchSecond=grid?.lastElementChild;
 track=$('span[style*="width:52px"]',switchRoot);knob=track?.firstElementChild;
 if(track){track.parentElement.firstChild.textContent='Равновесие';track.parentElement.setAttribute('aria-hidden','true')}
 if(switchSecond){switchSecond.removeAttribute('data-enter');switchSecond.classList.add('switch-second');switchSecond.style.opacity='0';switchSecond.style.transform='translateY(28px)'}
}
const philosophy=$('[data-scroll-text]');
if(philosophy){const words=philosophy.textContent.split(/\s+/);philosophy.textContent='';words.forEach(w=>{const span=document.createElement('span');span.textContent=w+' ';span.style.color='#aaa196';philosophy.append(span)})}
const stepsRoot=$('#first-session [style*="height:320vh"]');
let stepCards=[],stepDots=[],stepRoll;
if(stepsRoot){
 stepsRoot.style.visibility='visible';stepsRoot.classList.add('preview-steps');
 stepCards=$$('h3',stepsRoot).map(h=>h.parentElement);
 stepCards.forEach((card,i)=>{observer.unobserve(card);card.removeAttribute('data-enter');card.style.transition='opacity .65s ease, transform .65s cubic-bezier(.22,1,.36,1)';card.style.opacity=i===0?'1':'0';card.style.transform=i===0?'none':'translateY(25px)';card.setAttribute('aria-hidden',String(i!==0));const label=$('span',card);if(label)label.textContent=`Шаг 0${i+1} из 04`});
 stepDots=$$('span[style*="height:2px"]',stepsRoot);
 stepRoll=$('span[style*="flex-direction:column"]',stepsRoot);if(stepRoll)stepRoll.style.transition='transform .8s cubic-bezier(.22,1,.36,1)';
}
const quote=$('#quote'),quoteRope=$('#quote [data-framer-name="Rope Line"] path');
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));let ticking=false;
function scrollMotion(){
 ticking=false;
 if(quote){const rect=quote.getBoundingClientRect();const p=reduced?1:clamp((innerHeight*.95-rect.top)/(innerHeight*.8));const clip=`ellipse(${60+90*p}% ${28+172*p}% at 50% ${104-54*p}%)`;quote.style.clipPath=clip;quote.style.webkitClipPath=clip;if(quoteRope){quoteRope.style.strokeDasharray='1 1';quoteRope.style.strokeDashoffset=String(1-p)}}
 if(switchRoot&&switchFirst&&switchSecond){
  const rect=switchRoot.getBoundingClientRect();const progress=clamp(-rect.top/(rect.height-innerHeight));const cross=clamp((progress-.25)/.28);
  switchFirst.style.opacity=String(1-cross);switchFirst.style.transform=`translateY(${-18*cross}px)`;
  switchSecond.style.opacity=String(cross);switchSecond.style.transform=`translateY(${28*(1-cross)}px)`;
  if(knob)knob.style.transform=`translateX(${22*cross}px)`;
  if(track)track.style.background=cross>.5?'#3f5e5c':'#d8cfc2';
 }
 if(philosophy){const rect=philosophy.getBoundingClientRect(),progress=clamp((innerHeight*.85-rect.top)/(innerHeight*.6));const spans=[...philosophy.children];spans.forEach((s,i)=>s.style.color=reduced||i/spans.length<progress?'#1e1b18':'#aaa196')}
 if(stepsRoot){const rect=stepsRoot.getBoundingClientRect(),progress=clamp(-rect.top/(rect.height-innerHeight));const current=Math.min(3,Math.floor(progress*4));stepCards.forEach((card,i)=>{card.style.opacity=i===current?'1':'0';card.style.transform=i===current?'none':`translateY(${i<current?-25:25}px)`;card.style.pointerEvents=i===current?'auto':'none';card.setAttribute('aria-hidden',String(i!==current))});stepDots.forEach((dot,i)=>{dot.style.width=i===current?'44px':'18px';dot.style.background=i===current?'#3f5e5c':'#d8cfc2'});if(stepRoll)stepRoll.style.transform=`translateY(-${current}em)`}
 if(!reduced){const hero=$('#top');if(hero){const y=clamp(-hero.getBoundingClientRect().top,0,innerHeight);$$('#top [data-framer-name="Photo"] img').forEach(img=>img.style.transform=`scale(1.025) translateY(${y*.045}px)`)}}
}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(scrollMotion);ticking=true}},{passive:true});addEventListener('resize',scrollMotion);scrollMotion();

$$('[data-framer-name="FAQ Row"] button').forEach(button=>button.addEventListener('click',()=>{
 const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));const panel=document.getElementById(button.getAttribute('aria-controls'));panel.hidden=open;
}));

const feeButtons=$$('[aria-label="Выберите направление"] button');
const psychology=[['Первая встреча','20 минут · Знакомство и обсуждение запроса'],['Индивидуальная консультация','Онлайн · для взрослых'],['Пакет 10 сессий','Экономия 30%'],['Поддержка при СДВГ','Формат обсуждается индивидуально'],['Поддержка в чате','В течение дня вы задаёте вопросы, я отвечаю в чате']];
const coaching=[['Индивидуальный коучинг','Онлайн · для взрослых'],['Знакомство с запросом','20 минут · Цели, ожидания и формат работы'],['Работа над целью','Шаги и решения, которые подходят вам'],['Условия встреч','Стоимость и длительность уточним лично']];
feeButtons.forEach((button,index)=>button.addEventListener('click',()=>{
 feeButtons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===index));b.style.background=i===index?'rgb(63, 94, 92)':'transparent';b.style.color=i===index?'rgb(251, 248, 243)':'rgb(30, 27, 24)'});
 $$('[data-fee-row]').forEach((row,i)=>{const entry=(index?coaching:psychology)[i];row.style.display=entry?'flex':'none';if(!entry)return;const spans=$$('span',row).filter(s=>!s.children.length);spans[0].textContent=entry[0];spans[1].textContent=entry[1];spans[2].textContent=index?(/Знакомство/.test(entry[0])?'Бесплатно':'По запросу'):['Бесплатно','3 000 ₽','20 000 ₽','3 000 ₽','4 000 ₽ / неделя'][i]});if(!reduced){const table=$('#fees ul');table?.animate([{opacity:.4,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})}
}));

// Accessible mobile navigation, kept behind the template's existing menu button.
const menu=document.createElement('dialog');menu.className='preview-dialog preview-menu';menu.setAttribute('aria-label','Навигация');menu.innerHTML='<button class="close" aria-label="Закрыть меню">×</button><a href="#about">Обо мне</a><a href="#services">Форматы работы</a><a href="#help">С чем помогаю</a><a href="#fees">Условия</a><a href="#first-session">Первая встреча — бесплатно</a><a href="#education">Образование</a><a href="#journal">Заметки</a><a href="#contact">Связаться</a>';document.body.append(menu);
$$('[data-framer-name="Menu Button"]').forEach(b=>{b.setAttribute('aria-label','Открыть меню');b.addEventListener('click',()=>menu.showModal())});$('.close',menu).addEventListener('click',()=>menu.close());$$('a',menu).forEach(a=>a.addEventListener('click',()=>menu.close()));

const details=document.createElement('dialog');details.className='preview-dialog';details.setAttribute('aria-labelledby','detail-title');document.body.append(details);
function showDetail(title,text,label='Подробнее',contact=true){
 if(details.open)details.close();details.style.removeProperty('width');details.classList.remove('certificate-dialog');details.replaceChildren();const close=document.createElement('button');close.className='close';close.setAttribute('aria-label','Закрыть');close.textContent='×';close.addEventListener('click',()=>details.close());details.append(close);
 const eyebrow=document.createElement('div');eyebrow.className='eyebrow';eyebrow.textContent=label;details.append(eyebrow);
 const h=document.createElement('h2');h.id='detail-title';h.textContent=title;details.append(h);
 text.forEach(t=>{const p=document.createElement('p');p.textContent=t;details.append(p)});
 if(contact){const a=document.createElement('a');a.className='action';a.href='https://psy-chat.ru/therapist/ekaterina-dashkova';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Обсудить консультацию';details.append(a)}
 details.showModal();
}
details.addEventListener('click',e=>{if(e.target===details){const r=details.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)details.close()}});
const services=[
 ['Психологическое консультирование',['Встречи для взрослых, которые хотят лучше понимать свои эмоции, привычные реакции на стресс и отношения с собой. Основной подход — когнитивно-поведенческий.','Вместе исследуем связь ситуации, мыслей, чувств и поведения. Будем искать посильные шаги и навыки, которые можно пробовать между встречами. Стоимость одной встречи — 3 000 ₽. Пакет из 10 встреч — 20 000 ₽.']],
 ['Коучинг',['Пространство, чтобы прояснить важную для вас цель, разобраться в препятствиях и выбрать следующие шаги.','Работа строится вокруг вашего запроса и решений, которые подходят вашей жизни. В начале обсудим вашу цель и выберем удобный формат работы.']],
 ['Работа с людьми с СДВГ',['На консультации можно обсудить повседневные трудности, перегрузку и способы поддержки себя. Екатерина работает с этой аудиторией.','Конкретные темы и формат определим после знакомства. Стоимость встречи — 3 000 ₽. Это психологическая поддержка; медицинская диагностика и назначение лечения в этот формат не входят.']],
 ['Первая встреча — бесплатно',['Познакомимся, обсудим ваш запрос и ожидания. Я расскажу о своём подходе и отвечу на вопросы.','Не нужно заранее готовить подробный рассказ. Можно начать с того, что сейчас беспокоит, или с ощущения, которое пока сложно описать. Первая встреча — бесплатно, 20 минут. Удобное время согласуем до записи.']]
];
$$('#services [data-framer-name="Service Card"]').forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();showDetail(...services[i],'Формат работы')}));
const articles=[
 [
  "О чём говорить, если пока не знаешь свой запрос",
  [
   "Иногда желание обратиться к психологу появляется раньше, чем точные слова. Вроде бы ничего особенного не случилось, но привычная жизнь требует всё больше сил. Или, наоборот, событий так много, что трудно понять, с какого из них начать. «Мне сложно», «я всё время напряжена» и «я не понимаю, чего хочу» — уже возможное начало разговора.",
   "Для первой встречи не обязательно готовить последовательный рассказ о себе. Можно принести один эпизод: недавний разговор, после которого стало тяжело, выходной, в который не получилось отдохнуть, или решение, которое вы давно откладываете. Через конкретную ситуацию бывает проще приблизиться к тому, что сейчас важно.",
   "Если мысли путаются, можно заранее записать несколько коротких фраз. Что беспокоит чаще всего? В какие моменты становится особенно непросто? Что хотелось бы получать от встреч? Эти записи нужны только для вашего удобства: их не обязательно читать вслух или превращать в подробный список задач.",
   "Не знать ответа на вопрос психолога, сделать паузу, вернуться к уже сказанному — нормально. Можно прямо сказать: «Мне пока трудно об этом говорить» или «Я не уверена, что правильно объясняю». Уточнения и поиск подходящих слов могут стать частью самой встречи.",
   "Запрос не обязан оставаться неизменным. Иногда разговор начинается с усталости, а затем становится яснее, какое место в ней занимают отношения, ожидания от себя или сложность просить о помощи. Это не означает, что первоначальная тема была неправильной: просто постепенно появляется больше контекста.",
   "В начале работы можно обсудить и сам процесс: какие вопросы вам помогают, в каком темпе удобно разговаривать, чего вы ожидаете от специалиста. Для знакомства достаточно того понимания себя, которое есть сейчас. Остальное можно исследовать постепенно."
  ]
 ],
 [
  "Как замечать свои привычные реакции на стресс",
  [
   "В напряжённый день мы часто действуем быстрее, чем успеваем понять, что чувствуем. Кто-то начинает проверять сообщения, кто-то откладывает даже небольшие задачи, замолкает или берётся за всё сразу. Привычная реакция не всегда выглядит как переживание стресса: иногда она похожа на занятость, раздражение или желание, чтобы все ненадолго оставили в покое.",
   "Чтобы заметить свой способ реагировать, можно вспомнить одну недавнюю ситуацию. Что произошло перед тем, как изменилось настроение? Например, пришло короткое сообщение без пояснений, сорвался план или возникла дополнительная просьба. Полезно описывать сам эпизод отдельно от предположений о том, что другие люди имели в виду.",
   "Следующий вопрос — что вы заметили в себе. Это могут быть мысли «я не успею», «сейчас будут недовольны», чувство растерянности, напряжённые плечи или желание немедленно отвлечься. Необязательно находить точное название каждому переживанию. Даже фраза «в этот момент стало тесно и неуютно» передаёт что-то важное о вашем опыте.",
   "Затем можно посмотреть, что произошло дальше: вы ответили сразу, отложили разговор, стали перепроверять работу или начали критиковать себя? И как почувствовали себя после этого — через несколько минут и позднее? Один и тот же способ может ненадолго облегчать напряжение и одновременно создавать дополнительные трудности.",
   "Задача наблюдения — не оценить свою реакцию как хорошую или плохую. Скорее, увидеть последовательность и условия, в которых она появляется. Возможно, значение имеют усталость, недостаток времени, неопределённость или ощущение, что от вас ждут слишком многого. Это повод отнестись к ситуации внимательнее, а не предъявить себе ещё одно требование.",
   "Не нужно следить за собой весь день или разбирать каждый разговор. Иногда достаточно одного замеченного эпизода. Его можно принести на консультацию и вместе исследовать, какая поддержка была бы полезна именно в тот момент и какие другие варианты хотелось бы попробовать."
  ]
 ],
 [
  "Внутренний критик: как начать его замечать",
  [
   "«Опять не справилась», «другие могут лучше», «надо было догадаться раньше» — внутренний комментарий бывает настолько привычным, что почти сливается с описанием событий. Но между фактом «я не закончила задачу сегодня» и выводом «я ни на что не способна» есть разница. Замечать её — один из способов внимательнее услышать, как вы разговариваете с собой.",
   "Для начала можно обратить внимание на конкретную фразу, которая появляется после ошибки, отказа или сравнения с другим человеком. Как она звучит? Есть ли в ней слова «всегда», «никогда», «должна»? Что происходит с настроением и желанием действовать, когда вы её слышите? Здесь не требуется немедленно спорить с собой или заменять мысль на позитивную.",
   "Иногда за жёстким комментарием можно заметить опасение: подвести кого-то, оказаться недостаточно хорошей, потерять уважение или не справиться с последствиями. Это предположение, которое стоит исследовать, а не готовое объяснение для любой ситуации. У разных людей похожие слова могут быть связаны с разным опытом.",
   "Можно попробовать описать случившееся более конкретно. Что именно не получилось? Какие обстоятельства на это повлияли? Что зависело от вас, а что находилось за пределами вашего контроля? Такой разговор не отменяет ответственности за свои действия, но помогает отделить отдельный поступок от оценки всей личности.",
   "Ещё один вопрос — как бы вы рассказали об этой ситуации человеку, к которому относитесь с уважением. Возможно, в ответе появятся и признание трудности, и возможность что-то исправить. Необязательно сразу находить тёплые слова: иногда достаточно убрать оскорбление и оставить ясное, точное описание того, что произошло.",
   "Если привычный голос критика возвращается, это не делает наблюдение бесполезным. Можно замечать его снова, без требования быстро изменить внутренний диалог. На консультации есть место, чтобы обсуждать такие реакции, их контекст и более бережные способы поддерживать себя в сложных ситуациях."
  ]
 ]
];
$$('#journal a').filter(a=>a.querySelector('h3')).forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();showDetail(...articles[i],'Заметки',false)}));
const allNotes=$$('#journal a').find(a=>a.textContent.trim()==='Все заметки');
allNotes?.addEventListener('click',e=>{e.preventDefault();showDetail('Заметки о себе',[],'Статьи',false);articles.forEach(article=>{const b=document.createElement('button');b.type='button';b.className='note-choice';b.textContent=article[0];b.addEventListener('click',()=>{details.close();showDetail(...article,'Заметки',false)});details.append(b)})});
function fitCertificate(){
 if(!details.classList.contains('certificate-dialog'))return;
 const img=$('.certificate-full',details);
 if(innerWidth<810){details.style.removeProperty('width');return}
 if(img?.naturalWidth&&img.naturalHeight){const photoWidth=Math.min(1064,innerWidth-88,innerHeight*.62*img.naturalWidth/img.naturalHeight);details.style.width=Math.ceil(photoWidth+56)+'px'}
}
addEventListener('resize',fitCertificate);
$$('#education a').filter(a=>a.querySelector('h3')).forEach(a=>{
 const certificate=a.dataset.certificateSrc;
 if(!certificate)a.href='#education';
 a.addEventListener('click',e=>{
  e.preventDefault();
  if(certificate){
   showDetail($('h3',a).textContent,[],'Образование',false);
   details.classList.add('certificate-dialog');
   const image=document.createElement('img');image.src=certificate;image.alt=$('img',a).alt;image.className='certificate-full';image.addEventListener('load',fitCertificate);details.append(image);if(image.complete)fitCertificate();
  }else{
   showDetail($('h3',a).textContent,['Регулярные супервизии и личная терапия — часть моей профессиональной практики. Более 100 часов.'],'Профессиональная поддержка',false);
  }
 });
});
// No audio or video is needed for this photo-only review.
$$('audio,video').forEach(el=>el.remove());
})();
