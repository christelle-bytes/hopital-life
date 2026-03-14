import { ObjectId } from "mongodb";
// import { login, logout } from "./hopital.js";

import { login,logout } from "./db_mongoose.js";
import { Patient} from "./model/patient.js";

// const hopital = db.collection("patient")

async function create() {
    await login()
    const patient = new Patient({
                      name: "Jean Dupont le pain",
                      age: 45,
                      gender: "M",
                      disease: "Diabetes",
                      city: "Paris",
                      admissionDate: new Date("2024-01-10"),
                      bill: 1200
                  })
    try {   
                       await patient.save()
    } catch (error) {
         console.error(error.message)
    }finally{
       await logout()
    }
}

create()

// async function createPatients() {
//     try {

        // const patients = await hopital.insertMany([
        //     {
        //         name: "Jean Dupont",
        //         age: 45,
        //         gender: "M",
        //         disease: "Diabetes",
        //         city: "Paris",
        //         admissionDate: new Date("2024-01-10"),
        //         bill: 1200
        //     },
        //     {
        //         name: "Marie Martin",
        //         age: 32,
        //         gender: "F",
        //         disease: "Malaria",
        //         city: "Lyon",
        //         admissionDate: new Date("2024-02-15"),
        //         bill: 800
        //     },
        //     {
        //         name: "Paul Bernard",
        //         age: 60,
        //         gender: "M",
        //         disease: "Hypertension",
        //         city: "Marseille",
        //         admissionDate: new Date("2024-03-05"),
        //         bill: 1500
        //     },
        //     {
        //         name: "Alice Leroy",
        //         age: 28,
        //         gender: "F",
        //         disease: "Flu",
        //         city: "Paris",
        //         admissionDate: new Date("2024-02-20"),
        //         bill: 300
        //     },
        //     {
        //         name: "David Moreau",
        //         age: 50,
        //         gender: "M",
        //         disease: "Diabetes",
        //         city: "Lille",
        //         admissionDate: new Date("2024-01-25"),
        //         bill: 1000
        //     }
        // ])
//===========================================================================================//

//**************************exercice **************************************************** *////
//         const patientAll = await hopital.find({}).toArray()//récupèré tous les patients 
//         console.log(patientAll);

//         const patientParis = await hopital.find({ city: "Paris" }).toArray();
//         console.log(patientParis);//récupèré ceux qui sont a paris 


//         const PatientDiabetes = await hopital.find({ disease: "Diabetes" }).toArray()
//         console.log(PatientDiabetes);//

//         const patient40ans = await hopital.find({ age: { $gt: 40 } }).toArray()
//         console.log(patient40ans);

//         const patientsN = await hopital.find({}, { projection: { name: 1, disease: 1, _id: 0 } }).toArray();
//         console.log(patientsN);

//         const entre30et50=await hopital.find({ age: { $gte: 30, $lte: 50 } }).toArray();
//         console.log(entre30et50);

//         const facturesup1000 = await hopital.find({bill:{$gt:1000}}).toArray()
//         console.log(facturesup1000);

//         const patientParisLyon= await hopital.find({ city: { $in: ["Paris", "Lyon"] } }).toArray();
//         console.log(patientParisLyon);
        
//         const noDiabetes = await hopital.find({ disease: { $ne: "Diabetes" } }).toArray();
//         console.log(noDiabetes);
        
//         const patientJean = await hopital.find({ name: /Jean/ }).toArray();
//         console.log(patientJean);
        
//         const decroissantPatient= await hopital.find({}).sort({age:-1}).toArray()
//         console.log(decroissantPatient);

//         const limitTrois= await hopital.find({}).limit(3).toArray()
//         console.log(limitTrois);

//         const prixEleve= await hopital.find({}).sort({bill:-1}).limit(2).toArray()
//         console.log(prixEleve);
        



        
//     } catch (error) {
//         console.error(error.message)
//     } finally {
//         await logout()
//     }
// }

// createPatients()

// async function deleteData (){
//     try {

//         const patientsDelete= await hopital.deleteOne({_id: new ObjectId('69b157298c999f2d0c9645d0')})
//         // const patientsDelete= await hopital.deleteMany()
//         console.log("patient supprimé avec success");
        
        
//     } catch (error) {
//         console.error(error.mesage);
           
//     }finally{
//         logout()
//     }
// }

// deleteData()


// async function upData() {
//    try {
//      const patientUp= await hopital.updateOne({name:"jean Dupont"},{$set:{bill:1500}})

//     //  const patientUp= await hopital.updateMany({}, { $inc: { bill: 200 } });
//    } catch (error) {
//     console.error(error.mesage);
//    }finally{
//     logout()
//    }
// }





