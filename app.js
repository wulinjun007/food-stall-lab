const models = [
 ['第一性原理','把一份餐拆成顾客需求、安全交付、采购、加工、履约和成本；检验每个环节是否必要。'],
 ['系统思维','画出备货、销售、损耗、排队和复购之间的反馈，注意改菜单可能增加备货负担。'],
 ['概率思维','以多个日期观察销量区间；小样本不能精确推断未来概率，按悲观、基准、乐观三种情景估算。'],
 ['复利思维','长期保存标准配方、顾客反馈、供应商表现和问题修复记录；数据有质量才可能产生累积价值。'],
 ['逆向思维','先列出会导致食安事故、亏损或无法交付的情况，再设置检查和停止条件。'],
 ['二阶思维','降价可能带来订单，也可能增加排队、损耗和工作时长；同时记录后续影响。'],
 ['机会成本','比较开摊时间用于工作、学习或休息的价值，不只看现金流入。'],
 ['边际思维','再卖一份带来多少贡献？如果超出产能导致等待或加人，增量成本会变化。'],
 ['均值回归','一次爆单或雨天低谷都可能不具代表性；对照不同日期与天气重复观察。'],
 ['帕累托法则','统计不同菜品的订单、贡献和操作时间，寻找重点；80/20 不是必然比例。'],
 ['奥卡姆剃刀','同等解释力下优先考虑较简单的原因，但要用观察与对照排除其他解释。'],
 ['证实偏差','保留拒绝购买、退款和差评原话；主动找会推翻当前方案的顾客。'],
 ['认知偏误清单','记录最初定价、参照物和选择理由，警惕锚定、沉没成本和只记住极端反馈。'],
 ['峰终体验','观察取餐高峰和最后交付是否顺畅；不要假定体验只由两个时刻决定。'],
 ['福格行为模型','将动机、完成难度和触发条件作为访谈假设；模型用于提问而非精确的乘法预测。'],
 ['地图不等于疆域','将推测标注为假设，用现场计时、单据和顾客行为修正。'],
 ['能力圈','识别自己不懂的食品工艺、法规和财务边界，向合适的专业人士核实。'],
 ['囚徒困境','分析摊主、场地方与供应商的激励是否冲突；具体关系不必强套成囚徒困境。'],
 ['代理问题','外包或合作伙伴的考核可能只看销量；把卫生、损耗与客诉责任写清楚。'],
 ['反脆弱','在可承受损失下做小实验、保存复盘；食品安全不适合通过冒险“试错”获得收益。']
];
const risks = [
 ['信息过载','限定本周只验证一个需求，停止无目的刷案例。'],['过度打磨','先做访谈和合规核实，不等菜单或品牌完美。'],['选址过度分析','比较少量可行地点，以实地记录与合法性筛选。'],['定价锚定','分别测试成本下限与顾客真实支付意愿。'],['沉没成本','用未来成本和收益决定是否继续，不为回本硬撑。'],['全有或全无','先做不接触食材的需求测试，条件成熟再进入下一步。'],['工具跳跃','只选一个记录工具完成成本和访谈闭环。'],['确认偏误','每次复盘记录至少一条不支持方案的证据。'],['并行过多','同一阶段只测一个客群和一个核心情景。'],['只看感觉','记录付费、退款、损耗与总人工，区分意向和成交。'],['时间焦虑','设置预算、可用时间和复盘日期，不因着急跳过安全。'],['低估交付','把采购、备餐、清洁、补货和异常都计入时间。'],['追逐热点','新点子先放清单，只有改善当前问题才纳入实验。'],['只重短期','保存配方、报价、反馈及版本，形成可追溯记录。'],['叙事固化','持续问顾客真正购买的价值，而非只坚持自己喜欢的品类。'],['准备代替验证','设立开始访谈的日期，不把调研当成无限任务。'],['比较对象错位','比较同场景、相近客群和相近成本结构的案例。'],['高估 AI','核实模型的法规引用、公式和事实；不让它决定食安。'],['目标漂移','写下本周要解决的一句话问题，复盘后再更换。'],['负面循环','将担忧转成具体可验证动作，并允许暂停或停止。']
];
const modelArea=document.querySelector('#models');
models.forEach(([name,body])=>{const d=document.createElement('details');const s=document.createElement('summary');s.textContent=name;const p=document.createElement('p');p.textContent=body;d.append(s,p);modelArea.append(d)});
const riskArea=document.querySelector('#risks');
risks.forEach(([name,body])=>{const a=document.createElement('article'),h=document.createElement('h4'),p=document.createElement('p');h.textContent=name;p.textContent=body;a.append(h,p);riskArea.append(a)});
const paths={normal:['正常执行','输入去标识样本，生成经营卡；计算独立核对，人工通过后保存版本。','接收 → 草稿 → 计算核验 → 人工通过 → 存档'],timeout:['模型超时','记录任务编号、已完成步骤与产物；检查是否已有结果，再按平台能力恢复，避免重复执行。','接收 → 草稿已保存 → 超时 → 查状态 → 有条件恢复'],review:['人工退回','记录具体问题与原稿版本，只重做被退回步骤；重新核对事实与公式后再审核。','接收 → 草稿 → 人工退回 → 定点修改 → 重新审核']};
const pathBox=document.querySelector('#path-content');
function showPath(key){const [title,description,steps]=paths[key];pathBox.replaceChildren();const h=document.createElement('strong'),p=document.createElement('p'),c=document.createElement('code');h.textContent=title;p.textContent=description;c.textContent=steps;pathBox.append(h,p,c);document.querySelectorAll('[data-path]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.path===key)))}
document.querySelectorAll('[data-path]').forEach(b=>b.addEventListener('click',()=>showPath(b.dataset.path)));showPath('normal');
const form=document.querySelector('#calc-form');
const number=(n)=>Number(form.elements[n].value);
const fmt=(n)=>new Intl.NumberFormat('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
function calculate(){const names=['price','ingredients','waste','variable','fixed','labor','sold','capacity'];const missing=names.some(n=>form.elements[n].value.trim()===''||!Number.isFinite(number(n))||number(n)<0);const waste=number('waste');if(missing||waste>=100||!Number.isInteger(number('sold'))||!Number.isInteger(number('capacity'))){document.querySelector('#contribution').textContent='—';document.querySelector('#break-even').textContent='—';document.querySelector('#daily').textContent='—';document.querySelector('#calc-note').textContent='请输入非负数字，损耗率必须小于 100%，销量和产能必须为整数。';return}const price=number('price'),ingredients=number('ingredients'),variable=number('variable'),fixed=number('fixed'),labor=number('labor'),sold=number('sold'),capacity=number('capacity');const contribution=price-ingredients/(1-waste/100)-variable;const daily=contribution*sold-fixed-labor;const costs=fixed+labor;const ratio=contribution>0?costs/contribution:0;const minimum=costs===0?0:contribution>0?Math.ceil(ratio-Number.EPSILON*Math.max(1,ratio)*4):null;document.querySelector('#contribution').textContent='¥'+fmt(contribution);document.querySelector('#break-even').textContent=minimum===null?'无法保本':String(minimum);document.querySelector('#daily').textContent='¥'+fmt(daily);let messages=[];if(contribution<=0)messages.push(costs===0?'固定及人工成本为零时，零销量是账面收支相等；单份贡献不为正，不代表经营可盈利。':'单份贡献不为正，按当前假设增加销量不能覆盖正的固定和人工成本。');if(sold>capacity)messages.push('预计售出超过可交付上限，请调整销量或重新核实产能。');if(minimum!==null&&minimum>capacity)messages.push('理论保本销量超过当前产能。');if(!messages.length)messages.push('这是静态测算；请用实测损耗、退款与总工时复核。');document.querySelector('#calc-note').textContent=messages.join(' ')}
form.addEventListener('input',calculate);calculate();
document.querySelector('#copy-requirement').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');const text=document.querySelector('.rewrite>div:nth-child(2)>p').textContent;try{await navigator.clipboard.writeText(text);status.textContent=' 已复制';}catch(e){status.textContent=' 无法自动复制，请选中上方文字手动复制。'}});

// The photograph is an illustrative asset, with the original drawing as an offline fallback.
const sceneImage=document.querySelector('#hero-scene');
const fallbackScene=document.querySelector('#hero-fallback');
function showSceneFallback(){sceneImage.hidden=true;fallbackScene.hidden=false}
sceneImage.addEventListener('error',showSceneFallback);
if(sceneImage.complete&&!sceneImage.naturalWidth)showSceneFallback();

// Bars compare absolute amounts at a common scale; text preserves the sign for losses.
function updateCostChart(){
  const fields=['price','ingredients','waste','variable','fixed','labor','sold','capacity'];
  const bad=fields.some(n=>form.elements[n].value.trim()===''||!Number.isFinite(number(n))||number(n)<0)||number('waste')>=100||!Number.isInteger(number('sold'))||!Number.isInteger(number('capacity'));
  const names=['price','cost','contribution'];
  if(bad){names.forEach(n=>{document.querySelector('#bar-'+n).style.width='0%';document.querySelector('#bar-'+n+'-value').textContent='—'});return}
  const price=number('price');
  const cost=number('ingredients')/(1-number('waste')/100)+number('variable');
  const contribution=price-cost;
  const scale=Math.max(price,cost,Math.abs(contribution),.01);
  const values={price,cost,contribution};
  names.forEach(n=>{const value=values[n];const bar=document.querySelector('#bar-'+n);bar.style.width=(100*Math.abs(value)/scale)+'%';bar.classList.toggle('negative',value<0);document.querySelector('#bar-'+n+'-value').textContent=(value<0?'−¥':'¥')+fmt(Math.abs(value))});
}
form.addEventListener('input',updateCostChart);
updateCostChart();
