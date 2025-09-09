import {AbrigoAnimais} from "./abrigo-animais.js";

const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas("BOLA, LASER", "SKATE,RATO", "Rex,Bebe,Mimi");
//const resultado = abrigo.encontraPessoas('TESTE,TESTE', 'Fofo'); //resultado: erro inesperado
//const resultado = abrigo.encontraPessoas('CAIXA,RATO','RATO,BOLA', 'Lulu' ); //resultado: animal inválido
console.log(resultado);