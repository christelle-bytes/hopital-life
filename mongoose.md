# 📦 Cours : Introduction à Mongoose (Modèles et Validations)

## 🎯 Objectifs du cours

À la fin de ce cours, les étudiants doivent être capables de :

* Comprendre le rôle de **Mongoose**
* Créer un **Schema**
* Créer un **Model**
* Ajouter des **validations**
* Créer, lire, modifier et supprimer des documents
* Comprendre la différence entre **MongoDB brut et Mongoose**

---

# 1️⃣ Qu'est-ce que Mongoose ?

**Mongoose** est une **bibliothèque Node.js** qui permet de travailler avec MongoDB de manière **structurée**.

👉 MongoDB est **NoSQL et flexible**, donc il n'impose pas de structure.

Mongoose permet d'ajouter :

* une **structure**
* des **modèles**
* des **validations**
* des **méthodes**

---

## Sans Mongoose

```javascript
db.users.insertOne({
 name: "Jean",
 age: "trente"
})
```

⚠️ MongoDB accepte même si **age est une string**.

---

## Avec Mongoose

On peut imposer :

```javascript
age: Number
```

Et MongoDB refusera `"trente"`.

---

# 2️⃣ Installation

```bash
npm install mongoose
```

---

# 3️⃣ Connexion à MongoDB

```javascript
import mongoose from "mongoose"

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB")

.then(() => console.log("MongoDB connecté"))
.catch(err => console.log(err))
```

---

# 4️⃣ Les Schemas

Un **Schema** définit **la structure des documents**.

Exemple patient :

```javascript
import mongoose from "mongoose"

const patientSchema = new mongoose.Schema({

 name: String,
 age: Number,
 disease: String

})
```

---

## Pourquoi utiliser un Schema ?

Pour :

* structurer les données
* ajouter des validations
* définir des valeurs par défaut
* ajouter des méthodes

---

# 5️⃣ Les Modèles (Models)

Un **Model** est une interface qui permet de **manipuler la collection MongoDB**.

Créer un modèle :

```javascript
const Patient = mongoose.model("Patient", patientSchema)
```

MongoDB va créer une collection :

```
patients
```

---

# 6️⃣ Créer un document

```javascript
const patient = new Patient({
 name: "Jean",
 age: 40,
 disease: "Diabetes"
})

await patient.save()
```

---

## Version plus courte

```javascript
await Patient.create({
 name: "Alice",
 age: 30,
 disease: "Flu"
})
```

---

# 7️⃣ Lire les données

### Tous les documents

```javascript
const patients = await Patient.find()
```

---

### Un document

```javascript
const patient = await Patient.findById(id)
```

---

### Avec condition

```javascript
const patients = await Patient.find({ disease: "Diabetes" })
```

---

# 8️⃣ Modifier un document

```javascript
await Patient.updateOne(
 { name: "Jean" },
 { age: 45 }
)
```

---

Ou :

```javascript
await Patient.findByIdAndUpdate(id, {
 age: 50
})
```

---

# 9️⃣ Supprimer un document

```javascript
await Patient.deleteOne({ name: "Jean" })
```

---

ou

```javascript
await Patient.findByIdAndDelete(id)
```

---

# 🔟 Les Validations

Les validations permettent de **contrôler les données avant l'enregistrement**.

---

# 1️⃣ required

Champ obligatoire.

```javascript
name: {
 type: String,
 required: true
}
```

---

# 2️⃣ min / max

Pour les nombres.

```javascript
age: {
 type: Number,
 min: 0,
 max: 120
}
```

---

# 3️⃣ minlength / maxlength

Pour les chaînes.

```javascript
name: {
 type: String,
 minlength: 3,
 maxlength: 50
}
```

---

# 4️⃣ enum

Limiter à certaines valeurs.

```javascript
gender: {
 type: String,
 enum: ["M", "F"]
}
```

---

# 5️⃣ default

Valeur par défaut.

```javascript
createdAt: {
 type: Date,
 default: Date.now
}
```

---

# 6️⃣ unique

Empêcher les doublons.

```javascript
email: {
 type: String,
 unique: true
}
```

---

# 7️⃣ match (regex)

Validation avec expression régulière.

```javascript
email: {
 type: String,
 match: /.+\@.+\..+/
}
```

---

# 📦 Exemple complet de Schema

```javascript
const patientSchema = new mongoose.Schema({

 name: {
  type: String,
  required: true,
  minlength: 3
 },

 age: {
  type: Number,
  required: true,
  min: 0,
  max: 120
 },

 disease: {
  type: String,
  required: true
 },

 gender: {
  type: String,
  enum: ["M", "F"]
 },

 createdAt: {
  type: Date,
  default: Date.now
 }

})
```

---

# 📦 Création du modèle

```javascript
const Patient = mongoose.model("Patient", patientSchema)
```

---

# ⚠️ Gestion des erreurs de validation

Si les données sont invalides :

```javascript
try {

 await Patient.create({
  name: "A",
  age: -10
 })

} catch (error) {

 console.log(error.message)

}
```

---

# 🎓 Bonnes pratiques

Toujours organiser les modèles dans un dossier :

```
project
│
├── models
│   ├── Patient.js
│   ├── Doctor.js
│
├── controllers
├── routes
```

