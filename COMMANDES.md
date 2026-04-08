# Commandes de développement local

## 🚀 Démarrer le projet

### 1. Démarrer Supabase (base de données locale)
```bash
cd web_resto
npx supabase start
```

### 2. Démarrer le serveur Next.js (dans un nouveau terminal)
```bash
cd web_resto
npm run dev
```

---

## 🛑 Arrêter le projet

### 1. Arrêter le serveur Next.js
- Dans le terminal : `Ctrl + C`

### 2. Arrêter Supabase
```bash
npx supabase stop
```

---

## 🔧 Commandes utiles Supabase

| Commande | Description |
|----------|-------------|
| `npx supabase start` | Démarrer l'environnement local |
| `npx supabase stop` | Arrêter l'environnement local |
| `npx supabase status` | Vérifier l'état des services |
| `npx supabase db reset` | Réinitialiser la base de données |
| `npx supabase gen types typescript --local > src/types/supabase.ts` | Générer les types TypeScript |

---

## 🌐 URLs locales

| Service | URL |
|---------|-----|
| **Next.js** | http://localhost:3000 |
| **Supabase Studio** | http://127.0.0.1:54323 |
| **Supabase API** | http://127.0.0.1:54321 |
| **REST API** | http://127.0.0.1:54321/rest/v1 |
| **Database** | postgresql://postgres:postgres@127.0.0.1:54322/postgres |

---

## 🔑 Clés d'authentification (local)

- **URL** : `http://127.0.0.1:54321`
- **Clé publique** : `sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH`

---

## 📁 Structure du projet

```
web_resto/
├── src/
│   ├── app/          # Pages Next.js (App Router)
│   └── lib/          # Utilitaires (supabase.ts, etc.)
├── supabase/         # Configuration Supabase locale
├── .env.local        # Variables d'environnement
└── COMMANDES.md      # Ce fichier
```
