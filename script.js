//setup

const myOutput = document.getElementById("output");
const endPoint = "https://flynn.boolean.careers/exercises/api/random/mail";

//gestione della chiamata con axios

for (let i = 0; i < 10; i++) {
    axios.get(endPoint)
        .then(response => {
            //codice da eseguire in caso di successo 
            // response contiene:

            // response.data → i dati veri

            // response.data.response → la mail
            const result = response.data.response;

            //creo un <li>
            const li = document.createElement("li");

            //inserisc il risultato nel <li>
            li.innerText = result

            // aggiungo il <li> alla <ul>
            myOutput.appendChild(li);
        })
        .catch(error => {
            // codice da eseguire in caso di errore
            console.error(error.message)
        })
        .finally(() => {
            // codice da eseguire a prescindere dall'esito
            console.log("fatto tutto, fine della chiamata");
        })
}