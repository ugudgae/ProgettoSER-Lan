# Requisiti di prodotto — LAN Lab

Il sito è una guida didattica in italiano per progettare la LAN Ethernet della nuova sede descritta nel documento fornito. Deve tradurre in esperienza navigabile i sette passaggi del brief, con priorità alla topologia e al viaggio di un frame. I contenuti sono distribuiti in pagine distinte, raggiungibili da un menu superiore persistente; non sono accorpati in un'unica pagina lunga.

## Contenuti richiesti
- Riassumere i requisiti e mostrare la ripartizione documentata dei 54 PC: 6 Ufficio 1, 8 Ufficio 2, 15 Open Space, 20 Laboratorio, 5 Segreteria.
- Disegnare una stella gerarchica con cinque switch di accesso, core centrale, collegamenti, server room, host, etichette dei mezzi e velocità. Lo schema dev’essere selezionabile e leggibile anche su schermi piccoli.
- Motivare il dimensionamento degli switch, delle porte e dei link; rispettare Cat. 6 UTP a 1 Gbit/s agli host, Cat. 6A UTP a 10 Gbit/s al server e fibra a 10 Gbit/s per il backbone, specificando le ipotesi di distanza.
- Illustrare i campi Ethernet richiesti: Destination MAC, Source MAC, Type/Payload, FCS.
- Consentire una simulazione reversibile a quattro step del tragitto PC-A → SW1 → core → Server-1 → core → SW1, con apprendimento dinamico, MAC table, lookup, flooding, forwarding selettivo e registro delle decisioni.
- Descrivere scenari per unicast sconosciuto, broadcast e spostamento di un dispositivo su una nuova porta.
- Confrontare hub e switch in termini di banda, collisioni, duplex, inoltro e scalabilità.
- Aggiungere una pagina autonoma di Educazione civica sulla neutralità della rete, basata sulle slide fornite e collegata a topologia, frame Ethernet e simulatore, senza modificare i contenuti delle sezioni LAN già realizzate.
- La pagina Panoramica introduce il progetto e offre collegamenti alle pagine tematiche. Topologia, Cablaggio, Frame Ethernet, Laboratorio, Simulatore, Scenari e Confronto hanno route separate.
- La pagina Laboratorio è volutamente essenziale: presenta un solo pulsante «Avvia laboratorio» che apre il Simulatore.

## Accuratezza e trasparenza
- Mantenere il dato del documento, 54 PC; la Sala Riunioni appare nella pianta ma non contribuisce al totale dichiarato e viene mostrata come predisposizione senza host conteggiati.
- Il numero di server non è specificato. Mostrare Server-1 come endpoint/esempio e dichiarare che capacità e porte reali dipendono dall'inventario.
- Gli indirizzi MAC abbreviati AA:AA… e CC:CC… sono segnaposto didattici, non MAC univoci reali.
- Nessun router o VLAN è definito nel brief. Il simulatore rende esplicito il contesto didattico di una VLAN e chiarisce che broadcast e flooding non attraversano il router.
- Distinguere cavo e transceiver per i link a 10G; qualificare limiti rame e fibra con la distanza e gli standard pertinenti.

## Esperienza
- Sito multipagina responsive con menu superiore persistente, indicazione della pagina attiva, link navigabili fra contenuti, tipografia e gerarchie leggibili.
- Interazioni utilizzabili da mouse e tastiera, stati annunciabili, focus visibile e preferenza reduced-motion rispettata.
- Aggiungere una pagina autonoma Prompt, raggiungibile dal menu e dalla Panoramica, con i messaggi di richiesta della conversazione in ordine cronologico e senza attribuzione ai mittenti.
- Linguaggio tecnico accessibile, ma rigoroso; nessuna affermazione che la rete sia hardware testata o una configurazione Packet Tracer pronta.
