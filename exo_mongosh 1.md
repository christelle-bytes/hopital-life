# 🧪 MongoDB avec `mongosh`


# 1️⃣ Préparation de la base de données

Créer une base de données :

```javascript
use hospitalDB
```

Créer une collection :

```javascript
db.patients.insertMany([
  {
    name: "Jean Dupont",
    age: 45,
    gender: "M",
    disease: "Diabetes",
    city: "Paris",
    admissionDate: new Date("2024-01-10"),
    bill: 1200
  },
  {
    name: "Marie Martin",
    age: 32,
    gender: "F",
    disease: "Malaria",
    city: "Lyon",
    admissionDate: new Date("2024-02-15"),
    bill: 800
  },
  {
    name: "Paul Bernard",
    age: 60,
    gender: "M",
    disease: "Hypertension",
    city: "Marseille",
    admissionDate: new Date("2024-03-05"),
    bill: 1500
  },
  {
    name: "Alice Leroy",
    age: 28,
    gender: "F",
    disease: "Flu",
    city: "Paris",
    admissionDate: new Date("2024-02-20"),
    bill: 300
  },
  {
    name: "David Moreau",
    age: 50,
    gender: "M",
    disease: "Diabetes",
    city: "Lille",
    admissionDate: new Date("2024-01-25"),
    bill: 1000
  }
])
```

---

# 🟢 Niveau 1 — Requêtes simples

### Exercice 1

Afficher **tous les patients**.

---

### Exercice 2

Afficher **les patients qui vivent à Paris**.

---

### Exercice 3

Afficher **les patients ayant la maladie "Diabetes"**.

---

### Exercice 4

Afficher **les patients dont l’âge est supérieur à 40 ans**.

---

### Exercice 5

Afficher **uniquement le nom et la maladie des patients**.

*(utiliser la projection)*

---

# 🟡 Niveau 2 — Filtres et opérateurs

### Exercice 6

Afficher **les patients dont l’âge est entre 30 et 50 ans**.

---

### Exercice 7

Afficher **les patients dont la facture est supérieure à 1000**.

---

### Exercice 8

Afficher **les patients qui vivent à Paris ou Lyon**.

---

### Exercice 9

Afficher **les patients qui ne souffrent pas de Diabetes**.

---

### Exercice 10

Afficher **les patients dont le nom contient "Jean"**.

*(utiliser regex)*

---

# 🔵 Niveau 3 — Tri et limitation

### Exercice 11

Afficher les patients **du plus âgé au plus jeune**.

---

### Exercice 12

Afficher **les 3 premiers patients**.

---

### Exercice 13

Afficher **les 2 patients avec la facture la plus élevée**.

---

### Exercice 14

Afficher **le nombre total de patients**.

---

# 🟠 Niveau 4 — Mise à jour des données

### Exercice 15

Modifier la facture de **Jean Dupont** à **1500**.

---

### Exercice 16

Ajouter un champ **phone** au patient **Marie Martin**.

---

### Exercice 17

Augmenter **toutes les factures de 200**.

*(utiliser `$inc`)*

---

# 🔴 Niveau 5 — Suppression

### Exercice 18

Supprimer **le patient nommé Alice Leroy**.

---

### Exercice 19

Supprimer **tous les patients ayant la maladie Flu**.

---
