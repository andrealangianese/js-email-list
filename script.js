//setup

const myOutput = document.getElementById("output");
const endPoint = "https://flynn.boolean.careers/exercises/api/random/mail";

//gestione della chiamata con axios

axios.get(endPoint)
    .then(response => {
        //codice da eseguire in caso di successo
        const result = response.data;
        // vediamo cosa stampa in console
        console.log(response, result)
        //response stamperà la mail in questo caso e result stamperà status:200 (tutto ok)

        //stampiamo il risultato in pagina
        myOutput.innerText = result.response
    })
    .catch(error => {
        // codice da eseguire in caso di errore
        console.error(error.message)
    })
    .finally(() => {
        // codice da eseguire a prescindere dall'esito
        console.log("fatto tutto, fine della chiamata");
    })