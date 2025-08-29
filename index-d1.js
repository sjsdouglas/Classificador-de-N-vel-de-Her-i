//# 1️⃣ Desafio Classificador de nível de Herói

// Definindo o nome e nível do herói
[nome, nivel] = ['Sage', 1000];
// Matriz com os níveis e seus respectivos XP mínimos
matriz = [
    ['Ferro', 0],
    ['Bronze', 1001],
    ['Prata', 2001],
    ['Ouro', 5001],
    ['Platina', 7001],
    ['Ascendente', 8001],
    ['Imortal', 9001],
    ['Radiante', 10001]
]
// Itera sobre a matriz em ordem decrescente
for (i = matriz.length - 1; i > -1; i--) {
    // Verdadeiro se o nivel for maior ou igual ao XP mínimo da matriz
    if (nivel >= matriz[i][1]) {
        // Retorna o nome e nivel do heroi
        console.log('O Herói de nome ' + nome + ' está no nível de ' + matriz[i][0]);
        // Para a iteração
        break;
    }
}
