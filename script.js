// 1. VERIFICA SE TEM HISTÓRICO SALVO ASSIM QUE A PÁGINA CARREGA
let mediaDisciplinaSalva = localStorage.getItem("ultimaMediaDisciplinaSalva");
if (mediaDisciplinaSalva) {
    document.getElementById("resultado").innerHTML = mediaDisciplinaSalva;
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('btn-limpar').style.display ="inline-block";
    
    // salva de acordo com o resultado (aprovado,prova final ou reprovado)
    let texto = mediaDisciplinaSalva.toLowerCase();
    if (texto.includes("🎉") || texto.includes("aprovado")) {
        estiloSucesso();
    } else if (texto.includes("⚠️") || texto.includes("final")) {
        estiloProvaFinal();
    } else if (texto.includes("❌") || texto.includes("reprovado") || texto.includes("por favor")) {
        estiloErro();
    }
}

let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}

// 2. FUNÇÃO PARA CALCULAR A MÉDIA DO SEMESTRE
function calcular() {
    // PEGA OS VALORES DOS CAMPOS DE NOTA
    let aluno = document.getElementById("nome").value.trim();
    let disciplina = document.getElementById("disciplina").value.trim();

    let nota1 = document.getElementById("nota1").value.trim();
    let nota2 = document.getElementById("nota2").value.trim();
    let nota3 = document.getElementById("nota3").value.trim();
    let nota4 = document.getElementById("nota4").value.trim();
    let nota5 = document.getElementById("nota5").value.trim();
    let resultado = document.getElementById("resultado");

    //CRIA NOME PADRÃO PARA CASO OS INPUT DE TEXTO NÃO SEJA PREENCHIDO
    if (aluno == "") {aluno = "Aluno(a)"};
    if (disciplina == "") {disciplina = "Disciplina"};
    // VERIFICA SE TODOS OS CAMPOS DE NOTA FORAM PREENCHIDOS
    if (nota1 === "" || nota2 === "" || nota3 === "" || nota4 === "" || nota5 === "") {
        resultado.innerHTML = "Por favor, preencha todas as notas antes de calcular ❌";
        document.getElementById('btn-limpar').style.display = "inline-block";
        estiloErro();
        return;
    }
    // TRANSFORMA AS NOTAS EM NÚMEROS
    let n1 = Number(nota1);
    let n2 = Number(nota2);
    let n3 = Number(nota3);
    let n4 = Number(nota4);
    let n5 = Number(nota5);
    //VERIFICA SE SÃO NÚMEROS
    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4) || isNaN(n5)) {
        resultado.innerHTML = "Por favor, insira apenas números nas notas ❌";
        document.getElementById('btn-limpar').style.display = "inline-block";
        estiloErro();
        return;
    }
    // VERIFICA SE AS NOTAS SÃO VÁLIDAS (ENTRE 0 E 10)
    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10 || n4 < 0 || n4 > 10 || n5 < 0 || n5 > 10) {
        resultado.innerHTML = "Por favor, insira notas válidas entre 0 e 10 ❌";
        document.getElementById('btn-limpar').style.display = "inline-block";
        estiloErro();
        return;
    }

    // CALCULA A MÉDIA
    let media = (n1 + n2 + n3 + n4 + n5) / 5;
   // Arredonda para 2 casas decimais se for um numero com muitas casas e deixa como esta se for inteiro
    let resultadoMedia = parseFloat(media.toFixed(2));

    // lIMPA O ESTILO DE ERRO CASO TENHA SIDO APLICADO ANTERIORMENTE
    document.body.style.backgroundColor = "";
    resultado.style.color = "";

    // EXIBE O RESULTADO
    if (resultadoMedia >= 7) {
        resultado.innerHTML = `Parabéns, ${aluno}! Sua média em ${disciplina} é ${resultadoMedia} 🎉 Você foi aprovado(a) direto!`;
        estiloSucesso(); 
    } else if (resultadoMedia >= 4) {
        resultado.innerHTML = `Atenção, ${aluno}! Sua média em ${disciplina} é ${resultadoMedia} ⚠️ Você está na Prova Final.`;
        estiloProvaFinal(); 
    } else {
        resultado.innerHTML = `Atenção, ${aluno}! Sua média em ${disciplina} é ${resultadoMedia} 😔 Infelizmente, você foi reprovado(a) direto.`;
        estiloErro(); 
    }
     // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
     // mostra o botão de limpar   
         document.getElementById('btn-limpar').style.display = "inline-block";
     // Salva o resultado no localStorage
    localStorage.setItem("ultimaMediaDisciplinaSalva", resultado.innerHTML);
}
// 3. FUNÇÃO AUXILIAR PARA MOSTRAR ESTILO DE ERRO
function estiloErro() {
    let resultado = document.getElementById("resultado");    
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('nota1').focus();
}
// 3.1. FUNÇÃO AUXILIAR PARA MOSTRAR ESTILO DE SUCESSO (APROVADO)
function estiloSucesso() {
    let resultado = document.getElementById("resultado");    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#1a2e1a"; // Fundo verde escuro confortável
        resultado.style.color = "#a5d6a7"; // Verde pastel claro
    } else {
        document.body.style.backgroundColor = "#e8f5e9"; // Fundo verde bem clarinho
        resultado.style.color = "#2e7d32"; // Verde escuro
    } 
    // 🌟 A MÁGICA DO CONFETE ACONTECE AQUI!
    confetti({
        particleCount: 150,  // Quantidade de confetes
        spread: 80,          // O quanto eles vão se espalhar para os lados
        origin: { y: 0.6 }   // De onde eles vão sair na tela (0.6 é perto dos botões)
    });
}
// 3.2 FUNÇÃO AUXILIAR PARA MOSTRAS ESTILO DE PROVA FINAL
function estiloProvaFinal() {
    let resultado = document.getElementById("resultado");    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d2410"; // Amarelo/âmbar escuro
        resultado.style.color = "#ffe082"; // Amarelo pastel
    } else {
        document.body.style.backgroundColor = "#fffde7"; // Amarelo bem clarinho
        resultado.style.color = "#f57c00"; // Laranja escuro para leitura
    } 
}
// 4. FUNÇÃO PARA LIMPAR OS CAMPOS E O RESULTADO
function limpar() {
    let resultado = document.getElementById("resultado");
    // limpa os campos
    document.getElementById("nome").value = "";
    document.getElementById("disciplina").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("nota4").value = "";
    document.getElementById("nota5").value = "";
    // limpa o texto
    resultado.innerHTML = "";
    // limpa estilos de erro se tiver
    document.body.style.backgroundColor = "";
    resultado.style.color = "";
    //remove o iten salvo
    localStorage.removeItem("ultimaMediaDisciplinaSalva");
    // foca no primeiro campo
    document.getElementById('nome').focus();
    //esconde a caixinha branca
    document.querySelector('.container-resultado').style.display = 'none';
    // esconde o botão de limpar
    document.getElementById('btn-limpar').style.display = "none";
}
// 5. FUNÇÃO PARA MODO NOTURNO
function toggleDarkMode() {
document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
        
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes("reprovado")) {
            document.body.style.backgroundColor = "#2d1a1a"; 
            resultado.style.color = "#ff8a80"; 
        } else if (resultado.innerText.includes("Parabéns") || resultado.innerText.includes("aprovado")) {
            document.body.style.backgroundColor = "#1a2e1a"; 
            resultado.style.color = "#a5d6a7"; 
        } else if (resultado.innerText.includes("⚠️") || resultado.innerText.includes("Final")) {
            document.body.style.backgroundColor = "#2d2410"; 
            resultado.style.color = "#ffe082"; 
        }
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes("reprovado")) {
            document.body.style.backgroundColor = "#ffebee"; 
            resultado.style.color = "#c62828";            
        } else if (resultado.innerText.includes("Parabéns") || resultado.innerText.includes("aprovado")) {
            document.body.style.backgroundColor = "#e8f5e9"; 
            resultado.style.color = "#2e7d32"; 
        } else if (resultado.innerText.includes("⚠️") || resultado.innerText.includes("Final")) {
            document.body.style.backgroundColor = "#fffde7"; 
            resultado.style.color = "#f57c00"; 
        }
    }
}