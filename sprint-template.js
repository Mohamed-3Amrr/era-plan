'use strict';

function sprintOwnerGuide({ sprint, owner, profile, start, questions, outcome, ownedHref, supportHref, backlogHref }) {
  const taskLinks = start.map(({ id, title, href }) => `<a class="chip" href="${esc(href)}">${esc(id)} · ${esc(title)}</a>`).join('');
  return `<article class="card simple-objective" aria-label="${esc(owner)} ${esc(sprint.label)} assignment">
    <span class="label">${esc(sprint.label)} · ${esc(owner)}</span>
    <h2>${esc(profile.heading)}</h2><p>${esc(profile.role)}</p>
    <p><b>Work with the team.</b> ${esc(profile.team)}</p>
    <p><b>What you hand over.</b> ${esc(profile.handoff)}</p>
    ${outcome ? `<p><b>In the Saturday walkthrough.</b> ${esc(outcome)}</p>` : ''}
    <p><b>Evidence of completion.</b> ${esc(profile.acceptance)}</p>
  </article>
  <aside class="note personal-start"><h3>Start here</h3><p>${esc(profile.waiting)}</p><div class="chips">${taskLinks}</div></aside>
  ${researchResponsibilityPanel(owner, questions, 'Record the decisions and evidence below with the teammates who use the results.')}
  <div class="actions section-head"><a class="button teal" href="${esc(ownedHref)}">My owned work in ${esc(sprint.label)}</a>
  <a class="button soft" href="${esc(supportHref)}">Supporting work</a>
  <a class="button soft" href="${esc(backlogHref)}">My full project backlog</a></div>`;
}

function sprintTaskGuide(task, guide, labels, sections, open = false) {
  const target = (section, label) => `<a href="#task-${section}-${task.id}" data-task-section="task-${section}-${task.id}">${esc(label)}</a>`;
  const navigation = [['purpose', 'The problem'], ['delivery', 'Enough to complete'], ['investigate', 'Questions to research'], ['growth', 'Useful improvement'], ['technical', 'Technical reference']];
  return `<details class="task" id="task-${task.id}"${open ? ' open' : ''}><summary>
    <span class="task-id">${esc(task.id)}</span><div class="task-title">${esc(task.title)}
    <small>${esc(task.owner)} · ${esc(labels.stream)}</small>
    <span class="schedule-tags"><span class="schedule-tag ${labels.optional ? 'later' : 'first'}">${esc(labels.scope)} · ${esc(labels.kind)} · ${labels.estimate ? 'Estimated time · ' + esc(labels.estimate) : task.weight + ' pts'}</span></span>
    <span class="task-outside-brief"><span><b>To deliver</b> ${esc(task.deliverables.join(' · '))}</span></span></div>
    <div class="summary-status"><span class="label">${labels.optional ? 'Optional' : 'Planned'}</span></div></summary>
    <div class="task-body clarity-pilot" data-task-brief="${task.id}">
      <header class="clarity-intro"><span class="kicker">UNDERSTAND THE TASK · ${esc(task.id)}</span><h2>${esc(task.goal)}</h2>
      <p><b>${esc(task.owner)}</b> owns this delivery in ${esc(labels.sprint)}.</p></header>
      <nav class="task-section-nav" aria-label="${task.id} reading guide">${navigation.map(([id, label]) => target(id, label)).join('')}</nav>
      <section id="task-purpose-${task.id}" class="clarity-reading task-section-anchor"><h3>The problem you are solving</h3><p>${esc(guide.problem)}</p>
      <div class="clarity-example"><h4>Example to reason through</h4><p>${esc(guide.example)}</p></div></section>
      <section id="task-delivery-${task.id}" class="clarity-reading task-section-anchor"><span class="kicker">${labels.optional ? 'OPTIONAL DELIVERY' : 'REQUIRED DELIVERY'}</span>
      <h3>What is enough to complete ${esc(task.id)}?</h3><p>${esc(guide.enough)}</p>${list(task.deliverables)}
      <p>${esc(task.handoff)}</p><div class="chips">${target('inputs', 'Inputs and prerequisites')}${target('test', 'Acceptance checks')}${target('output', 'Output files and handoff')}</div></section>
      <section id="task-investigate-${task.id}" class="clarity-reading task-section-anchor"><h3>What should you think about and research?</h3><p>${esc(task.research)}</p>
      <p><b>Start with this investigation.</b> ${esc(guide.start)}</p><p><b>Decision to make.</b> ${esc(guide.decision)}</p>${target('research', 'Open the research reference')}</section>
      ${readingOptionalImprovement(task, guide.improvement)}
      <details id="task-technical-${task.id}" class="clarity-technical task-section-anchor"><summary><span><b>Open the technical reference</b>
      <small>Inputs, suggested build route, acceptance, output files and handoff</small></span><span class="clarity-disclosure" aria-hidden="true">+</span></summary>
      <div class="clarity-technical-body">${sections.map(([id, title, subtitle, content, expanded]) =>
        `<div id="task-${id}-${task.id}" class="task-section-anchor">${executionSection(title, subtitle, content, expanded)}</div>`).join('')}</div></details>
    </div></details>`;
}
