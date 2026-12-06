
// ==================== ELEMENTOS DO HTML ====================

const formulario = document.getElementById("form-presenca");
const nome = document.getElementById("nome");
const presenca = document.getElementById("presenca");

const recusa = document.getElementById("area-arrogante");
const video = document.getElementById("video-arrogante");

const botaoSim = document.getElementById("botao-sim");
const botaoNao = document.getElementById("botao-nao");

const avisoWhatsApp = document.getElementById("aviso-whatsapp");
const avisoVideo = document.getElementById("aviso-video");
const botaoReproduzir = document.getElementById("reproduzir-video");


// ==================== NÚMERO DO WHATSAPP ====================

const numero = "5513978101773";


// ==================== REPRODUÇÃO DO VÍDEO ====================

function reproduzirVideo() {

    avisoVideo.classList.add("d-none");
    botaoReproduzir.classList.add("d-none");

    video.currentTime = 0;

    video.play().catch(function(erro) {

        console.log("Erro ao reproduzir o vídeo:", erro);

        // Não mostrar avisos se a pessoa mudou a seleção
        if (presenca.value !== "nao") {
            return;
        }

        // Caso o navegador bloqueie a reprodução automática
        if (erro.name === "NotAllowedError") {

            botaoReproduzir.classList.remove("d-none");

        } else if (erro.name !== "AbortError") {

            avisoVideo.textContent = "Não foi possível reproduzir o vídeo.";

            avisoVideo.classList.remove("d-none");

        }

    });

}


// ==================== VERIFICAÇÃO DE PRESENÇA ====================

function verificarPresenca(reproduzir = false) {

    // Escondendo todos os elementos condicionais
    botaoSim.classList.add("d-none");
    botaoNao.classList.add("d-none");
    recusa.classList.add("d-none");
    avisoWhatsApp.classList.add("d-none");
    avisoVideo.classList.add("d-none");
    botaoReproduzir.classList.add("d-none");


    // Pausando e reiniciando o vídeo
    video.pause();
    video.currentTime = 0;


    // Caso confirme presença
    if (presenca.value === "sim") {

        botaoSim.classList.remove("d-none");

        avisoWhatsApp.classList.remove("d-none");

    }


    // Caso recuse a convocação
    else if (presenca.value === "nao") {

        botaoNao.classList.remove("d-none");

        recusa.classList.remove("d-none");

        avisoWhatsApp.classList.remove("d-none");


        // Reproduzir após a escolha do convidado
        if (reproduzir) {

            reproduzirVideo();

        } else {

            botaoReproduzir.classList.remove("d-none");

        }

    }

}


// Detectando mudanças na seleção

presenca.addEventListener("change", function() {

    verificarPresenca(true);

});


// Verificando a seleção ao restaurar a página

window.addEventListener("pageshow", function() {

    verificarPresenca(false);

});


// Reproduzindo novamente ao clicar no vídeo

video.addEventListener("click", reproduzirVideo);


// Botão alternativo para navegadores que bloqueiam autoplay

botaoReproduzir.addEventListener("click", reproduzirVideo);


// ==================== VALIDAÇÃO DO NOME ====================

nome.addEventListener("input", function() {

    nome.setCustomValidity("");

});


// ==================== ENVIO PELO WHATSAPP ====================

formulario.addEventListener("submit", function(evento) {

    // Impedindo o envio padrão
    evento.preventDefault();


    // Obtendo o nome do convidado
    const nomeConvidado = nome.value.trim();


    // Verificando se o nome foi preenchido
    if (nomeConvidado === "") {

        nome.setCustomValidity("Digite seu nome completo.");

        nome.reportValidity();

        return;

    }


    // Criando a variável da mensagem
    let mensagem;


    // Mensagem de confirmação
    if (presenca.value === "sim") {

        mensagem = `⚽ *CONVOCAÇÃO CONFIRMADA!*

*Nome:* ${nomeConvidado}
*Presença:* Confirmada ✅

Estarei presente na comemoração dos 12 anos do Thiago!

Nos vemos em campo!`;

    }


    // Mensagem de recusa
    else if (presenca.value === "nao") {

        mensagem = `⚽ *RESPOSTA À CONVOCAÇÃO*

*Nome:* ${nomeConvidado}
*Presença:* Não comparecerei ❌

Infelizmente, não poderei comparecer à comemoração dos 12 anos do Thiago.

Desejo uma ótima festa ao craque!`;

    }


    // Caso nenhuma opção seja selecionada
    else {

        presenca.reportValidity();

        return;

    }


    // Pausando o vídeo antes de abrir o WhatsApp
    video.pause();


    // Criando o link do WhatsApp
    const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


    // Redirecionando para o WhatsApp
    window.location.href = link;

});


// ==================== MENU MOBILE ====================

const menu = document.getElementById("menu");
const linksMenu = document.querySelectorAll(".navbar-nav .nav-link");


// Fechando o menu após clicar em um link

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        if (menu.classList.contains("show")) {

            const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(menu, {
                toggle: false
            });

            menuBootstrap.hide();

        }

    });

});


// ==================== INICIALIZAÇÃO ====================

verificarPresenca(false);

console.log("Sistema de convocação iniciado com sucesso!");

console.log("Convite do Thiago - Versão 1.0");

console.log("Desenvolvido por Guilherme de Paula.");
