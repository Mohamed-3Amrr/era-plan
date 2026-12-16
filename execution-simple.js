'use strict';
const executionDependencyDepths = new Map();
function dependencyDepths(stage = '') {
  if (executionDependencyDepths.has(stage)) return executionDependencyDepths.get(stage);
  const result = {};
  const active = new Set();
  function depth(id) {
    if (Object.hasOwn(result, id)) return result[id];
    if (active.has(id)) throw Error('Dependency cycle at ' + id);
    active.add(id);
    const sprintTask = stage === sprintThree.id ? campaignById[id] : stage === sprintTwo.id && sprintTwoById[id];
    const prerequisites = sprintTask ? sprintTask.depends : stage ? [] : tasks[id].depends;
    result[id] = Math.max(-1, ...prerequisites.map(depth)) + 1;
    active.delete(id);
    return result[id];
  }
  executionTasks.forEach(task => depth(task.id));
  executionDependencyDepths.set(stage, result);
  return result;
}
function orderExecutionTasks(rows) {
  const depth = dependencyDepths([sprintTwo.id, sprintThree.id].includes(filter.weekStage) ? filter.weekStage : '');
  return rows.slice().sort((a, b) => depth[a.id] - depth[b.id] || a.id.localeCompare(b.id, undefined, { numeric: true }));
}
function executionBrief(t){const isDelivery=['first','second'].includes(filter.weekStage),date=filter.weekStage==='second'?'5 November':'1 November';return `<section class="execution-brief"><h3>Expected outcome</h3><p>${esc(simpleOutcome(t))}</p>${isDelivery?`<p class="execution-date-note">This is part of the ${date} delivery. Prerequisites below are context, not extra tasks assigned to this delivery.</p>`:''}<div class="execution-prerequisites"><b>Needs these inputs first</b>${t.depends.length?t.depends.map(id=>`<a href="#work/${id}"><span>${id} · ${tasks[id].owner}</span><small>${esc(simpleTitle(tasks[id]))}</small></a>`).join(''):'<span>Foundation task; check the external inputs in the guide.</span>'}</div><p class="tagline">Build and test the data boundary with labelled references while upstream work is in progress. Real acceptance still needs the required delivered inputs and tests.</p><div class="actions"><a class="button soft" href="#outputs/${t.id}">Expected output, input references & acceptance →</a><a class="button soft" href="#workflow/${t.id}">Follow this task’s dependencies →</a></div></section>`;}
function simplifyExecutionMarkup(html,sub){const start=html.indexOf('<section class="advanced-filters"'),end=html.indexOf('<div id="work-scope"');if(start<0||end<0)return html;if(['first','second'].includes(filter.weekStage)&&filter.owner)filter.role='owned';
filter.change='';
const options=(rows,value)=>rows.map(([v,l])=>`<option value="${esc(v)}" ${value===v?'selected':''}>${esc(l)}</option>`).join('');
const checkpoint=prototypeCheckpointLabels[filter.weekStage];
const primary=`<section class="advanced-filters execution-simple-filters" aria-labelledby="execution-filters-title"><div class="filter-heading"><h2 id="execution-filters-title">Choose your work</h2><button id="clear-filters" class="button soft">Reset</button></div><div class="filters primary-filters"><label>Person<select id="owner-filter" aria-label="Owner">${options([['','All team'],...B.owners.map(o=>[o.name,o.name])],filter.owner)}</select></label><label>Show<select id="week-stage-filter" aria-label="Work phase">${options(workPhaseOptions,filter.weekStage)}${checkpoint?'<option hidden disabled selected>'+esc(checkpoint)+'</option>':''}</select></label><label class="search">Find a task<input id="task-search" type="search" placeholder="Task name or ID" value="${esc(filter.q)}"></label></div><p class="execution-order-note">Use Show to switch between the project backlog, prototype and sprint tasks.</p><div class="execution-filter-options"><div class="filters secondary-filters"><label>Responsibility<select id="role-filter" aria-label="Responsibility">${options([['both','Owned + supporting'],['owned','Owned only'],['support','Supporting only']],filter.role)}</select></label><label>Workstream<select id="stream-filter" aria-label="Workstream">${options([['','All workstreams'],['cyber','Cybersecurity'],['data','Intelligence and matching'],['ai','AI'],['platform','Platform']],filter.stream)}</select></label><label>Delivery layer<select id="scope-filter" aria-label="Delivery scope">${options([['','All delivery layers'],...[...new Set([...executionTasks.map(t=>t.releaseLayer),sprintTwo.label,sprintThree.label])].map(v=>[v,v])],filter.layer)}</select></label><label>Project stage<select id="gate-filter" aria-label="Gate">${options([['','All stages'],...Object.entries(gateNames)],filter.gate)}</select></label><label>Dependencies<select id="readiness-filter" aria-label="Plan relationship">${options([['','All tasks'],['foundation','No prerequisites'],['dependent','Has prerequisites'],['critical','Core dependency chain'],['noncritical','Outside core dependency chain']],filter.readiness)}</select></label></div><p class="filter-note">Choose a person to focus on owned work, supporting work, or both.</p><div class="execution-types" role="group" aria-label="Filter by work type">${['All','Research','Build','Experiment','Integration','Testing'].map(x=>`<button data-type="${x}" aria-pressed="${(filter.type||'All')===x}">${x}</button>`).join('')}</div></div></section>`;
return html.slice(0,start).replace(/<div class="execution-people"[^>]*>[\s\S]*?<\/div>/,'')+primary+html.slice(end);}
function taskOutsideBrief(t){return '<span class="task-outside-brief"><span><b>To deliver:</b> '+esc(t.output)+'</span><span><b>Needs first:</b> '+(t.depends.length?t.depends.map(id=>esc(id+' · '+tasks[id].owner)).join(' / '):'No task prerequisites')+'</span></span>';}
