// Variáveis do jogo
        let jogador;
        let objetivo;
        let blocosPrograma = [];
        let blocosArea = [];
        let blocoArrastando = null;
        let offsetX, offsetY;
        let nivelAtual = 1;
        let jogoConcluido = false;
        let executando = false;
        let instrucoes = [];
        let passoAtual = 0;
        let tempoUltimaInstrucao = 0;

        // Configuração dos níveis - CORRIGIDO PARA ALINHAR COM A GRADE
        const niveis = [
            {
                nome: "Nível 1 - Básico",
                jogador: { x: 40, y: 80 }, // Alinhado com a grade
                objetivo: { x: 360, y: 400 }, // Alinhado com a grade (última célula)
                blocosDisponiveis: ['mover_direita', 'mover_baixo'],
                descricao: "Use Direita e Baixo para chegar ao objetivo"
            },
            {
                nome: "Nível 2 - Caminho em L",
                jogador: { x: 360, y: 80 }, // Alinhado com a grade
                objetivo: { x: 40, y: 400 }, // Alinhado com a grade
                blocosDisponiveis: ['mover_esquerda', 'mover_baixo'],
                descricao: "Use Esquerda e Baixo para fazer o caminho em L"
            },
            {
                nome: "Nível 3 - Zig-Zag",
                jogador: { x: 40, y: 80 },
                objetivo: { x: 360, y: 400 },
                blocosDisponiveis: ['mover_direita', 'mover_esquerda', 'mover_cima', 'mover_baixo'],
                descricao: "Faça um caminho em zig-zag usando todas as direções"
            },
            {
                nome: "Nível 4 - Labirinto",
                jogador: { x: 40, y: 200 },
                objetivo: { x: 360, y: 200 },
                blocosDisponiveis: ['mover_direita', 'mover_esquerda', 'mover_cima', 'mover_baixo'],
                descricao: "Encontre o caminho correto no labirinto"
            },
            {
                nome: "Nível 5 - Desafio Final",
                jogador: { x: 200, y: 80 },
                objetivo: { x: 200, y: 400 },
                blocosDisponiveis: ['mover_direita', 'mover_esquerda', 'mover_cima', 'mover_baixo'],
                descricao: "Desafio final! Use todas as direções estrategicamente"
            }
        ];

        function setup() {
            createCanvas(900, 700);
            textSize(14);
            reiniciarNivel();
        }

        function reiniciarNivel() {
            const nivel = niveis[nivelAtual - 1];
            
            // Configurar jogador e objetivo - CORRIGIDO PARA GRADE 40x40
            jogador = { 
                x: nivel.jogador.x, 
                y: nivel.jogador.y, 
                tamanho: 40 // Tamanho igual ao da grade
            };
            objetivo = { 
                x: nivel.objetivo.x, 
                y: nivel.objetivo.y, 
                tamanho: 40 // Tamanho igual ao da grade
            };
            
            // Área de programação
            blocosArea = [];
            
            // Blocos disponíveis - CORRIGIDO CONFORME A IMAGEM
            blocosPrograma = [];
            nivel.blocosDisponiveis.forEach((tipo, index) => {
                blocosPrograma.push({
                    tipo: tipo,
                    x: 50 + index * 130, // Mais espaçamento
                    y: 500,
                    largura: 120, // Largura aumentada
                    altura: 50,
                    cor: getCorBloco(tipo),
                    sombra: getSombraBloco(tipo),
                    texto: getTextoSimples(tipo) // Texto simples sem emoji
                });
            });
            
            jogoConcluido = false;
            executando = false;
            instrucoes = [];
            passoAtual = 0;
        }

        function getCorBloco(tipo) {
            const cores = {
                'mover_direita': [41, 128, 185],    // Azul mais escuro
                'mover_esquerda': [231, 76, 60],    // Vermelho mais escuro
                'mover_cima': [39, 174, 96],        // Verde mais escuro
                'mover_baixo': [243, 156, 18]       // Laranja mais escuro
            };
            return cores[tipo] || [120, 120, 120];
        }

        function getSombraBloco(tipo) {
            const sombras = {
                'mover_direita': [31, 97, 141],
                'mover_esquerda': [192, 57, 43],
                'mover_cima': [27, 128, 70],
                'mover_baixo': [214, 137, 16]
            };
            return sombras[tipo] || [100, 100, 100];
        }

        function getTextoSimples(tipo) {
            const textos = {
                'mover_direita': 'Mover Direita',
                'mover_esquerda': 'Mover Esquerda',
                'mover_cima': 'Mover Cima',
                'mover_baixo': 'Mover Baixo'
            };
            return textos[tipo] || tipo;
        }

        function draw() {
            // Fundo gradiente
            drawBackground();
            
            // Painel principal
            drawMainPanel();
            
            // Área do jogo
            drawGameArea();
            
            // Área de programação
            drawProgrammingArea();
            
            // Área de blocos disponíveis
            drawBlocksArea();
            
            // Desenhar objetivo - CORRIGIDO POSIÇÃO
            drawObjetivo();
            
            // Desenhar jogador
            drawJogador();
            
            // Desenhar blocos disponíveis
            drawBlocosDisponiveis();
            
            // Desenhar área de programação
            drawBlocosProgramacao();
            
            // Desenhar bloco sendo arrastado
            drawBlocoArrastando();
            
            // Botões de controle
            drawBotoesControle();
            
            // Informações do nível
            drawInfoNivel();
            
            // Executar animação
            if (executando) {
                executarPrograma();
            }
            
            // Tela de vitória
            if (jogoConcluido) {
                drawTelaVitoria();
            }
        }

        function drawBackground() {
            for (let y = 0; y < height; y++) {
                let inter = map(y, 0, height, 0, 1);
                let c = lerpColor(color(102, 126, 234), color(118, 75, 162), inter);
                stroke(c);
                line(0, y, width, y);
            }
        }

        function drawMainPanel() {
            fill(45, 45, 55, 240);
            stroke(80, 80, 90);
            strokeWeight(2);
            rect(20, 20, width - 40, height - 40, 20);
        }

        function drawGameArea() {
            fill(25, 25, 35);
            stroke(70, 70, 80);
            strokeWeight(2);
            rect(40, 80, 360, 360, 10);
            
            // Grade da área do jogo - CORRIGIDA PARA 40x40
            stroke(50, 50, 60);
            strokeWeight(1);
            for (let x = 40; x <= 400; x += 40) {
                line(x, 80, x, 440);
            }
            for (let y = 80; y <= 440; y += 40) {
                line(40, y, 400, y);
            }
        }

        function drawProgrammingArea() {
            fill(35, 35, 45);
            stroke(80, 80, 90);
            strokeWeight(2);
            rect(450, 80, 400, 360, 10);
            
            fill(200, 200, 220);
            noStroke();
            textAlign(CENTER);
            textSize(18);
            text("ÁREA DE PROGRAMAÇÃO", 650, 55);
            
            // Linha divisória
            stroke(100, 100, 110);
            strokeWeight(1);
            line(450, 70, 850, 70);
        }

        function drawBlocksArea() {
            fill(40, 40, 50);
            stroke(80, 80, 90);
            strokeWeight(2);
            rect(40, 480, width - 80, 160, 10);
            
            fill(200, 200, 220);
            noStroke();
            textAlign(CENTER);
            textSize(18);
            text("BLOCOS DISPONÍVEIS - ARRASTE PARA A ÁREA DE PROGRAMAÇÃO", width/2, 465);
        }

        function drawObjetivo() {
            // Objetivo alinhado com a grade
            fill(46, 204, 113);
            stroke(39, 174, 96);
            strokeWeight(2);
            rect(objetivo.x, objetivo.y, objetivo.tamanho, objetivo.tamanho, 8);
            
            // Efeito de brilho mais suave
            let pulse = sin(frameCount * 0.08) * 20 + 50;
            fill(46, 204, 113, pulse);
            noStroke();
            rect(objetivo.x - 3, objetivo.y - 3, objetivo.tamanho + 6, objetivo.tamanho + 6, 10);
        }

        function drawJogador() {
            if (!executando) {
                fill(231, 76, 60); // Vermelho
            } else {
                let pulse = sin(frameCount * 0.15) * 30 + 180;
                fill(231, pulse, 60);
            }
            stroke(255, 100, 100);
            strokeWeight(2);
            rect(jogador.x, jogador.y, jogador.tamanho, jogador.tamanho, 8);
            
            // Detalhes do jogador
            fill(255);
            noStroke();
            ellipse(jogador.x + 12, jogador.y + 12, 10, 10);
            ellipse(jogador.x + 28, jogador.y + 12, 10, 10);
            fill(0);
            ellipse(jogador.x + 12, jogador.y + 12, 5, 5);
            ellipse(jogador.x + 28, jogador.y + 12, 5, 5);
        }

        function drawBlocosDisponiveis() {
            blocosPrograma.forEach(bloco => {
                drawBloco(bloco, false);
            });
        }

        function drawBlocosProgramacao() {
            blocosArea.forEach((bloco, index) => {
                drawBloco(bloco, true, index);
            });
        }

        function drawBloco(bloco, naArea, index = 0) {
            // Sombra do bloco
            fill(bloco.sombra[0], bloco.sombra[1], bloco.sombra[2], 120);
            noStroke();
            rect(bloco.x + 4, bloco.y + 4, bloco.largura, bloco.altura, 10);
            
            // Bloco principal
            fill(bloco.cor[0], bloco.cor[1], bloco.cor[2]);
            stroke(255, 255, 255, 80);
            strokeWeight(1.5);
            rect(bloco.x, bloco.y, bloco.largura, bloco.altura, 10);
            
            // Texto do bloco - CONFORME A IMAGEM (texto simples)
            fill(255);
            noStroke();
            textAlign(CENTER, CENTER);
            textSize(12);
            text(bloco.texto, bloco.x + bloco.largura/2, bloco.y + bloco.altura/2);
            
            // Número da ordem (apenas na área de programação)
            if (naArea) {
                fill(255);
                textSize(11);
                textFont('Arial');
                text(index + 1, bloco.x + 20, bloco.y + 18);
            }
        }

        function drawBlocoArrastando() {
            if (blocoArrastando) {
                drawBloco(blocoArrastando, false);
            }
        }

        function drawBotoesControle() {
            // Botão Executar
            drawBotao(450, 500, 130, 50, "EXECUTAR", [46, 204, 113], 
                     mouseX > 450 && mouseX < 580 && mouseY > 500 && mouseY < 550);
            
            // Botão Limpar
            drawBotao(600, 500, 130, 50, "LIMPAR", [231, 76, 60], 
                     mouseX > 600 && mouseX < 730 && mouseY > 500 && mouseY < 550);
            
            // Botão Reiniciar
            drawBotao(750, 500, 130, 50, "REINICIAR", [52, 152, 219], 
                     mouseX > 750 && mouseX < 880 && mouseY > 500 && mouseY < 550);
        }

        function drawBotao(x, y, w, h, texto, cor, hover) {
            if (hover) {
                fill(cor[0] + 15, cor[1] + 15, cor[2] + 15);
            } else {
                fill(cor[0], cor[1], cor[2]);
            }
            
            stroke(255, 255, 255, 60);
            strokeWeight(2);
            rect(x, y, w, h, 12);
            
            fill(255);
            noStroke();
            textAlign(CENTER, CENTER);
            textSize(14);
            textFont('Arial');
            text(texto, x + w/2, y + h/2);
        }

        function drawInfoNivel() {
            const nivel = niveis[nivelAtual - 1];
            
            // Título do nível
            fill(255, 255, 255);
            noStroke();
            textAlign(CENTER);
            textSize(22);
            textFont('Arial');
            text(nivel.nome, width/2, 35);
            
            // Descrição do nível
            textSize(13);
            fill(200, 200, 220);
            text(nivel.descricao, width/2, 460);
            
            // Contador de nível
            textSize(14);
            fill(180, 220, 255);
            text(`Nível ${nivelAtual} de ${niveis.length}`, width/2, 580);
            
            // Instruções
            textSize(11);
            fill(180, 180, 200);
            text("Arraste os blocos coloridos para a área de programação", width/2, 600);
            text("e clique em EXECUTAR para testar seu programa", width/2, 615);
        }

        function drawTelaVitoria() {
            fill(0, 0, 0, 200);
            noStroke();
            rect(0, 0, width, height);
            
            fill(255, 255, 255);
            textAlign(CENTER, CENTER);
            textSize(32);
            textFont('Arial');
            
            if (nivelAtual < niveis.length) {
                text("🎉 Nível Concluído! 🎉", width/2, height/2 - 40);
                textSize(18);
                fill(200, 255, 200);
                text("Clique para próximo nível", width/2, height/2 + 20);
            } else {
                text("🏆 Parabéns! 🏆", width/2, height/2 - 40);
                textSize(24);
                fill(255, 255, 150);
                text("Você completou todos os níveis!", width/2, height/2 + 10);
                textSize(16);
                fill(200, 200, 255);
                text("Recarregue a página para jogar novamente", width/2, height/2 + 50);
            }
        }

        function mousePressed() {
            if (jogoConcluido) {
                if (nivelAtual < niveis.length) {
                    nivelAtual++;
                    reiniciarNivel();
                }
                return;
            }
            
            // Verificar botão executar
            if (mouseX > 450 && mouseX < 580 && mouseY > 500 && mouseY < 550) {
                executar();
                return;
            }
            
            // Verificar botão limpar
            if (mouseX > 600 && mouseX < 730 && mouseY > 500 && mouseY < 550) {
                limparArea();
                return;
            }
            
            // Verificar botão reiniciar
            if (mouseX > 750 && mouseX < 880 && mouseY > 500 && mouseY < 550) {
                reiniciarNivel();
                return;
            }
            
            // Verificar blocos disponíveis
            for (let i = blocosPrograma.length - 1; i >= 0; i--) {
                const bloco = blocosPrograma[i];
                if (mouseX > bloco.x && mouseX < bloco.x + bloco.largura &&
                    mouseY > bloco.y && mouseY < bloco.y + bloco.altura) {
                    blocoArrastando = {
                        tipo: bloco.tipo,
                        x: bloco.x,
                        y: bloco.y,
                        largura: bloco.largura,
                        altura: bloco.altura,
                        cor: bloco.cor,
                        sombra: bloco.sombra,
                        texto: bloco.texto,
                        index: -1
                    };
                    offsetX = mouseX - bloco.x;
                    offsetY = mouseY - bloco.y;
                    return;
                }
            }
            
            // Verificar blocos na área de programação
            for (let i = blocosArea.length - 1; i >= 0; i--) {
                const bloco = blocosArea[i];
                if (mouseX > bloco.x && mouseX < bloco.x + bloco.largura &&
                    mouseY > bloco.y && mouseY < bloco.y + bloco.altura) {
                    blocoArrastando = {
                        tipo: bloco.tipo,
                        x: bloco.x,
                        y: bloco.y,
                        largura: bloco.largura,
                        altura: bloco.altura,
                        cor: bloco.cor,
                        sombra: bloco.sombra,
                        texto: bloco.texto,
                        index: i
                    };
                    offsetX = mouseX - bloco.x;
                    offsetY = mouseY - bloco.y;
                    blocosArea.splice(i, 1);
                    return;
                }
            }
        }

        function mouseDragged() {
            if (blocoArrastando) {
                blocoArrastando.x = mouseX - offsetX;
                blocoArrastando.y = mouseY - offsetY;
            }
        }

        function mouseReleased() {
            if (blocoArrastando) {
                // Verificar se soltou na área de programação
                if (mouseX > 450 && mouseX < 850 && mouseY > 80 && mouseY < 440) {
                    const novoBloco = {
                        tipo: blocoArrastando.tipo,
                        x: 470,
                        y: 100 + blocosArea.length * 55,
                        largura: 120,
                        altura: 50,
                        cor: blocoArrastando.cor,
                        sombra: blocoArrastando.sombra,
                        texto: blocoArrastando.texto
                    };
                    
                    if (blocoArrastando.index === -1) {
                        blocosArea.push(novoBloco);
                    } else {
                        blocosArea.splice(blocoArrastando.index, 0, novoBloco);
                    }
                }
                blocoArrastando = null;
                reorganizarBlocos();
            }
        }

        function reorganizarBlocos() {
            blocosArea.forEach((bloco, index) => {
                bloco.x = 470;
                bloco.y = 100 + index * 55;
            });
        }

        function limparArea() {
            blocosArea = [];
            executando = false;
            passoAtual = 0;
        }

        function executar() {
            if (blocosArea.length === 0) return;
            
            executando = true;
            instrucoes = [...blocosArea];
            passoAtual = 0;
            tempoUltimaInstrucao = 0;
            
            // Resetar posição do jogador
            const nivel = niveis[nivelAtual - 1];
            jogador.x = nivel.jogador.x;
            jogador.y = nivel.jogador.y;
        }

        function executarPrograma() {
            if (millis() - tempoUltimaInstrucao > 600 && passoAtual < instrucoes.length) {
                const instrucao = instrucoes[passoAtual];
                executarInstrucao(instrucao.tipo);
                passoAtual++;
                tempoUltimaInstrucao = millis();
                
                if (passoAtual >= instrucoes.length) {
                    setTimeout(() => {
                        executando = false;
                        verificarVitoria();
                    }, 500);
                }
            }
        }

        function executarInstrucao(tipo) {
            const passo = 40; // Igual ao tamanho da grade
            switch (tipo) {
                case 'mover_direita':
                    jogador.x += passo;
                    break;
                case 'mover_esquerda':
                    jogador.x -= passo;
                    break;
                case 'mover_cima':
                    jogador.y -= passo;
                    break;
                case 'mover_baixo':
                    jogador.y += passo;
                    break;
            }
            
            // Manter dentro dos limites da área do jogo
            jogador.x = constrain(jogador.x, 40, 400 - jogador.tamanho);
            jogador.y = constrain(jogador.y, 80, 440 - jogador.tamanho);
        }

        function verificarVitoria() {
            // Verificar se o jogador está na mesma posição do objetivo
            if (jogador.x === objetivo.x && jogador.y === objetivo.y) {
                jogoConcluido = true;
            }
        }

        function keyPressed() {
            if (keyCode === UP_ARROW) {
                reiniciarNivel();
            }
        }
   