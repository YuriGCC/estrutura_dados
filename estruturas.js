// ==========================================
// ESTRUTURAS LINEARES BÁSICAS (PILHA E FILA)
// ==========================================

class Pilha {
    constructor() {
        // Fonte: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array
        this.itens = [];
    }

    empilhar(elemento) {
        // Fonte: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/push
        this.itens.push(elemento);
    }

    desempilhar() {
        if (this.itens.length === 0) return null;
        // Fonte: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/pop
        return this.itens.pop();
    }
}

class Fila {
    constructor() {
        this.itens = [];
    }

    enfileirar(elemento) {
        this.itens.push(elemento);
    }

    desenfileirar() {
        if (this.itens.length === 0) return null;
        // Fonte: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/shift
        return this.itens.shift();
    }
}

// ==========================================
// LISTAS ENCADEADAS E ALGORITMOS DE ORDENAÇÃO
// ==========================================

class NoSimples {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class ListaSimplesmenteEncadeada {
    constructor() {
        this.cabeca = null;
    }

    inserir(valor) {
        let novoNo = new NoSimples(valor);
        if (!this.cabeca) {
            this.cabeca = novoNo;
            return;
        }
        let atual = this.cabeca;
        while (atual.proximo) {
            atual = atual.proximo;
        }
        atual.proximo = novoNo;
    }

    /**
     * Algoritmo: Ordenação por Inserção (Insertion Sort)
     * Complexidade de Tempo (Pior Caso): $O(n^2)$ - Comparações e realocações de ponteiros.
     * Complexidade de Espaço: $O(1)$ - Ordenação in-place (apenas manipulação de ponteiros).
     */
    ordenacaoInsercao() {
        if (!this.cabeca || !this.cabeca.proximo) return;

        let ordenado = null;
        let atual = this.cabeca;

        while (atual !== null) {
            let proximo = atual.proximo;

            if (ordenado === null || ordenado.valor >= atual.valor) {
                atual.proximo = ordenado;
                ordenado = atual;
            } else {
                let temp = ordenado;
                while (temp.proximo !== null && temp.proximo.valor < atual.valor) {
                    temp = temp.proximo;
                }
                atual.proximo = temp.proximo;
                temp.proximo = atual;
            }
            atual = proximo;
        }
        this.cabeca = ordenado;
    }
}

class NoDuplo {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
        this.anterior = null;
    }
}

class ListaDuplamenteEncadeada {
    constructor() {
        this.cabeca = null;
    }

    inserir(valor) {
        let novoNo = new NoDuplo(valor);
        if (!this.cabeca) {
            this.cabeca = novoNo;
            return;
        }
        let atual = this.cabeca;
        while (atual.proximo) {
            atual = atual.proximo;
        }
        atual.proximo = novoNo;
        novoNo.anterior = atual;
    }

    /**
     * Algoritmo: Ordenação por Intercalação (Merge Sort)
     * Complexidade de Tempo (Pior Caso): $O(n \log n)$ - Divisão da lista pela metade sucessivamente.
     * Complexidade de Espaço: $O(\log n)$ - Devido à pilha de chamadas recursivas.
     */
    ordenacaoIntercalacao() {
        this.cabeca = this._mergeSort(this.cabeca);
    }

    _mergeSort(cabeca) {
        if (!cabeca || !cabeca.proximo) return cabeca;

        let meio = this._obterMeio(cabeca);
        let proximoDoMeio = meio.proximo;

        meio.proximo = null;
        if (proximoDoMeio) proximoDoMeio.anterior = null;

        let esquerda = this._mergeSort(cabeca);
        let direita = this._mergeSort(proximoDoMeio);

        return this._mesclar(esquerda, direita);
    }

    _obterMeio(cabeca) {
        if (!cabeca) return cabeca;
        let lento = cabeca;
        let rapido = cabeca;

        while (rapido.proximo && rapido.proximo.proximo) {
            lento = lento.proximo;
            rapido = rapido.proximo.proximo;
        }
        return lento;
    }

    _mesclar(esquerda, direita) {
        if (!esquerda) return direita;
        if (!direita) return esquerda;

        if (esquerda.valor < direita.valor) {
            esquerda.proximo = this._mesclar(esquerda.proximo, direita);
            if (esquerda.proximo) esquerda.proximo.anterior = esquerda;
            esquerda.anterior = null;
            return esquerda;
        } else {
            direita.proximo = this._mesclar(esquerda, direita.proximo);
            if (direita.proximo) direita.proximo.anterior = direita;
            direita.anterior = null;
            return direita;
        }
    }
}

// ==========================================
// ESTRUTURAS NÃO LINEARES (ÁRVORES)
// ==========================================

class NoArvoreGenerica {
    constructor(valor) {
        this.valor = valor;
        this.filhos = []; // Pode ter N filhos
    }

    adicionarFilho(no) {
        this.filhos.push(no);
    }
}

class ArvoreGenerica {
    constructor(raizValor) {
        this.raiz = new NoArvoreGenerica(raizValor);
    }
}

class NoArvoreBinaria {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

class ArvoreBinariaBusca {
    constructor() {
        this.raiz = null;
    }

    inserir(valor) {
        let novoNo = new NoArvoreBinaria(valor);
        if (this.raiz === null) {
            this.raiz = novoNo;
        } else {
            this._inserirNo(this.raiz, novoNo);
        }
    }

    _inserirNo(no, novoNo) {
        if (novoNo.valor < no.valor) {
            if (no.esquerda === null) no.esquerda = novoNo;
            else this._inserirNo(no.esquerda, novoNo);
        } else {
            if (no.direita === null) no.direita = novoNo;
            else this._inserirNo(no.direita, novoNo);
        }
    }

    /**
     * Percurso In-Order (Esquerda, Raiz, Direita)
     * Complexidade de Tempo: $O(n)$
     */
    imprimirEmOrdem(no = this.raiz) {
        if (no !== null) {
            this.imprimirEmOrdem(no.esquerda);
            // Fonte: https://developer.mozilla.org/pt-BR/docs/Web/API/Console/log
            console.log(no.valor);
            this.imprimirEmOrdem(no.direita);
        }
    }
}
