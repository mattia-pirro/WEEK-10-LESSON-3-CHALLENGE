# PROGETTO-SETTIMANA-9-MATTIA-PIRRO

Questa applicazione è una web app sviluppata usando React ispirata a un catalogo streaming, in questo caso NETFLIX, per esplorare titoli di film, gestirne le recensioni, cercare delle informazioni o un trailer relativo ad un film e visualizzare un catalogo a carosello con le varie locandiene dei film.

## Funzionalità

- **Catalogo e carousel dinamico:** carica film e serie tramite API OMDb e li mostra in carousel responsive che adattano automaticamente il numero di card per slide in base alla larghezza dello schermo (`1` card sotto i `576px`, `2` sotto i `768px`, `3` sotto i `992px`, `4` sotto i `1200px` e `6` dai `1200px` in su, riallineandosi al resize e tornando alla prima slide). Di default mostra tre sezioni preimpostate (*Harry Potter*, *Transformers*, *Star Wars*).
- **Ricerca titoli:** permette di cercare un titolo dalla barra nella navbar all'invio del form, ignorando query con meno di `3` caratteri; svuotando il campo si torna alla vista predefinita.
- **Card interattive e azioni rapide:** mostrano locandina, titolo, anno e un voto casuale (`3.0`–`5.0`); al passaggio del mouse si ingrandiscono e rivelano un overlay con i pulsanti **Trailer** (ricerca su YouTube) e **Curiosità** (ricerca su Wikipedia), che aprono una nuova scheda senza far partire il clic verso il modale.
- **Recensioni su singolo titolo:** cliccando su una card si apre un modale con l'elenco delle recensioni — ciascuna con autore, valutazione resa visivamente tramite `5` icone a stella piene/vuote e valore numerico, testo e pulsante di eliminazione (`DELETE`) — e un form per inviarne di nuove (`POST`) con testo e voto da `1` a `5`, con conferma temporanea all'invio e aggiornamento della lista.
- **Stati di caricamento ed errore:** gestisce spinner durante le chiamate di rete (annullando eventuali richieste precedenti sulle recensioni) e alert in caso di errori o assenza di recensioni.
