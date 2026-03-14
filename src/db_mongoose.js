
import {connect, disconnect} from 'mongoose'

const URL=`mongodb+srv://christelle:100710@cluster0.tnycldc.mongodb.net/hopital_db?appName=Cluster0&retryWrites=true&w=majority`

const db_name='hopital_db'


export async function login() {
 await connect(URL)
 console.log("Mongoose connected");
 
}

export async function logout() {
  await disconnect();
console.log("mongoose disconnected");

}

// login()
// logout()