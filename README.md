# IDC v1.9 — Foundation Update

Stability & Bug Fix · Core Architecture · Persistence Engine. Nessun backend o account remoto.

- Manrope (SIL OFL 1.1) locale, tre temi coerenti, report Canvas uniformi, layout Storia dedicato.
- App 1.9 e protocollo 1.6 separati. Registro delle configurazioni storiche; i protocolli non verificati restano leggibili ma non alimentano Pantheon o Battle.
- IndexedDB (`idc-foundation`, schema 1): eventi normalizzati, protocolli SHA-256, stato, bozze, metadati, quarantena e outbox riservata al futuro. Operazioni transazionali, protezione multi-tab e migrazione idempotente. Le copie legacy restano disponibili fino alla rimozione esplicita o all’eliminazione dello storico. Non riaprire v1.8 dopo la migrazione: le vecchie scritture non sono importate automaticamente.
- Recupero delle bozze e dati legacy da Impostazioni → Diagnostica e privacy. IndexedDB non è un backup permanente: esportare periodicamente JSON.
- Backup v1 compatibile; importazione transazionale, deduplicazione, validazione e ricalcolo. Ripristino Passport facoltativo: gli achievement da file non autenticati vengono ricalcolati dagli eventi, quelli Battle/backup vanno riconquistati.
- Firma report e Battle separate, CSP senza script inline/eval, nessuna richiesta di font esterna, nessun invio di dati al server.
- Test: `node --test tests/core.test.mjs`; browser suite `npm install --no-save playwright@1.56.1`, `npx playwright install chromium webkit`, `node tests/browser.mjs`.
- Il codice è ancora vanilla JS: core e database sono ES Modules; il refactoring delle view rimane incrementale. Il cloud è fuori scope.

# IDC v1.8 — Experience Update

- IDC Signature: favicon, Apple Touch, PNG 192/512 e manifest maskable.
- Home, navigazione mobile, Classic/Midnight/Imperial e tema di sistema.
- Calcolatore classico o guidato, ripristino locale della bozza.
- Passport locale: UUID, 1.024 nickname, avatar e titoli. Otto achievement persistenti, senza premi per dolore o distruttività.
- Studio: temi indipendenti, PNG completo, compatto e 1080×1920, immagini di scoperte e titoli. Firma opzionale anche nei link Battle.
- Backup JSON compatibile con v1.7; ripristino facoltativo del Passport. Nessun backend; i nickname non sono unici né autenticati.
- Formula, categorie e regole fenotipiche invariate. Service worker v1.8 con aggiornamento esplicito.

# IDC — Indice di Distruttività della Cacata

Versione applicazione 1.9 · protocollo 1.6

Applicazione statica in italiano per valutare un evento defecatorio attraverso nove categorie. Progetto sperimentale, non diagnostico.

## Avvio locale

Scarica o clona il repository, apri il terminale nella sua cartella e avvia:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Apri http://127.0.0.1:8000. Non aprire direttamente index.html: il browser potrebbe bloccare il caricamento di config.json.

## Funzioni

- Calcolatore con nove categorie, criteri espliciti e grafico radar.
- Report copiabile e immagine PNG con grafico, risultato e voti.
- Cronologia locale, eliminazione degli eventi, media e record per configurazione identica.
- Protocollo completo consultabile nella pagina Protocollo.
- Legenda delle classi di distruttività e interfaccia responsive con modalità scura.

## Novità 1.7

- Pantheon fecale: 24 schede, prima osservazione, frequenze, animazione di scoperta e vibrazione dove supportata. Le scoperte derivano dallo storico salvato, inclusi i fenotipi secondari.
- Referti narrativi deterministici offline, nel risultato, nello storico, nel testo e nel PNG.
- IDC Battle: link con fragment, nove voti, versione e firma del protocollo. Il confronto richiede categorie e classi compatibili; nessun vincitore, nessuna autenticazione e nessuna garanzia di autenticità del codice.
- Backup JSON con schema 1, importazione con validazione, deduplicazione e ricalcolo; CSV con separatore punto e virgola. I file e i link contengono dati privati: condividere volontariamente.
- Nessun backend, nessuna variazione alla formula o al protocollo.

## Novità 1.6

- 24 fenotipi complessivi, con 15 nuove regole e icone SVG dedicate. Il primo criterio soddisfatto in ordine di priorità è dominante; gli altri sono secondari. Profilo misto è solo il fallback.
- Referto, cronologia e PNG mostrano i fenotipi applicabili e le relative icone. Gli eventi con regole storiche conservano la classificazione originale.
- Controllo degli aggiornamenti PWA all’avvio, al ritorno in primo piano e online, e ogni minuto; banner di attivazione. La cronologia locale non viene cancellata. La valutazione in corso viene conservata nella sessione se la configurazione delle categorie è compatibile.
- Formula, pesi, categorie, criteri e classi invariati.

## Novità 1.5

- Tutte le nove categorie hanno illustrazioni dinamiche SVG (11 stati per categoria), con interfaccia e slider uniformi.
- Puzza: reazioni del personaggio; Esplosività: dinamica di espulsione; Rumorosità: orecchio e onde; Sofferenza fisica: postura e dolore percepito.
- Criteri, nomenclatura, pesi, fenotipi e compatibilità statistica con la 1.2 invariati. Le illustrazioni sono indicative, non misurazioni.

## Novità 1.2

- Quantità in kg e grammi, con 11 illustrazioni SVG diverse. Il voto 0 indica una quantità minima positiva; il 10 richiede oltre 1 kg.
- Urgenza con titolo, descrizione, intervallo temporale e indicatore semicircolare. Il voto 10 è riservato alla perdita involontaria del controllo.
- Le soglie sono convenzionali e le quantità stimate visivamente, non misurate. Non manipolare le feci e non trattenere lo stimolo per ottenere un voto.
- Pesi invariati. Gli eventi precedenti conservano la configurazione originale; media e record della configurazione attuale non mescolano protocolli diversi.
- I testi delle due scale sono in config.json (titles, criteria, details); le illustrazioni sono in scales.js. Per modificare una scala aggiornare insieme le tre liste da 11 elementi.

## Novità 1.1

- Nove fenotipi, assegnati in ordine di priorità secondo le regole in config.json. Non modificano il punteggio IDC.
- Scheda PNG con radar, barre, punteggi e fenotipo; condivisione nativa ove supportata, download come alternativa.
- PWA installabile da Safari (iPhone) o Chrome (Android). Dopo il primo caricamento online e il completamento della cache, funziona offline. La cronologia resta locale; un’app installata può avere uno spazio di archiviazione distinto dal browser.
- Gli eventi precedenti sono conservati; se privi di regole fenotipiche, vengono classificati con le regole correnti. Nessuna modifica degli eventi.

## Modificare il protocollo

Il proprietario modifica direttamente `config.json` nel repository. Apri il file su GitHub e premi la matita per modificare nome, descrizione, versione, pesi, criteri o classi. Salva con Commit changes. I pesi devono essere interi non negativi e sommare a 100; mantieni nove categorie, undici criteri per categoria e undici classi. Non occorre modificare JavaScript.

Il sito usa esclusivamente la configurazione distribuita dal repository; non esiste un pannello di impostazioni pubblico. Le vecchie preferenze locali non vengono più lette. La cronologia precedente viene mantenuta.

## Pesi iniziali

| Categoria | Peso |
|---|---:|
| Quantità | 16% |
| Liquidità | 10% |
| Sporcizia dell'ass | 16% |
| Sporcizia della tazza | 12% |
| Puzza | 12% |
| Esplosività | 14% |
| Rumorosità | 6% |
| Urgenza | 8% |
| Sofferenza fisica | 6% |

IDC = somma(peso × voto) / 100. La classe è la parte intera del risultato. Il calcolo richiede nove voti espliciti.

## Dati e privacy

La cronologia usa localStorage, non un database remoto. Ogni evento conserva data, voti, risultato e copia della configurazione utilizzata. La cancellazione dei dati del browser elimina la cronologia. Non c'è sincronizzazione tra dispositivi. Le statistiche includono eventi con categorie, criteri, pesi e classi identici, anche se cambia la versione dell'interfaccia.

## Pubblicazione con GitHub Pages

Per un repository personale con GitHub Free, rendi pubblico il repository solo quando sei pronto. Apri Settings → Pages, scegli Deploy from a branch, branch main e cartella / (root), poi Save. Il sito sarà disponibile all'indirizzo https://igorsman.github.io/idc-calculator/ dopo il completamento del deploy. Verifica prima la visibilità desiderata: un sito Pages può essere pubblico anche se il repository è privato su un piano compatibile.

Per le release successive, incrementare anche la versione della cache in service-worker.js quando cambia l’applicazione. Il service worker scarica il pacchetto aggiornato e mostra il banner di attivazione. Per passare da una versione precedente alla 1.6, può essere necessario chiudere tutte le finestre IDC e riaprire l’app online.

## Verifiche prima della pubblicazione

- Tutti i voti a 0 e a 10 restituiscono rispettivamente 0,00 e 10,00.
- Un solo voto a 10 per Quantità restituisce 1,60.
- Un campo mancante impedisce il salvataggio.
- Pesi diversi da 100 impediscono il caricamento della configurazione.
- Provare copia, PNG, persistenza e navigazione su Safari e Firefox mobile/desktop.

## Limiti

I pesi e le soglie sono convenzionali e non clinicamente validati. La precisione aritmetica non implica precisione della misurazione. Non usare l'indice per diagnosi o per incentivare comportamenti rischiosi.
