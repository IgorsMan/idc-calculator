# IDC — Indice di Distruttività della Cacata

Versione 0.5 · beta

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
- Impostazioni modificabili senza codice, importazione ed esportazione JSON.

## Modificare il protocollo

Apri Impostazioni, cambia nomi, descrizioni, pesi, criteri o classi. I pesi devono essere interi non negativi e sommare a 100. Ogni categoria deve avere 11 criteri. Mantieni nove categorie e 11 classi.

Salva per provare le modifiche sul tuo browser. Per renderle disponibili agli altri, esporta config.json e sostituisci il file omonimo nel repository. Incrementa la versione del protocollo quando ne modifichi i criteri o i pesi. Ripristina originali rimuove la configurazione locale e usa quella distribuita dal sito.

Le impostazioni non sono un pannello amministrativo autenticato: ciascun visitatore può personalizzare solo il proprio browser. Nessun token o segreto nel frontend.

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

La cronologia usa localStorage, non un database remoto. Ogni evento conserva data, voti, risultato e copia della configurazione utilizzata. La cancellazione dei dati del browser elimina la cronologia. Non c'è sincronizzazione tra dispositivi. Le statistiche escludono eventi con configurazioni differenti.

## Pubblicazione

Il repository resta privato durante le prove. Quando si decide di pubblicare, verificare disponibilità e visibilità di GitHub Pages per il proprio piano. Non ci sono dipendenze esterne o procedure di build.

## Verifiche prima della pubblicazione

- Tutti i voti a 0 e a 10 restituiscono rispettivamente 0,00 e 10,00.
- Un solo voto a 10 per Quantità restituisce 1,60.
- Un campo mancante impedisce il salvataggio.
- Pesi diversi da 100 impediscono l'applicazione della configurazione.
- Provare copia, PNG, persistenza, ripristino e importazione su Safari e Firefox mobile/desktop.

## Limiti

I pesi e le soglie sono convenzionali e non clinicamente validati. La precisione aritmetica non implica precisione della misurazione. Non usare l'indice per diagnosi o per incentivare comportamenti rischiosi.
