// 位置筛选只依据已有位置描述，不推断病症概率。
let positionChoice='',workflowStep=1;
const positionTerms=['前侧','后侧','内侧','外侧','上方','下方','深部','足跟','足弓','前掌','拇趾'];
function positionText(item){return [item[2],item[10]||''].join(' ').replaceAll('前方','前侧').replaceAll('后方','后侧').replaceAll('内缘','内侧').replaceAll('外缘','外侧').replaceAll('上缘','上方').replaceAll('下缘','下方').replaceAll('前内','前侧 内侧').replaceAll('前外','前侧 外侧').replaceAll('后内','后侧 内侧').replaceAll('后外','后侧 外侧').replaceAll('内后','内侧 后侧').replaceAll('内上','内侧 上方').replaceAll('内踝','内侧踝').replaceAll('外踝','外侧踝').replaceAll('前脚掌','前掌').replaceAll('大脚趾','拇趾');}
function matchesPosition(item){return !positionChoice||positionText(item).includes(positionChoice);}
function renderPositionPicker(region){
 const choices=positionTerms.map(term=>({term,count:region.items.filter(i=>positionText(i).includes(term)).length})).filter(c=>c.count);
 $('position-picker').innerHTML=`<strong>先缩小疼痛位置</strong><p>可选大概方向，再用关键词查找。位置可能重叠，筛选不能排除其他损伤。</p><div>${[{term:'',count:region.items.length},...choices].map(c=>`<button type="button" data-position="${c.term}" aria-pressed="${c.term===positionChoice}">${c.term||'全部 / 不确定'} <small>${c.count}</small></button>`).join('')}</div>`;
}
function updateSteps(){document.querySelectorAll('[data-step]').forEach(b=>{const active=Number(b.dataset.step)===workflowStep;b.classList.toggle('current',active);if(active)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});}
$('conditions').insertAdjacentHTML('beforebegin','<section id="position-picker" aria-label="按具体疼痛位置筛选"></section>');
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.position!==undefined){positionChoice=b.dataset.position;condition=-1;workflowStep=2;render();}
 if(b.dataset.step){workflowStep=Number(b.dataset.step);updateSteps();const target=workflowStep===1?$('body-title'):workflowStep===2?$('region-title'):document.querySelector('#detail .description-row + .description-row')||$('safety');target.scrollIntoView({behavior:'smooth',block:'start'});}
});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.region||b.dataset.relatedCondition||b.id==='clear-search'){positionChoice='';}if(b.dataset.region||b.dataset.condition!==undefined||b.dataset.relatedCondition)workflowStep=2;},true);
const oldV5Render=render;
render=function(){renderPositionPicker(regions.find(r=>r.id===selected));oldV5Render();updateSteps();};
render();
