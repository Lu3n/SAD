/**
 * Trabalho SAD - AV1
 * Previsão de Desempenho no ENEM usando K-Nearest Neighbors (K-NN)
 *
 * Este script utiliza dados fictícios do ENEM (enem_reduzido.csv)
 * para prever as notas de um novo aluno com base nas características
 * socioeconômicas e no histórico de outros candidatos.
 */

// Importação das bibliotecas necessárias
const fs = require("fs");
const csv = require("csv-parser");
const KNN = require("ml-knn");
const prompt = require("prompt-sync")();

// Atributos de entrada (características do aluno)
let atributos = ["Q006", "Q002", "TP_ESCOLA", "TP_COR_RACA"];

// Saídas que queremos prever (notas do ENEM)
let notas = ["NU_NOTA_MT", "NU_NOTA_CN", "NU_NOTA_LC", "NU_NOTA_CH", "NU_NOTA_RED"];

// Matrizes de dados
let X = []; // Entradas (atributos socioeconômicos)
let y = []; // Saídas (notas dos alunos)

// ===============================
// 1. Carregar os dados do CSV
// ===============================
fs.createReadStream("enem_reduzido.csv")
  .pipe(csv())
  .on("data", (row) => {
    // Extrai atributos socioeconômicos
    let entrada = atributos.map(a => parseFloat(row[a]));
    // Extrai as notas
    let saida = notas.map(n => parseFloat(row[n]));

    // Valida se não há valores nulos
    if (!entrada.includes(NaN) && !saida.includes(NaN)) {
      X.push(entrada);
      y.push(saida);
    }
  })
  .on("end", () => {
    console.log("✅ Dados carregados:", X.length, "alunos");

    // ===============================
    // 2. Treinar o modelo KNN
    // ===============================
    // Usamos k = 3 (olha para os 3 vizinhos mais próximos)
    const knn = new KNN(X, y, { k: 3 });

    // ===============================
    // 3. Entrada do novo aluno
    // ===============================
    console.log("\n=== Previsão de Desempenho ENEM ===");
    let renda = parseFloat(prompt("Renda Familiar (Q006): "));
    let mae = parseFloat(prompt("Escolaridade da Mãe (Q002): "));
    let escola = parseInt(prompt("Tipo de Escola (0=Publica, 1=Privada): "));
    let cor = parseInt(prompt("Raça/Cor (0=Branca, 1=Preta, 2=Parda, 3=Amarela, 4=Indígena): "));

    let novoAluno = [renda, mae, escola, cor];

    // ===============================
    // 4. Previsão
    // ===============================
    let previsao = knn.predict([novoAluno])[0];

    console.log("\nNotas previstas para o novo aluno:");
    notas.forEach((materia, i) => {
      console.log(`${materia}: ${previsao[i].toFixed(2)}`);
    });
  });
