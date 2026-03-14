import { MongoClient } from "mongodb";

const URL=`mongodb+srv://christelle:100710@cluster0.tnycldc.mongodb.net/?appName=Cluster0`

// const db_name='highfive_db'
const db_name='hopital_db'

const client=new MongoClient(URL)

export async function login() {
    await client.connect()
    return client.db(db_name)
}

export async function logout() {
  await client.close()
}