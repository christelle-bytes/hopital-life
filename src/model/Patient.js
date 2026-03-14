import mongoose, { Schema } from "mongoose";

const patientSchema = new Schema({
    name: {
        type: String,
        required: [true, "le nom du pateint est obligatoire"],
        minlength: 3,
    },
    age: {
        type: Number,
        required: [true, "l'age est obligatoire et supérieure à 0"],
        min: 0,
        max: 120,
    },
    gender: {
        type: String,
        required: true,
        enum: {
            values: ["M", "F"],
            message: "choisir M si c'est un garçon et F si c'est une fille"
        }
    },
    disease: {
        type: String,
        required: [true, "maladie obligatoire"]
    },
    city: {
        required: [true, "la ville est obligatoire"],
        type: String,

    },
    admissionDate: {
        type: Date,
        required: [true, "la date d'admission est obligatoire"]

    },
    bill: {
        type: Number,
        required: true,
        min: [0, "la facture doit être un nombre positif"]
    }

})

export const Patient = mongoose.model("Patient", patientSchema)