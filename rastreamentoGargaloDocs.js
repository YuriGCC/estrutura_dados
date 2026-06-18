// Obs uso de maps para a indexação, apesar do maior gasto de memória compensa para evitar uso de CPU
// Complexidade espacial O(V + E) <= em caso de grafo esparso compensa, se o grafo ficar denso esta implementação consome mais do que a implementação sem hash table
// Complexidade
// https://www.geeksforgeeks.org/dsa/graph-data-structure-and-algorithms/ 
// https://www.geeksforgeeks.org/dsa/graph-and-its-representations/
// https://www.geeksforgeeks.org/dbms/precedence-graph-for-testing-conflict-serializability-in-dbms/ 
// https://www.geeksforgeeks.org/dsa/topological-sorting-indegree-based-solution/
class Vertice {
  constructor(nome) {
    this.nome = nome;
    // Map armazena: Vértice Destino -> Peso
    this.adjacentes = new Map();
  }

  adicionarVizinho(vizinho, peso = 0) {
    this.adjacentes.set(vizinho, peso);
  }
}

class Grafo {
  constructor() {
    // Map armazena: Nome -> Objeto Vertice
    this.vertices = new Map();
  }

  adicionarVertice(nome) {
    if (!this.vertices.has(nome)) {
      this.vertices.set(nome, new Vertice(nome));
    }
  }

  adicionarAresta(origem, destino, peso = 0) {
    if (!this.vertices.has(origem)) this.adicionarVertice(origem);
    if (!this.vertices.has(destino)) this.adicionarVertice(destino);

    const verticeOrigem = this.vertices.get(origem);
    const verticeDestino = this.vertices.get(destino);

    verticeOrigem.adicionarVizinho(verticeDestino, peso);
  }

  mostrarGrafo() {
    for (let [nome, vertice] of this.vertices) {
      let conexoes = [];
      for (let [dest, peso] of vertice.adjacentes) {
        conexoes.push(`${dest.nome}(peso:${peso})`);
      }
      console.log(`${nome} -> ${conexoes.join(', ')}`);
    }
  }
}


const crmGrafo = new Grafo();

// Adicionando estágios
crmGrafo.adicionarVertice("Lead");
crmGrafo.adicionarVertice("Proposta");
crmGrafo.adicionarVertice("Contrato");

// Adicionando dependências (SLAs)
crmGrafo.adicionarAresta("Lead", "Proposta", 24);
crmGrafo.adicionarAresta("Proposta", "Contrato", 48);

console.log("Estrutura do Processo Administrativo:");
crmGrafo.mostrarGrafo();