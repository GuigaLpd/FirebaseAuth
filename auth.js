import {
    getAuth,
    createUserWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import app from "./firebase";

class Auth {
    #firebaseApp
    constructor(){
        this.#firebaseApp = getAuth(app);
    }
    createUser(email, senha) {
        createUserWithEmailAndPassword(this.#firebaseApp, email, senha).then((userLogged) => {
            console.log("logou mesmo?", userLogged);
        });
    }
}

const auth = new Auth(app);

auth.createUser("Guilherme@ogrande.com", "12345")