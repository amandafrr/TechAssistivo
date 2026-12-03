document.addEventListener("DOMContentLoaded", function () {
    // ====================== LISTA AMPLIADA DE SOFTWARES ======================
    const botaoExpandirFerramentas = document.getElementById("botaoExpandirFerramentas");
    const conteudoExpandidoFerramentas = document.getElementById("conteudoExpandido");

    if (botaoExpandirFerramentas && conteudoExpandidoFerramentas) {
        botaoExpandirFerramentas.addEventListener("click", function () {
            const vaiAbrir = conteudoExpandidoFerramentas.hidden;

            conteudoExpandidoFerramentas.hidden = !vaiAbrir;
            botaoExpandirFerramentas.setAttribute("aria-expanded", String(vaiAbrir));

            if (vaiAbrir) {
                botaoExpandirFerramentas.innerHTML = "➖ Ocultar lista ampliada de softwares";
                // Leva a lista para a área visível sem tirar o usuário do contexto.
                window.setTimeout(function () {
                    conteudoExpandidoFerramentas.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest"
                    });
                }, 80);
            } else {
                botaoExpandirFerramentas.innerHTML = "➕ Ver lista ampliada com mais softwares e opções complementares";
            }
        });
    }

    // ====================== HISTÓRICO DE ROLAGEM (BOTÃO VOLTAR) ======================
    const botaoVoltarHistorico = document.getElementById("botaoVoltarHistorico");
    let historicoPosicoes = [];
    let navegandoPeloBotao = false;

    function registrarPosicao(posicaoY) {
        if (navegandoPeloBotao) {
            navegandoPeloBotao = false;
            return;
        }
        const ultimaPosicao = historicoPosicoes[historicoPosicoes.length - 1];
        if (ultimaPosicao === undefined || Math.abs(posicaoY - ultimaPosicao) > 250) {
            historicoPosicoes.push(posicaoY);
            if (historicoPosicoes.length > 15) historicoPosicoes.shift();
        }
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function () {
            registrarPosicao(window.scrollY);
        });
    });

    if (botaoVoltarHistorico) {
        botaoVoltarHistorico.addEventListener("click", function () {
            if (historicoPosicoes.length > 0) {
                const destinoY = historicoPosicoes.pop();
                navegandoPeloBotao = true;
                window.scrollTo({
                    top: destinoY,
                    behavior: "smooth"
                });
            } else {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
        });
    }

    // ====================== MENU MOBILE ======================
    const botaoMenu = document.getElementById("botaoMenu");
    const menuPrincipal = document.getElementById("menuPrincipal");

    if (botaoMenu && menuPrincipal) {
        botaoMenu.addEventListener("click", function () {
            const aberto = menuPrincipal.classList.toggle("aberto");
            botaoMenu.setAttribute("aria-expanded", aberto);
            botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu principal" : "Abrir menu principal");
        });

        menuPrincipal.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menuPrincipal.classList.remove("aberto");
                botaoMenu.setAttribute("aria-expanded", "false");
                botaoMenu.setAttribute("aria-label", "Abrir menu principal");
            });
        });
    }

    // ====================== PAINEL DE ACESSIBILIDADE ======================
    const botaoAcessibilidade = document.getElementById("botaoAcessibilidade");
    const painelAcessibilidade = document.getElementById("painelAcessibilidade");
    const fecharAcessibilidade = document.getElementById("fecharAcessibilidade");

    if (botaoAcessibilidade && painelAcessibilidade && fecharAcessibilidade) {
        function abrirPainel() {
            painelAcessibilidade.classList.add("aberto");
            painelAcessibilidade.setAttribute("aria-hidden", "false");
            botaoAcessibilidade.setAttribute("aria-expanded", "true");
            fecharAcessibilidade.focus();
        }

        function fecharPainel() {
            painelAcessibilidade.classList.remove("aberto");
            painelAcessibilidade.setAttribute("aria-hidden", "true");
            botaoAcessibilidade.setAttribute("aria-expanded", "false");
            botaoAcessibilidade.focus();
        }

        botaoAcessibilidade.addEventListener("click", function () {
            const estaAberto = painelAcessibilidade.classList.contains("aberto");
            if (estaAberto) {
                fecharPainel();
            } else {
                abrirPainel();
            }
        });

        fecharAcessibilidade.addEventListener("click", fecharPainel);

        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && painelAcessibilidade.classList.contains("aberto")) {
                fecharPainel();
            }
        });
    }

    // ====================== TAMANHO DA FONTE ======================
    const aumentarFonte = document.getElementById("aumentarFonte");
    const diminuirFonte = document.getElementById("diminuirFonte");
    const fonteNormal = document.getElementById("fonteNormal");

    const TAMANHO_PADRAO = 16;
    const TAMANHO_MINIMO = 14;
    const TAMANHO_MAXIMO = 22;

    let tamanhoFonte = Number(localStorage.getItem("techassistivoFonte")) || TAMANHO_PADRAO;

    function aplicarTamanhoFonte() {
        document.documentElement.style.setProperty("--tamanho-base", tamanhoFonte + "px");
        localStorage.setItem("techassistivoFonte", tamanhoFonte);
    }

    if (aumentarFonte && diminuirFonte && fonteNormal) {
        aumentarFonte.addEventListener("click", function () {
            if (tamanhoFonte < TAMANHO_MAXIMO) {
                tamanhoFonte += 1;
                aplicarTamanhoFonte();
            }
        });

        diminuirFonte.addEventListener("click", function () {
            if (tamanhoFonte > TAMANHO_MINIMO) {
                tamanhoFonte -= 1;
                aplicarTamanhoFonte();
            }
        });

        fonteNormal.addEventListener("click", function () {
            tamanhoFonte = TAMANHO_PADRAO;
            aplicarTamanhoFonte();
        });
    }

    aplicarTamanhoFonte();

    // ====================== TEMAS (CLARO, ESCURO, CONTRASTE) ======================
    const altoContraste = document.getElementById("altoContraste");
    const modoClaro = document.getElementById("modoClaro");
    const modoEscuro = document.getElementById("modoEscuro");

    function aplicarTema(tema) {
        document.body.classList.remove("modo-escuro", "alto-contraste");

        if (tema === "escuro") {
            document.body.classList.add("modo-escuro");
        }

        if (tema === "contraste") {
            document.body.classList.add("alto-contraste");
        }

        localStorage.setItem("techassistivoTema", tema);
    }

    if (modoClaro && modoEscuro && altoContraste) {
        modoClaro.addEventListener("click", function () {
            aplicarTema("claro");
        });

        modoEscuro.addEventListener("click", function () {
            aplicarTema("escuro");
        });

        altoContraste.addEventListener("click", function () {
            const contrasteAtivo = document.body.classList.contains("alto-contraste");
            aplicarTema(contrasteAtivo ? "claro" : "contraste");
        });
    }

    const temaSalvo = localStorage.getItem("techassistivoTema") || "claro";
    aplicarTema(temaSalvo);

    // ====================== LEITURA EM VOZ ALTA ======================
    const lerPagina = document.getElementById("lerPagina");
    const pararLeitura = document.getElementById("pararLeitura");
    const statusLeitura = document.getElementById("statusLeitura");

    function limparTextoParaLeitura() {
        const conteudo = document.getElementById("conteudo-principal").innerText;
        return conteudo.replace(/\s+/g, " ").trim();
    }

    if (lerPagina && pararLeitura && statusLeitura) {
        lerPagina.addEventListener("click", function () {
            if (!("speechSynthesis" in window)) {
                statusLeitura.textContent = "Seu navegador não oferece suporte à leitura em voz alta.";
                return;
            }

            window.speechSynthesis.cancel();

            const texto = limparTextoParaLeitura();
            const fala = new SpeechSynthesisUtterance(texto);

            fala.lang = "pt-BR";
            fala.rate = 1;
            fala.pitch = 1;

            fala.onstart = function () {
                statusLeitura.textContent = "Leitura em andamento...";
            };

            fala.onend = function () {
                statusLeitura.textContent = "Leitura concluída.";
            };

            fala.onerror = function () {
                statusLeitura.textContent = "A leitura foi interrompida ou não pôde ser iniciada.";
            };

            window.speechSynthesis.speak(fala);
        });

        pararLeitura.addEventListener("click", function () {
            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
                statusLeirtual.textContent = "Leitura interrompida.";
            }
        });
    }

    // ====================== FILTRO DE APLICATIVOS ======================
    const botoesFiltro = document.querySelectorAll(".filtro");
    const cardsApp = document.querySelectorAll(".card-app");

    function aplicarFiltroAplicativos(categoriaAlvo) {
        botoesFiltro.forEach(function (botao) {
            const filtro = botao.dataset.filtro;
            const estaAtivo = filtro === categoriaAlvo;
            botao.classList.toggle("ativo", estaAtivo);
            botao.setAttribute("aria-pressed", estaAtivo ? "true" : "false");
        });

        cardsApp.forEach(function (card) {
            const categorias = card.dataset.categoria.split(" ");
            const mostrar = categoriaAlvo === "todos" || categorias.includes(categoriaAlvo);
            card.hidden = !mostrar;
        });
    }

    botoesFiltro.forEach(function (botao) {
        botao.addEventListener("click", function () {
            aplicarFiltroAplicativos(botao.dataset.filtro);
        });
    });

    document.querySelectorAll("[data-acao-filtro]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const categoria = btn.getAttribute("data-acao-filtro");
            registrarPosicao(window.scrollY);
            aplicarFiltroAplicativos(categoria);

            const secaoApps = document.getElementById("aplicativos");
            if (secaoApps) {
                secaoApps.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
