// constante com os animais fixos do abrigo
const ANIMAIS = {
  Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
  Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
  Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
  Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
  Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
  Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
  Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
};

class AbrigoAnimais {
  constructor() {
    // cada instância do AbrigoAnimais acessa o "banco de dados"
    this.animais = ANIMAIS;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      // split transforma os textos em itens de uma lista.
      // map percorre cada item dentro de uma lista.
      // trim retira os espaços em branco.
      const pessoa1 = brinquedosPessoa1.split(",").map(b => b.trim());
      const pessoa2 = brinquedosPessoa2.split(",").map(b => b.trim());
      const listaAnimais = ordemAnimais.split(",").map(a => a.trim());

      // set remove os valores duplicados criando uma lista única
      // size diz o tamanho do Set, ou seja, quantos itens únicos sobraram.
      if (
        new Set(pessoa1).size !== pessoa1.length ||
        new Set(pessoa2).size !== pessoa2.length
      ) {
        return { erro: "Brinquedo inválido" };
      }

      // verifica se o animal está na lista, se não, mostra mensagem de erro "Animal inválido".
      for (let nome of listaAnimais) {
        if (!this.animais[nome]) {
          return { erro: "Animal inválido" };
        }
      }

      let resultado = [];
      let adotadosPessoa1 = 0;
      let adotadosPessoa2 = 0;

      for (let nome of listaAnimais) {
        const animal = this.animais[nome];
        //verifica se o animal é compatível com a pessoa.
        const verificaPessoa1 = this.verificaPreferencias(
          animal.brinquedos,
          pessoa1
        );
        const verificaPessoa2 = this.verificaPreferencias(
          animal.brinquedos,
          pessoa2
        );

        let dono = "abrigo"; 

        if (animal.tipo === "gato") {
          // gato não divide seu brinquedo.
          if (verificaPessoa1 && !verificaPessoa2 && adotadosPessoa1 < 3) {
            dono = "pessoa 1";
            adotadosPessoa1++; //adiciona mais um animal na lista de adotados da Pessoa 1.
          } else if (verificaPessoa2 && !verificaPessoa1 && adotadosPessoa2 < 3) {
            dono = "pessoa 2";
            adotadosPessoa2++; //adiciona um animal na lista de adotados da pessoa 2.
          }
        } else {
          // cães e outros
          if (verificaPessoa1 && !verificaPessoa2 && adotadosPessoa1 < 3) { //se a lista da pessoa 1 for compatível com a do animal escolhido e essa tiver menos de 3 adotados, ela pode adotar.
            dono = "pessoa 1";
            adotadosPessoa1++; //adiciona um animal na lista de adotados da pessoa 1.
          } else if (verificaPessoa2 && !verificaPessoa1 && adotadosPessoa2 < 3) { //se a lista da pessoa 2 for compatível com a do animal escolhido e essa tiver menos de 3 adotados, ela pode adotar.
            dono = "pessoa 2";
            adotadosPessoa2++; //adiciona um animal na lista de adotados da pessoa 2.
          }
        }

        // regra especial do Loco (jabuti)
        if (nome === "Loco" && dono !== "abrigo") {
          // se ele for o único adotado, volta pro abrigo
          if (resultado.filter(r => r.includes("pessoa")).length === 0) { //filter irá filtrar a lista procurando por pessoa. Se for igual a zero, o dono do jabuti segue sendo o abrigo.
            dono = "abrigo";
          }
        }

        resultado.push(`${nome} - ${dono}`); //no fim das validações, a lista resultado irá receber o nome do animal e da pessoa que o adotou.
      }

      // ordena alfabeticamente a lista dos resultados. 
      resultado.sort();

      return {lista: resultado};
    } catch (e) { // se algo der errado no try, irá mostrar uma mensagem de erro.
      return { erro: "Erro inesperado" };
    }
  }

  // verifica se os brinquedos do animal aparecem na mesma ordem dentro da lista da pessoa.
  verificaPreferencias(brinquedosAnimal, brinquedosPessoa) {
    let i = 0;
    for (let brinquedo of brinquedosPessoa) {
      if (brinquedo === brinquedosAnimal[i]) {
        i++;
      }
      if (i === brinquedosAnimal.length) {
        return true;
      }
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
