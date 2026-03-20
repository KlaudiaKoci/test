Quaderno Elettronico srl

Via Carlo Cattaneo, 3, 52025 Montevarchi AR

**Commerciale: 055982476**

**Assistenza: 0559850486**

**<commerciale@quadernoelettronico.it>**

<https://www.quadernoelettronico.it>

**Prova pratica: Mini gestionale appuntamenti e lista di attesa**

**Obiettivo**

Realizzare una piccola web app con:

- **1 area privata (login + CRUD appuntamenti)**
- **1 area pubblica (lista attesa + notizie)**

**Funzionalità richieste**

**1\. Login (schermata 1)**

- Login con credenziali **hardcoded**
  - es: admin / password
- Nessuna registrazione
- Dopo il login → accesso alla gestione appuntamenti

**2\. Gestione appuntamenti (schermata 2 - area privata)**

**Funzionalità:**

- Visualizzazione appuntamenti in **tabella**
- Creazione appuntamento
- Modifica
- Eliminazione

**Campi minimi:**

- **Paziente (nome, telefono)**
- **Operatore (medico)**
- **Data e ora inizio**
- **Data e ora fine**
- **Note**

**3\. Schermata pubblica (schermata 3)**

Accessibile senza login.

**Contenuto:**

**Lista di attesa del giorno**

- Lista semplice di pazienti recuperata dagli appuntamenti del giorno

**Notizie in scorrimento**

- Recuperate da fonte esterna (es. ANSA)

**Requisiti Tecnici**

- Backend - ASP.NET Core
- API REST
- Database in memoria **oppure** database semplice (es. SQLite)
- Frontend - Angular

**UI/UX**

Non serve design avanzato, ma:

- interfaccia pulita
- navigazione chiara
- feedback errori base

**Consegna**

Il candidato deve fornire:

- Pubblicazione su repository Git su un ramo con il proprio nome: **<https://github.com/Quaderno-Elettronico-srl/test.git>**
- Script DB o migrations
- README con:
  - Istruzioni avvio
  - Descrizione architettura
  - Eventuali miglioramenti possibili

**Tempo stimato**

- Base: **3-5 ore**
- Completa con bonus: **6-8 ore**