let numero = Number(prompt('Inserisci il numero fino a cui contare'));

function contalunghezza(n){
if (numero>0 && numero <=9999 && numero % 1 === 0){
  console.log('Numero valido ok');
  
} else {
  console.log('Numero non valido riprovare')
}

let contadigit = numero.toString().length;
console.log(`Il numero è formato dalle seguenti cifre (output); ${contadigit}`);

}

let n = numero;
contalunghezza(n);

















