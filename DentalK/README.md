# DentalK – Gestione degli Appuntamenti

## Descrizione del progetto

Questo è un semplice applicativo per la **gestione degli appuntamenti dentali**, sviluppato con **ASP.NET Core + Angular** utilizzando il template di **Visual Studio 2022**.  

Funzionalità principali:

- **Login semplice:** `admin / password`  
- **Visualizzazione degli appuntamenti in tabella** 
- **Lista d’attesa pubblica dei pazienti del giorno**  
- **Recupero notizie da fonti esterne** 

---

## Come avviare il progetto

1. Aprire **Visual Studio 2022**.  
2. Aprire la soluzione `DentalK.sln`.  
3. Assicurarsi che il **progetto di avvio** sia `DentalK` (Server + ClientApp).  
4. Cliccare **Run / Start** (F5 o Ctrl+F5).  

- L’applicativo si aprirà nel browser con **frontend Angular** e **backend ASP.NET Core**.  
- **Login:** `admin / password` per accedere alla gestione degli appuntamenti.  

---

## Architettura del progetto

- **Backend (ASP.NET Core):** API REST per la gestione degli appuntamenti  
- **Frontend (Angular):** SPA con login e tabella degli appuntamenti  
- **Database in-memory:** i dati vengono mantenuti solo durante la sessione del server  
- **CORS:** consente ad Angular di effettuare richieste direttamente al backend  

---

## Miglioramenti possibili

- Sostituire il **database in-memory** con SQL Server  
- Aggiungere **autenticazione reale** con JWT  
- UI più avanzata con colori o icone per lo stato degli appuntamenti  
- Filtri per data / operatore  
- Integrazione reale delle notizie per la vista pubblica  
-


