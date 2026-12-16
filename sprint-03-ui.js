'use strict';

const sprintThree = {
  id: 'sprint-03', label: 'Sprint 03', title: 'Sprint 03 — Intelligent Remediation & Automation',
  phase: 'Multi-asset patch campaigns',
  goal: 'Choose a maintenance budget, preview an approved Ubuntu campaign and watch independent checks decide whether the next VM can proceed.',
  deadline: 'Wednesday 23 December 2026, 20:00 Cairo time'
};

const campaignProfiles = {
  Mahrous: {
    heading: 'Turn ranked findings into an approval decision.',
    role: 'Connect the Selected Topic decision engine to ERA and own the rules that stop or release each campaign stage.',
    team: 'Agree eligible actions with Amr, health checks with Shams and the decision payload with Omar.',
    waiting: 'Open the D12 grouped queue and a frozen course score export. Reconcile finding IDs before building a plan.',
    handoff: 'Ranked actions, a versioned plan and the final browser acceptance result.',
    acceptance: 'Show a changed plan losing approval and a failed canary leaving the remaining VMs untouched.'
  },
  Shams: {
    heading: 'Keep each host and verification result traceable.',
    role: 'Own multi-VM inventory refresh, identity checks and independent validation after each update.',
    team: 'Share host IDs with Omar, compare expected versions with Amr and agree the stop rule with Mahrous.',
    waiting: 'Compare two inventory snapshots from one enrolled VM. Identify which field survives an address change.',
    handoff: 'A repeatable three-host refresh and verification outcomes tied to the right run.',
    acceptance: 'An offline VM keeps its last observation date. A failed health check blocks progression.'
  },
  Amr: {
    heading: 'Run the first approved update and recover interrupted work.',
    role: 'Extend the one-host Ubuntu pilot to controlled campaign batches with per-host outcomes.',
    team: 'Use Mahrous’s approval record, report progress to Omar and give Shams the installation receipt.',
    waiting: 'Confirm the Sprint 02 runner and restore path on a disposable Ubuntu VM. Check the proposed version against the approved source.',
    handoff: 'A repeatable staged runner, interruption handling and a demonstrated recovery path.',
    acceptance: 'Show that a retry preserves a completed update and that an interrupted host requires reconciliation.'
  },
  Omar: {
    heading: 'Make the campaign operable from the browser.',
    role: 'Own scheduling, durable progress, approval controls and the campaign assistant interface.',
    team: 'Connect Shams’s observations, Mahrous’s preview, Amr’s receipts and Hams’s cited responses.',
    waiting: 'Open the P10 findings screen and the job ledger. Bind the first campaign to saved asset and finding IDs.',
    handoff: 'A pinned browser build with schedule, preview, approval, live status and the assistant.',
    acceptance: 'Refresh during a campaign and reopen the same job after restart with the correct per-host states.'
  },
  Hams: {
    heading: 'Explain the campaign before and after rollout.',
    role: 'Use the local assistant to explain included fixes, deferred findings and the evidence behind a pause.',
    team: 'Agree the read-only response with Omar and validate the reasons against Mahrous’s decisions and Shams’s checks.',
    waiting: 'Use one real plan and one incomplete result. Map each statement to a finding, plan revision or verification event.',
    handoff: 'A campaign preview explanation and a status summary that refreshes when evidence changes.',
    acceptance: 'Ask why an action was deferred and why rollout stopped. Open the supporting records in ERA.'
  }
};

const campaignTasks = [
  {
    id:'D12', owner:'Mahrous', support:['Omar','Shams'], hours:[6,8], depends:[],
    title:'Integrate hybrid ranking and a patch budget',
    goal:'Choose the highest-priority eligible package actions within a maintenance budget.',
    problem:'Counting CVEs can spend multiple slots on findings covered by a single package update.',
    example:'Two findings share a fix. Changing the budget from one to two actions reveals the next eligible fix.',
    input:'Sprint 02 grouped actions, reviewed applicability and frozen Selected Topic scores with model version.',
    build:['Join scored findings by stable ID. Retain the original model score, asset context and policy reason.','Group compatible fixes per host. Return selected and deferred actions with distinct finding counts and a labelled policy fallback for missing scores.'],
    test:'Change the budget on the same input. Check stable ties, deduplicated coverage and exclusion of Unknown findings from executable actions.',
    output:'Callable budget preview with traceable rank reasons',
    handoff:'Omar renders the preview in P12. Hams uses the decision reasons in A11.',
    question:'Which findings share one executable action?', decision:'Use the same host, release, package and compatible target version as the grouping boundary.',
    extra:'Compare two budgets side by side to expose changes in coverage.'
  },
  {
    id:'C10', owner:'Mahrous', support:['Amr','Omar'], hours:[5,7], depends:['D12'],
    title:'Bind approval to a staged plan',
    goal:'Approve a named canary and the exact remaining targets for a defined time window.',
    problem:'An approval can become stale when inventory or the proposed fix changes.',
    example:'A reviewer approves revision 1. A new package version creates revision 2 and requires renewed approval.',
    input:'Budget preview, approved lab targets, reviewer permissions and recovery references.',
    build:['Persist the plan revision, target versions, canary, batch order, expiry and reviewer.','Recheck authorization and target state before dispatch. Require a verified canary before opening the next batch.'],
    test:'Reject expired, unauthorized and changed plans. A missing or failed check keeps remaining targets on hold.',
    output:'Versioned approval and campaign progression rules',
    handoff:'Send Omar and Amr the same approval decision and reason codes.',
    question:'Which changes invalidate an approval?', decision:'Bind approval to the precise target set, evidence, versions and time window.',
    extra:'Highlight changed fields when asking for reapproval.'
  },
  {
    id:'C16', owner:'Mahrous', support:['Omar','Shams','Amr','Hams'], hours:[3,4], depends:['C12','C13','A10'],
    title:'Run the campaign acceptance demo',
    goal:'Prove a successful rollout and a halted rollout in the same ERA build.',
    problem:'A successful button click gives little assurance about later hosts or stored history.',
    example:'The canary fails verification. The other two VMs stay pending and their inventory confirms no update.',
    input:'Pinned ERA build, three approved disposable Ubuntu VMs, baseline snapshots and a tested restore path.',
    build:['Have a second operator run preview, approval and verification. Trace the selected actions to each result.','Reset the lab and exercise a controlled failed health check. Restart ERA and inspect the retained timeline.'],
    test:'Show a verified successful batch and a separate halted run with two untouched hosts. Record any blocked step explicitly.',
    output:'Two reproducible browser runs with linked outcomes',
    handoff:'Share the tested build revision and observed results with all five owners.',
    question:'How can a reviewer confirm a halt?', decision:'Compare dispatch history and before/after observations for the untouched hosts.',
    extra:'Export both timelines for side-by-side review.'
  },
  {
    id:'C18', owner:'Shams', support:['Omar','Mahrous'], hours:[5,7], depends:[],
    title:'Track inventory changes across three VMs',
    goal:'Keep each enrolled VM tied to its own current and previous inventory.',
    problem:'A changed address or a retry can create duplicate assets or attach evidence to the wrong machine.',
    example:'One VM receives a new address while a second VM is offline.',
    input:'C03 identity records, C24 inventory results and three approved host profiles.',
    build:['Persist immutable snapshots keyed by enrolled asset ID and run ID.','Expose added, removed and changed versions with capture times. Flag identity conflicts for review.'],
    test:'Replay a snapshot twice and change one host address. Confirm stable identity and an unchanged history for the other hosts.',
    output:'Per-host inventory history and package deltas',
    handoff:'Give Omar the asset history response and Amr the baseline revisions.',
    question:'Which identifier remains stable across refreshes?', decision:'Use the enrolled asset identity and retain addresses as observations.',
    extra:'Filter the changes to packages in the active campaign.'
  },
  {
    id:'C21', owner:'Shams', support:['Omar'], hours:[4,6], depends:['C18','P07'],
    title:'Automate scheduled inventory refresh',
    goal:'Run a scoped inventory refresh on a schedule with visible results per VM.',
    problem:'One offline host can obscure fresh evidence from the rest of the fleet.',
    example:'Two hosts complete the run and one times out. The UI shows partial coverage.',
    input:'C24 collection job, approved target list and P07 schedule record.',
    build:['Submit a bounded refresh for the enrolled hosts using the platform scheduler.','Persist per-host status, the last successful capture and the next due time. Retry only incomplete work.'],
    test:'Run a scheduled cycle with one unavailable host. Confirm successful hosts keep their results and the offline host shows stale evidence.',
    output:'Scheduled multi-host inventory job with partial results',
    handoff:'Omar displays last run, next run and host status in ERA.',
    question:'When does an old observation become stale?', decision:'Compare capture time with the agreed refresh interval and retain the actual last success.',
    extra:'Surface a reminder when a host misses two scheduled checks.'
  },
  {
    id:'C13', owner:'Shams', support:['Amr','Mahrous'], hours:[5,7], depends:['C11','C18'],
    title:'Verify the canary independently',
    goal:'Decide whether rollout can continue using fresh inventory, health and reassessment.',
    problem:'An installer can complete while the affected service is unhealthy.',
    example:'The target version is installed but the agreed health check fails. ERA pauses the campaign.',
    input:'Execution receipt, expected version, pre-update snapshot and approved health check.',
    build:['Collect a new observation after installation and repeat the relevant applicability assessment.','Return Verified, Failed or Pending with the supporting checks and timestamps. Repeat verification after a restore.'],
    test:'Exercise healthy, unhealthy and stale-evidence cases. Only a fresh successful check of the intended host can release the next batch.',
    output:'Independent verification result for each updated host',
    handoff:'Send the verification event to C10 policy evaluation and P12 progress tracking.',
    question:'What proves that a result belongs to this update?', decision:'Match host, plan revision and execution ID and require a capture after the update.',
    extra:'Show the before and after health result on one screen.'
  },
  {
    id:'C11', owner:'Amr', support:['Mahrous','Omar','Shams'], hours:[7,9], depends:['C10','P12'],
    title:'Execute an approved canary and follow-up batch',
    goal:'Apply the approved Ubuntu update to the first VM and wait for independent verification.',
    problem:'Dispatching a whole batch together can repeat an avoidable failure across every target.',
    example:'The canary completes and two remaining VMs wait for the verification event.',
    input:'Sprint 02 runner, approved P08 runner boundary, P12 campaign, snapshot and exact target versions.',
    build:['Validate each host against the approved plan and issue a unique job receipt per action.','Apply the approved update on the disposable canary. Continue with eligible remaining hosts only after a positive verification decision.'],
    test:'Show one approved rollout and a blocked attempt with a stale plan. Resubmission of the same action produces no duplicate update.',
    output:'Staged runner with verifiable per-host receipts',
    handoff:'Give Shams the receipt and Omar the execution state for each host.',
    question:'When is the next batch eligible?', decision:'Require current approval and the successful canary verification event at dispatch.',
    extra:'Show elapsed execution time for each host.'
  },
  {
    id:'C12', owner:'Amr', support:['Omar','Shams'], hours:[6,8], depends:['C11'],
    title:'Recover a paused or interrupted update',
    goal:'Reconcile uncertain outcomes and resume only outstanding work after review.',
    problem:'A disconnected VM may already have applied the update when the response was lost.',
    example:'ERA restarts while the first host is reconnecting. Its job stays pending until fresh evidence arrives.',
    input:'C11 receipt, durable job history, recovery snapshot and observed inventory.',
    build:['Persist interruption and reboot states. Reconcile actual host state before retrying a job.','Rehearse restoration on the disposable VM and ask Shams to verify the restored state. Recheck approval before resuming.'],
    test:'After interruption and restart, prove that completed work is preserved and an unresolved host cannot trigger rollout.',
    output:'Working recovery flow and a demonstrated lab restore',
    handoff:'Omar exposes the recovery timeline. Shams confirms the resulting versions and health.',
    question:'What can safely resume after a disconnect?', decision:'Use fresh state and existing receipts to separate completed, pending and unknown actions.',
    extra:'Display why each recovery option is available.'
  },
  {
    id:'P07', owner:'Omar', support:['Shams','Amr'], hours:[4,6], depends:[],
    title:'Persist schedules and job progress',
    goal:'Keep campaign and inventory jobs consistent across a restart.',
    problem:'A repeated scheduler tick or interrupted response can dispatch duplicate work.',
    example:'The service restarts just after storing an update receipt.',
    input:'Existing platform database, job ledger and approved execution window.',
    build:['Persist each schedule, next run and unique dispatch key. Separate read-only refreshes from approved campaign windows.','Recover pending jobs on startup and expose last run, next run and per-host results.'],
    test:'Repeat a scheduling tick and restart the service. Confirm a single dispatch and stable job IDs.',
    output:'Durable schedule and job status API',
    handoff:'Share the schedule interface with Shams and the receipt lookup with Amr.',
    question:'Which identifier detects duplicate dispatch?', decision:'Bind job identity to the scheduled occurrence, operation and target.',
    extra:'Show the next due time in the operator’s local timezone.'
  },
  {
    id:'P12', owner:'Omar', support:['Mahrous','Amr','Shams'], hours:[7,9], depends:['P07','C10'],
    title:'Build the campaign dashboard',
    goal:'Let the reviewer preview, approve and follow a staged campaign from the ERA browser.',
    problem:'A single overall success status hides pending, failed or skipped targets.',
    example:'A reviewer changes the action budget, selects the canary and inspects the approval revision.',
    input:'P10 findings, D12 budget response, C10 policy and P07 status API.',
    build:['Show covered and deferred findings, included hosts, schedule, target versions and the approved canary.','Wire the authorized approval action and render live per-host states, stop reasons and recovery history.'],
    test:'Refresh mid-run. Confirm an unauthorized reviewer cannot approve, and a failed canary leaves the other two VMs on hold.',
    output:'Interactive campaign preview, approval and timeline',
    handoff:'Expose the campaign ID and revision to Hams and the approved job to Amr.',
    question:'Which states should a reviewer distinguish?', decision:'Show pending, applied, verified, paused and uncertain outcomes separately for each host.',
    extra:'Filter the timeline to paused and failed hosts.'
  },
  {
    id:'A10', owner:'Omar', support:['Hams','Mahrous'], hours:[3,5], depends:['P12','A11','A09'],
    title:'Connect the campaign assistant to ERA',
    goal:'Open cited campaign explanations and status answers beside the selected plan.',
    problem:'A cached explanation can be accurate for a previous plan but misleading for the current one.',
    example:'The budget changes while the previous response is still loading.',
    input:'P12 active revision and Hams’s read-only preview and outcome responses.',
    build:['Wire preview and outcome controls to the selected campaign and exact revision.','Discard stale responses and expose source links, missing evidence and unavailable model states.'],
    test:'Switch campaigns mid-response. The screen shows only the selected campaign and keeps approval and execution under reviewer control.',
    output:'Two live assistant interactions inside the campaign view',
    handoff:'Send Mahrous the tested browser route and one cited example of each response.',
    question:'When should a response be refreshed?', decision:'Invalidate on plan revision or verification event changes.',
    extra:'Link each cited event to its timeline row.'
  },
  {
    id:'A11', owner:'Hams', support:['Mahrous','Omar'], hours:[6,8], depends:['D12'],
    title:'Explain the proposed campaign and deferrals',
    goal:'Explain why selected fixes fit the budget and why others wait.',
    problem:'Reviewers need to distinguish budget limits from missing evidence and policy blocks.',
    example:'A reviewer asks why a high-severity item was deferred while a grouped fix was selected.',
    input:'D12 ranked actions, reason codes, evidence references and the existing local assistant.',
    build:['Generate a concise preview from selected and deferred actions, linking claims to the plan and source findings.','Validate cited actions and counts against the actual decision payload. Request missing evidence when needed.'],
    test:'Change the budget and regenerate. Verify that the cited action set follows the new decision and unsupported claims are withheld.',
    output:'Callable AI campaign preview with grounded deferral reasons',
    handoff:'Give Omar the preview response and Mahrous the two budget examples.',
    question:'Which statements can the assistant support?', decision:'Use recorded policy reasons and source references for each selection or deferral.',
    extra:'Compare the reasons for two different budgets.'
  },
  {
    id:'A09', owner:'Hams', support:['Shams','Amr','Omar'], hours:[7,9], depends:[],
    title:'Generate a live campaign outcome summary',
    goal:'Answer what changed, what failed and which host still needs review.',
    problem:'A successful installation receipt can lead to a premature claim of verification.',
    example:'The updated package is present, but the canary health check failed and two hosts are waiting.',
    input:'Local RAG runtime, one saved execution receipt and an independent verification event.',
    build:['Retrieve the selected run’s events and produce a per-host status summary with clickable evidence IDs.','Validate counts against the ledger and refresh on a new result. Ask for the missing check when verification is incomplete.'],
    test:'Run against a completed and a paused campaign. Verify the stated counts, the pause reason and the citations for each status.',
    output:'Read-only status Q&A and cited campaign outcome summary',
    handoff:'Share the response shape with Omar early and validate the live run with Shams.',
    question:'Which evidence can establish successful remediation?', decision:'Use the independent verification event as the source of confirmed closure.',
    extra:'Highlight changes since the reviewer last opened the campaign.'
  }
];

const campaignById = Object.fromEntries(campaignTasks.map(task => [task.id, task]));

function campaignHours(rows) {
  const low = rows.reduce((sum, task) => sum + task.hours[0], 0);
  const high = rows.reduce((sum, task) => sum + task.hours[1], 0);
  return low + '–' + high + ' h';
}

function campaignLinks(rows) {
  return '<div class="chips">' + rows.map(t => `<a class="chip" href="#sprint-03/${t.id}">${t.id} · ${campaignHours([t])}</a>`).join('') + '</div>';
}

function campaignOwner(owner) {
  const rows = campaignTasks.filter(t => t.owner === owner);
  const profile = campaignProfiles[owner];
  return sprintOwnerGuide({
    sprint: sprintThree, owner, profile,
    start: rows.slice(0, 2).map(t => ({ ...t, href: '#sprint-03/' + t.id })),
    questions: rows.map(t => ({
      id: t.id, kind: 'Implementation decision', title: t.question, context: t.example,
      closeWith: t.decision, timing: 'Before ' + t.id + ' integration',
      href: '#sprint-03/' + t.id, linkLabel: 'Open ' + t.id
    })),
    ownedHref: sprintWorkRoute(owner, 'owned', sprintThree.id),
    supportHref: sprintWorkRoute(owner, 'support', sprintThree.id),
    backlogHref: '#work/owned-' + owner
  }) + `<aside class="note"><b>Estimated time · ${campaignHours(rows)} across ${rows.length} owned tasks</b>
      <p>Includes implementation, integration and testing. Waiting for access or another team member is outside the estimate.</p>${campaignLinks(rows)}</aside>`;
}

function campaignCard(t, open = false) {
  const task = { ...t, deliverables: [t.output], research: t.question };
  const guide = {
    ...t, enough: t.test, start: t.input,
    improvement: [t.extra, t.problem, 'Repeat the reference case with a teammate and check whether the added view makes the decision easier to verify.']
  };
  const sections = [
    ['inputs', 'Inputs and dependencies', 'Start from the existing implementation', '<p>' + esc(t.input) + '</p>' + campaignLinks(t.depends.map(id => campaignById[id])), true],
    ['build', 'Build', 'Implementation steps', list(t.build, true)],
    ['test', 'Test and acceptance', 'Run this case in the integrated build', '<p>' + esc(t.test) + '</p>'],
    ['output', 'Output and handoff', 'Who uses the result', `<p>${esc(t.output)}</p><p>${esc(t.handoff)}</p><p>Support · ${esc(t.support.join(', '))}</p><a href="#sprint-03/${t.owner}">Open ${t.owner}’s plan</a>`]
  ];
  return sprintTaskGuide(task, guide, {
    sprint: sprintThree.label, scope: 'Sprint 03', kind: 'Implementation',
    stream: names[tasks[t.id].stream], estimate: campaignHours([t])
  }, sections, open);
}

function campaignPlan(sub = '') {
  const selected = campaignById[sub];
  const owner = selected?.owner || (Object.hasOwn(campaignProfiles, sub) ? sub : '');
  const people = Object.keys(campaignProfiles);
  const tabs = ['', ...people].map(name => `<a href="#sprint-03${name ? '/' + name : ''}" class="${owner === name ? 'selected' : ''}">${name || 'Sprint overview'}</a>`).join('');
  const head = heading('ERA / SPRINT 03', owner ? owner + ' · Sprint 03' : sprintThree.title, sprintThree.goal) +
    `<p class="tagline">16–23 December 2026 · Target review ${sprintThree.deadline}</p><nav class="toc week-tabs" aria-label="Sprint 03 owners">${tabs}</nav>`;
  if (owner) return head + campaignOwner(owner) + '<div class="section-head"><h2>Owned work</h2></div>' +
    campaignTasks.filter(t => t.owner === owner).map(t => campaignCard(t, t === selected)).join('');
  return head + `<article class="card week-goal"><h2>What the operator will see</h2>
    <p>Preview the budget on three disposable Ubuntu VMs. Approve a plan and update the first VM, the canary. Continue only after its version, health and reassessment pass. Open the assistant to explain a deferral or a pause.</p>
    <p><b>Starting point.</b> Reproduce the Sprint 02 single-VM pilot and restore first. Confirm runner authorization, database persistence and the local AI runtime. Flag any missing prerequisite before scheduling live work.</p>
    <a class="button teal" href="#work/sprint-03">Open Sprint 03 in Execution</a> <a class="button soft" href="#sprint-02">Sprint 02</a></article>
    <div class="section-head"><h2>Tasks and estimated time</h2></div>
    <p>Each estimate covers the owner’s focused hours for implementation, integration and tests. Tasks can run in parallel with agreed sample responses. Allow extra time for missing Sprint 02 prerequisites.</p>
    <div class="week-owner-grid">${people.map(name => {
      const rows = campaignTasks.filter(t => t.owner === name);
      return `<article class="card week-owner"><h3><a href="#sprint-03/${name}">${name}</a></h3><p>${esc(campaignProfiles[name].heading)}</p>${campaignLinks(rows)}</article>`;
    }).join('')}</div>
    <div class="section-head"><h2>Integration checkpoints</h2></div>
    ${table(['Cairo time', 'What to show'], [
      ['17 Dec · 20:00', 'Replay the single-host pilot, confirm restore and agree job, ranking and verification responses.'],
      ['19 Dec · 20:00', 'Show three assets, a scheduled inventory run, the budget preview and a version-bound approval.'],
      ['21 Dec · 20:00', 'Run the canary and independent check. Show a cited assistant answer and the per-host timeline.'],
      ['23 Dec · 20:00', 'Demonstrate the successful batch and a separate paused run. Reopen the persisted results after restart.']
    ])}
    <article class="card"><h2>Acceptance</h2><p>A second operator repeats the browser flow. Show the approved asset IDs, actual installed versions, health results and decision history. In the failed-canary case, prove that both remaining hosts received no update. Label replay data, policy fallback and any blocked live step.</p></article>`;
}


