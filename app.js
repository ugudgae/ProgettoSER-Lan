const roomInfo = {
  ufficio1: { title: 'Ufficio 1 · SW1', detail: '6 PC su Cat. 6 a 1 Gbit/s. Switch 8 porte: 6 host + 1 uplink in fibra; 1 porta resta libera. Nodo iniziale della traccia PC-A.' },
  ufficio2: { title: 'Ufficio 2 · SW2', detail: '8 PC su Cat. 6 a 1 Gbit/s. Switch 16 porte: 8 host + 1 uplink; 7 porte libere per crescita e periferiche.' },
  open: { title: 'Open Space · SW3', detail: '15 PC su Cat. 6 a 1 Gbit/s. Switch 24 porte: 15 host + 1 uplink; 8 porte libere, adatto a un ambiente in espansione.' },
  lab: { title: 'Laboratorio · SW4', detail: '20 PC su Cat. 6 a 1 Gbit/s. Switch 24 porte: 20 host + 1 uplink; 3 porte libere. È il ramo a maggiore densità.' },
  segreteria: { title: 'Segreteria · SW5', detail: '5 PC su Cat. 6 a 1 Gbit/s. Switch 8 porte: 5 host + 1 uplink; 2 porte libere. La Sala Riunioni è predisposta ma non inclusa nei 54 PC.' },
  server: { title: 'Server Room · Server-1*', detail: 'Collegamento illustrativo al core in Cat. 6A a 10 Gbit/s. Server-1 è un endpoint d’esempio: il brief non specifica quanti server né le porte necessarie. Il core è dimensionato con margine.' }
};
const roomTitle = document.querySelector('#node-title');
const roomDetail = document.querySelector('#node-detail');
function selectRoom(node) {
  document.querySelectorAll('.room-node, .server-node').forEach(el => el.classList.remove('selected'));
  node.classList.add('selected');
  const info = roomInfo[node.dataset.room];
  if (info) { roomTitle.textContent = info.title; roomDetail.textContent = info.detail; }
}
document.querySelectorAll('.room-node, .server-node').forEach(node => {
  node.addEventListener('click', () => selectRoom(node));
  node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectRoom(node); } });
});

const fieldText = {
  dest: ['DESTINATION MAC', 'Indica l’interfaccia destinataria sul segmento Ethernet. Se il MAC non è ancora noto, ARP può avviare una richiesta broadcast per scoprirlo.'],
  source: ['SOURCE MAC', 'È l’indirizzo della scheda Ethernet del mittente, lungo 48 bit. Lo switch lo apprende dalla porta di ingresso, indipendentemente dall’esito della ricerca del MAC destinazione.'],
  type: ['TYPE / PAYLOAD', 'L’EtherType 0x0800 identifica IPv4. Il payload trasporta il pacchetto di livello superiore; il valore didattico non rappresenta i dati reali.'],
  fcs: ['FRAME CHECK SEQUENCE', 'Il campo FCS contiene un CRC-32 calcolato sul frame. Il destinatario lo ricalcola per rilevare corruzioni: un frame con FCS errato viene scartato.']
};
document.querySelectorAll('.frame-field').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.frame-field').forEach(el => { el.classList.toggle('active', el === button); el.setAttribute('aria-pressed', String(el === button)); });
  const [key, text] = fieldText[button.dataset.field];
  document.querySelector('#frame-explain-key').textContent = key;
  document.querySelector('#frame-explain-text').textContent = text;
}));

if (document.querySelector('#sim-next')) {
const traceSteps = [
  { sw: 'SW1', ingress: 'Fa0/3', source: 'AA:AA:…', dest: 'CC:CC:…', learned: ['AA:AA:…', 'Fa0/3'], action: 'Learning AA + flooding', kind: 'flood', node: 'sw1', title: 'SW1 apprende PC-A; destinazione ignota.', detail: 'Il frame entra da Fa0/3. SW1 registra AA:AA… → Fa0/3. Cerca CC:CC…: tabella vuota, quindi fa flooding sulle porte della VLAN tranne Fa0/3, compreso l’uplink verso il core.', tag: 'LEARNING + FLOODING' },
  { sw: 'SW-CORE', ingress: 'Gi1/0/1', source: 'AA:AA:…', dest: 'CC:CC:…', learned: ['AA:AA:…', 'Gi1/0/1'], action: 'Learning AA + flooding', kind: 'flood', node: 'core', title: 'Il core impara PC-A e propaga il frame.', detail: 'Il frame raggiunge Gi1/0/1 dal ramo SW1. Anche il core impara AA:AA… su questa porta. CC:CC… non è noto: il frame viene inoltrato sugli altri segmenti della VLAN, incluso il link server.', tag: 'LEARNING + FLOODING' },
  { sw: 'SW-CORE', ingress: 'Gi1/0/6', source: 'CC:CC:…', dest: 'AA:AA:…', learned: ['CC:CC:…', 'Gi1/0/6'], action: 'Learning CC + forwarding', kind: 'forward', node: 'core', title: 'Il server risponde; il core conosce già AA.', detail: 'Server-1 risponde con sorgente CC:CC…. Il core la impara su Gi1/0/6; trova AA:AA… già associato a Gi1/0/1, quindi inoltra il frame solo verso SW1.', tag: 'LEARNING + FORWARDING' },
  { sw: 'SW1', ingress: 'Gi0/1', source: 'CC:CC:…', dest: 'AA:AA:…', learned: ['CC:CC:…', 'Gi0/1'], action: 'Learning CC + forwarding', kind: 'forward', node: 'sw1', title: 'SW1 impara il server e risponde a PC-A.', detail: 'La risposta entra dall’uplink Gi0/1. SW1 impara CC:CC… su Gi0/1 e trova AA:AA… su Fa0/3: inoltra in modo selettivo verso PC-A.', tag: 'LEARNING + FORWARDING' }
];
let stepIndex = 0;
const entries = { sw1: [], core: [] };
function renderMacTable(which) {
  const card = document.querySelector(`#mac-${which}`);
  const rows = card.querySelector('.mac-table-rows');
  const placeholder = card.querySelector('.mac-table-placeholder');
  rows.innerHTML = entries[which].map((item, index) => `<div class="mac-row"><span class="${item.new ? 'mac-new' : ''}">${item.mac}</span><span>DINAMICO</span><span class="${item.new ? 'mac-new' : 'mac-forward'}">${item.port}${item.new ? ' · NEW' : ''}</span></div>`).join('');
  rows.hidden = entries[which].length === 0;
  placeholder.hidden = entries[which].length !== 0;
}
function markPath(node, action) {
  document.querySelectorAll('.sim-endpoint').forEach(el => el.classList.toggle('active-path', el.dataset.pathNode === node));
  document.querySelectorAll('.path-segment').forEach(el => el.classList.remove('flood-active', 'forward-active'));
  const links = [[0,1], [1,2], [2,1], [1,0]][stepIndex] || [];
  const all = document.querySelectorAll('.path-segment');
  links.forEach(index => all[index]?.classList.add(action === 'flood' ? 'flood-active' : 'forward-active'));
}
function addTraceRow(item, number) {
  const body = document.querySelector('#trace-body');
  if (number === 1) body.innerHTML = '';
  const row = document.createElement('tr');
  const badge = item.kind === 'flood' ? 'flood' : '';
  row.innerHTML = `<td>0${number}</td><td><strong>${item.sw}</strong></td><td>${item.ingress}</td><td>${item.source} → ${item.dest}</td><td><span class="decision-badge ${badge}">${item.action}</span></td>`;
  body.appendChild(row);
}
function advance() {
  if (stepIndex >= traceSteps.length) return;
  const item = traceSteps[stepIndex];
  const table = item.sw === 'SW1' ? 'sw1' : 'core';
  Object.values(entries).forEach(list => list.forEach(entry => { entry.new = false; }));
  let existing = entries[table].find(entry => entry.mac === item.learned[0]);
  if (existing) { existing.port = item.learned[1]; existing.new = true; }
  else entries[table].push({ mac: item.learned[0], port: item.learned[1], new: true });
  renderMacTable('sw1'); renderMacTable('core');
  addTraceRow(item, stepIndex + 1);
  markPath(item.node, item.kind);
  document.querySelector('#step-count').innerHTML = `0${stepIndex + 1}<span>/04</span>`;
  document.querySelector('#step-tag').textContent = item.tag;
  document.querySelector('#step-title').textContent = item.title;
  document.querySelector('#step-detail').textContent = item.detail;
  document.querySelector('#trace-state').textContent = `${stepIndex + 1} / 4 EVENTI`;
  const next = document.querySelector('#sim-next');
  stepIndex += 1;
  if (stepIndex === traceSteps.length) { next.innerHTML = 'Completato <span aria-hidden="true">✓</span>'; next.disabled = true; next.setAttribute('aria-label', 'Simulazione completata'); }
}
function resetSim() {
  stepIndex = 0; entries.sw1.length = 0; entries.core.length = 0;
  renderMacTable('sw1'); renderMacTable('core');
  document.querySelector('#step-count').innerHTML = '00<span>/04</span>';
  document.querySelector('#step-tag').textContent = 'PRONTO';
  document.querySelector('#step-title').textContent = 'Frame in attesa';
  document.querySelector('#step-detail').textContent = 'La tabella MAC è vuota. Premi “Avanza” per inviare da PC-A un frame IPv4 verso Server-1.';
  document.querySelector('#trace-state').textContent = '0 / 4 EVENTI';
  document.querySelector('#trace-body').innerHTML = '<tr class="empty-trace"><td colspan="5">Nessun evento ancora. Avvia la simulazione per popolare il registro.</td></tr>';
  document.querySelector('#sim-next').innerHTML = 'Avanza <span aria-hidden="true">→</span>';
  document.querySelector('#sim-next').disabled = false;
  document.querySelectorAll('.sim-endpoint').forEach(el => el.classList.remove('active-path'));
  document.querySelectorAll('.path-segment').forEach(el => el.classList.remove('flood-active', 'forward-active'));
}
document.querySelector('#sim-next').addEventListener('click', advance);
document.querySelector('#sim-reset').addEventListener('click', resetSim);
}

const scenarios = {
  unknown: {
    tab: 'tab-unknown', case: 'CASO A · UNKNOWN UNICAST', title: 'Se il MAC non c’è, lo switch non indovina.',
    description: 'PC-A invia un frame verso un MAC destinazione che SW1 non ha ancora imparato. Se la destinazione è unicast sconosciuto, lo switch effettua flooding su tutte le porte della stessa VLAN, tranne quella da cui il frame è arrivato.',
    rule: 'Source MAC → learning. Destination MAC non trovato → flood, esclusa la porta d’ingresso.',
    caption: 'UNA DESTINAZIONE · PORTE NON INGRESSO', source: 'PC-A', target: 'MAC ?', action: 'Mostra la decisione', learn: 'flood'
  },
  broadcast: {
    tab: 'tab-broadcast', case: 'CASO B · BROADCAST', title: 'Il broadcast raggiunge tutta la VLAN.',
    description: 'Un frame con destinazione FF:FF:FF:FF:FF:FF è destinato a tutti gli host del dominio di broadcast. Lo switch lo invia su tutte le porte della stessa VLAN tranne quella d’ingresso. Nello schema la VLAN non è segmentata: i PC e i server ne fanno parte.',
    rule: 'Destination FF:FF:FF:FF:FF:FF → flood su tutte le porte VLAN, esclusa l’ingresso; router escluso.',
    caption: 'TUTTA LA VLAN · INGRESSO ESCLUSO', source: 'PC-A', target: 'TUTTI', action: 'Diffondi il broadcast', learn: 'broadcast'
  },
  move: {
    tab: 'tab-move', case: 'CASO C · MAC MOVE', title: 'Lo stesso MAC si presenta su una porta diversa.',
    description: 'PC-B passa da Fa0/3 a Fa0/6 dello stesso switch. Quando SW1 riceve un frame con Source MAC PC-B da Fa0/6, aggiorna la voce MAC: una sorgente conosciuta su una nuova porta viene associata alla porta d’ingresso più recente. L’aggiornamento avviene al traffico successivo.',
    rule: 'PC-B → già in tabella su Fa0/3. Il frame arriva da Fa0/6 → aggiornamento della voce: PC-B → Fa0/6.',
    caption: 'SORGENTE RILEVATA · PORTA AGGIORNATA', source: 'PC-B', target: 'Fa0/3', action: 'Aggiorna la MAC table', learn: 'move'
  }
};
function activateScenario(key) {
  const scenario = scenarios[key];
  document.querySelectorAll('.scenario-tab').forEach(tab => { const active = tab.dataset.scenario === key; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
  const panel = document.querySelector('#scenario-panel');
  panel.setAttribute('aria-labelledby', scenario.tab);
  document.querySelector('#scenario-case').textContent = scenario.case;
  document.querySelector('#scenario-title').textContent = scenario.title;
  document.querySelector('#scenario-description').textContent = scenario.description;
  document.querySelector('#scenario-rule-text').textContent = scenario.rule;
  document.querySelector('#scenario-visual-caption').textContent = scenario.caption;
  document.querySelector('#scenario-source').textContent = scenario.source;
  document.querySelector('#scenario-target').textContent = scenario.target;
  document.querySelector('#scenario-action').innerHTML = `${scenario.action} <span aria-hidden="true">↗</span>`;
  document.querySelectorAll('.flood-wave').forEach(el => el.classList.remove('show'));
  document.querySelectorAll('.mini-link').forEach(el => el.classList.remove('highlight'));
  document.querySelector('#scenario-action').dataset.mode = scenario.learn;
}
document.querySelectorAll('.scenario-tab').forEach(tab => tab.addEventListener('click', () => activateScenario(tab.dataset.scenario)));
document.querySelectorAll('.scenario-tab').forEach((tab, index, tabs) => tab.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault(); const shift = e.key === 'ArrowRight' ? 1 : -1; tabs[(index + shift + tabs.length) % tabs.length].focus(); tabs[(index + shift + tabs.length) % tabs.length].click();
}));
const scenarioAction = document.querySelector('#scenario-action');
if (scenarioAction) scenarioAction.addEventListener('click', e => {
  const mode = e.currentTarget.dataset.mode;
  const waves = [...document.querySelectorAll('.flood-wave')];
  const links = [...document.querySelectorAll('.mini-link')];
  if (mode === 'move') {
    const target = document.querySelector('#scenario-target');
    target.textContent = target.textContent === 'Fa0/6' ? 'Fa0/3' : 'Fa0/6';
    links.forEach(link => link.classList.toggle('highlight', target.textContent === 'Fa0/6'));
  } else {
    const show = !waves[0].classList.contains('show');
    waves.forEach(wave => wave.classList.toggle('show', show));
    links.forEach(link => link.classList.toggle('highlight', show));
  }
});
