import { login,logout } from "./hopital.js";


async function testLogin() {
    try {
        const db=await login();
        const resultat = await db.command({ping:1});
        console.log("Mongodb ping ok:",resultat);
        
    } catch (error) {
        console.log(error.message);
        
    }finally{
        await logout()
    }
}

testLogin()