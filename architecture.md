# Architettura e direzione visiva — LAN Lab

## Architettura
Sito didattico multipagina statico, nel progetto Web flessibile. `index.html` presenta la panoramica e il percorso; pagine distinte ospitano topologia, cablaggio, frame, laboratorio, simulatore, scenari, confronto hub/switch, una sezione aggiuntiva di educazione civica sulla Net Neutrality (`educazione-civica.html`) e l'archivio cronologico dei prompt della conversazione (`prompts.html`), senza attribuzione ai mittenti. La sezione civica mette in relazione la consegna Ethernet nella LAN con il trattamento dei flussi da parte dell'ISP. Tutte le pagine condividono il menu superiore e `site.css`; `app.js` inizializza solo i componenti presenti sulla pagina. `manus-routes.json` elenca le route statiche. La pagina Laboratorio è un ingresso essenziale con un solo pulsante «Avvia laboratorio» verso `simulatore.html`. Un server statico Python serve i file sulla porta 3000; la build copia le pagine e gli asset in `dist`. Nessun dato utente viene salvato e non è necessario un backend o un database.

Lo schema è un'illustrazione Cisco-style originale, disegnata come SVG per questa pagina; non riutilizza né altera le icone ufficiali Cisco. La proposta di cablaggio usa cinque switch edge (8, 16, 24, 24 e 8 porte) e uno switch centrale gestito da 24 porte con SFP+. Uplink in fibra multimodale duplex a 10 Gbit/s, assumendo distanze interne al campus compatibili con gli ottici scelti; server 10GBASE-T in Cat. 6A fino a 100 m. Gli host sono Cat. 6 UTP a 1 Gbit/s entro 100 m di canale. Una SFP+ dedicata è riservata per ciascun uplink. Porte libere: 1, 7, 8, 3 e 2 nell'accesso; l'uso della Sala Riunioni richiede un requisito/addendum per il conteggio.

I livelli L2 e l'indirizzamento IP non sono configurati nel brief. Il simulatore dichiara il contesto pedagogico della VLAN 1; gli indirizzi MAC sono abbreviazioni illustrative. Non simula un file di topologia .pkt.

## Direzione visiva
Blueprint confermato: guida didattica di rete con schema interattivo Cisco-style e percorsi di apprendimento. Il linguaggio visivo tratta il progetto come un quaderno di progettazione di una sede moderna.

- **Movimento:** editorial design tecnico, con influenze da instrument panel e schede di cablaggio professionali.
- **Principi:** topologia leggibile; precisione prima della decorazione; interazione discreta; contrasto e accessibilità.
- **Colore:** blu profondo per affidabilità e backbone; teal per learning, link ottici e stati attivi; fondo minerale chiaro per ridurre abbagliamento; ambra per rame e casi da osservare.
- **Layout:** narrazione lunga a sezioni con cambi di ritmo; hero asimmetrico, schema ampio, tracciamento end-to-end e blocchi documentali.
- **Segni distintivi:** marchio a griglia di porte; linee di link codificate per mezzo; numeri di step e tag monospaziati.
- **Interazione:** click o tastiera; ogni stato spiega il perché della decisione, non solo l'animazione; reset esplicito; preferenza reduced-motion rispettata.
- **Animazione:** animazioni lente solo nel diagramma decorativo e nei flood wave; nessun lampeggio; transizioni brevi e non necessarie per interpretare.
- **Tipografia:** Manrope per titoli e lettura, DM Mono per porte, velocità e metadati; fallback di sistema.
- **Essenza del brand:** laboratorio di progettazione LAN per studenti, concreto, visivo e tecnico; personalità precisa, calma, esplorativa.
- **Voce:** headlines brevi e microcopy descrittivo. Esempi: “Il mezzo giusto. Per ogni tratta.”; “Se il MAC non c'è, lo switch non indovina.”
- **Marchio:** icona quadrata con tre bus orizzontali attraversati da due colonne di porte; LANLAB, una nota di progetto per reti cablate.
- **Colore caratteristico:** teal `#24B7A7`, usato per link attivi e scelte apprese.
