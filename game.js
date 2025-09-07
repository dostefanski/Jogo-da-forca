/* ==========================================================================
   JOGO DA FORCA - SCRIPT COM SELEÇÃO DE NÍVEIS E SISTEMA DE PONTOS
   ========================================================================== */

// Base de dados de palavras por nível
const WORDS_DATABASE = {
    easy: [
        // Família
        { word: 'MAE', category: 'Membro Da Família', hint: 'Quem nos deu à luz' },
        { word: 'PAI', category: 'Membro Da Família', hint: 'Figura paterna' },
        { word: 'FILHO', category: 'Membro Da Família', hint: 'Descendente direto' },
        { word: 'FILHA', category: 'Membro Da Família', hint: 'Descendente feminina' },
        { word: 'IRMAO', category: 'Membro Da Família', hint: 'Mesmo pai e mãe' },
        { word: 'IRMA', category: 'Membro Da Família', hint: 'Irmã feminina' },
        { word: 'AVO', category: 'Membro Da Família', hint: 'Pai do pai ou mãe' },
        { word: 'AVOA', category: 'Membro Da Família', hint: 'Mãe do pai ou mãe' },
        { word: 'TIO', category: 'Membro Da Família', hint: 'Irmão dos pais' },
        { word: 'TIA', category: 'Membro Da Família', hint: 'Irmã dos pais' },
        { word: 'PRIMO', category: 'Membro Da Família', hint: 'Filho do tio' },
        { word: 'PRIMA', category: 'Membro Da Família', hint: 'Filha da tia' },
        // Animais
        { word: 'GATO', category: 'Animal', hint: 'Felino doméstico que mia' },
        { word: 'CAO', category: 'Animal', hint: 'Melhor amigo do homem' },
        { word: 'PEIXE', category: 'Animal', hint: 'Vive na água e tem escamas' },
        { word: 'GALO', category: 'Animal', hint: 'Macho da galinha' },
        { word: 'VACA', category: 'Animal', hint: 'Dá leite e faz muuu' },
        { word: 'PORCO', category: 'Animal', hint: 'Animal rosa que vive na lama' },
        { word: 'PATO', category: 'Animal', hint: 'Ave aquática que faz quack' },
        { word: 'URSO', category: 'Animal', hint: 'Animal grande e peludo' },
        { word: 'LOBO', category: 'Animal', hint: 'Parente selvagem do cão' },
        // Cores
        { word: 'AZUL', category: 'Cor', hint: 'Cor do céu' },
        { word: 'ROSA', category: 'Cor', hint: 'Cor feminina clássica' },
        { word: 'VERDE', category: 'Cor', hint: 'Cor das plantas' },
        { word: 'ROXO', category: 'Cor', hint: 'Mistura de azul e vermelho' },
        { word: 'PRETO', category: 'Cor', hint: 'Ausência de luz' },
        { word: 'BRANCO', category: 'Cor', hint: 'Cor da neve' },
        { word: 'AMARELO', category: 'Cor', hint: 'Cor do sol' },
        // Objetos
        { word: 'MESA', category: 'Objeto', hint: 'Móvel para comer' },
        { word: 'CAMA', category: 'Objeto', hint: 'Onde dormimos' },
        { word: 'LIVRO', category: 'Objeto', hint: 'Tem páginas para ler' },
        { word: 'BOLA', category: 'Objeto', hint: 'Redonda para jogar' },
        { word: 'CASA', category: 'Objeto', hint: 'Onde moramos' },
        { word: 'CARRO', category: 'Objeto', hint: 'Veículo de quatro rodas' },
        { word: 'PORTA', category: 'Objeto', hint: 'Entrada da casa' },
        // Frutas
        { word: 'MACA', category: 'Fruta', hint: 'Fruta vermelha ou verde' },
        { word: 'UVA', category: 'Fruta', hint: 'Fruta pequena em cacho' },
        { word: 'PERA', category: 'Fruta', hint: 'Fruta em formato de sino' },
        { word: 'LIMAO', category: 'Fruta', hint: 'Fruta cítrica amarela' },
        // Corpo
        { word: 'MAO', category: 'Corpo', hint: 'Usamos para pegar coisas' },
        { word: 'PE', category: 'Corpo', hint: 'Usamos para andar' },
        { word: 'OLHO', category: 'Corpo', hint: 'Órgão da visão' },
        { word: 'BOCA', category: 'Corpo', hint: 'Usamos para falar e comer' }
    ],
    medium: [
        // Família
        { word: 'SOBRINHO', category: 'Membro Da Família', hint: 'Filho do irmão' },
        { word: 'SOBRINHA', category: 'Membro Da Família', hint: 'Filha do irmão' },
        { word: 'PADRASTO', category: 'Membro Da Família', hint: 'Novo marido da mãe' },
        { word: 'MADRASTA', category: 'Membro Da Família', hint: 'Nova esposa do pai' },
        { word: 'CUNHADO', category: 'Membro Da Família', hint: 'Marido da irmã' },
        { word: 'CUNHADA', category: 'Membro Da Família', hint: 'Esposa do irmão' },
        { word: 'GENRO', category: 'Membro Da Família', hint: 'Marido da filha' },
        { word: 'NORA', category: 'Membro Da Família', hint: 'Esposa do filho' },
        { word: 'SOGRO', category: 'Membro Da Família', hint: 'Pai do cônjuge' },
        { word: 'SOGRA', category: 'Membro Da Família', hint: 'Mãe do cônjuge' },
        // Animais
        { word: 'ELEFANTE', category: 'Animal', hint: 'Maior mamífero terrestre' },
        { word: 'GIRAFA', category: 'Animal', hint: 'Animal mais alto do mundo' },
        { word: 'MACACO', category: 'Animal', hint: 'Primata que gosta de banana' },
        { word: 'CAVALO', category: 'Animal', hint: 'Animal usado para cavalgar' },
        { word: 'GALINHA', category: 'Animal', hint: 'Ave que bota ovos' },
        { word: 'COELHO', category: 'Animal', hint: 'Animal que pula e come cenoura' },
        { word: 'TIGRE', category: 'Animal', hint: 'Felino listrado e feroz' },
        { word: 'LEAO', category: 'Animal', hint: 'Rei da selva' },
        { word: 'ZEBRA', category: 'Animal', hint: 'Cavalo listrado da África' },
        // Profissões
        { word: 'MEDICO', category: 'Profissão', hint: 'Cuida da saúde das pessoas' },
        { word: 'PROFESSOR', category: 'Profissão', hint: 'Ensina na escola' },
        { word: 'POLICIAL', category: 'Profissão', hint: 'Mantém a ordem e segurança' },
        { word: 'BOMBEIRO', category: 'Profissão', hint: 'Apaga incêndios' },
        { word: 'DENTISTA', category: 'Profissão', hint: 'Cuida dos dentes' },
        { word: 'PADEIRO', category: 'Profissão', hint: 'Faz pães e bolos' },
        { word: 'PINTOR', category: 'Profissão', hint: 'Pinta paredes ou quadros' },
        // Alimentos
        { word: 'BANANA', category: 'Alimento', hint: 'Fruta amarela e doce' },
        { word: 'MACARRAO', category: 'Alimento', hint: 'Massa italiana' },
        { word: 'CHOCOLATE', category: 'Alimento', hint: 'Doce feito de cacau' },
        { word: 'PIZZA', category: 'Alimento', hint: 'Comida italiana redonda' },
        { word: 'HAMBURGUER', category: 'Alimento', hint: 'Sanduíche com carne' },
        { word: 'SORVETE', category: 'Alimento', hint: 'Doce gelado' },
        { word: 'BISCOITO', category: 'Alimento', hint: 'Doce crocante' },
        // Países
        { word: 'BRASIL', category: 'País', hint: 'País onde falamos português' },
        { word: 'FRANCA', category: 'País', hint: 'País da Torre Eiffel' },
        { word: 'ITALIA', category: 'País', hint: 'País em formato de bota' },
        { word: 'JAPAO', category: 'País', hint: 'País do sol nascente' },
        // Instrumentos
        { word: 'VIOLAO', category: 'Instrumento', hint: 'Instrumento de cordas' },
        { word: 'PIANO', category: 'Instrumento', hint: 'Instrumento de teclas' },
        { word: 'BATERIA', category: 'Instrumento', hint: 'Conjunto de tambores' },
        { word: 'FLAUTA', category: 'Instrumento', hint: 'Instrumento de sopro' }
    ],
    hard: [
        // Família
        { word: 'BISAVO', category: 'Membro Da Família', hint: 'Avô do avô' },
        { word: 'BISAVOA', category: 'Membro Da Família', hint: 'Avó da avó' },
        { word: 'TATARANETO', category: 'Membro Da Família', hint: 'Neto do bisneto' },
        { word: 'TATARANETA', category: 'Membro Da Família', hint: 'Neta da bisneta' },
        { word: 'ENTEADO', category: 'Membro Da Família', hint: 'Filho do cônjuge' },
        { word: 'ENTEADA', category: 'Membro Da Família', hint: 'Filha do cônjuge' },
        { word: 'CONCUNHADO', category: 'Membro Da Família', hint: 'Cunhado do cônjuge' },
        { word: 'CONCUNHADA', category: 'Membro Da Família', hint: 'Cunhada do cônjuge' },
        // Animais Exóticos
        { word: 'RINOCERONTE', category: 'Animal', hint: 'Animal com chifre no nariz' },
        { word: 'HIPOPOTAMO', category: 'Animal', hint: 'Mamífero aquático africano' },
        { word: 'ORNITORRINCO', category: 'Animal', hint: 'Mamífero que bota ovos' },
        { word: 'MORCEGO', category: 'Animal', hint: 'Mamífero voador noturno' },
        { word: 'TUBARAO', category: 'Animal', hint: 'Predador dos oceanos' },
        { word: 'CAMALEAO', category: 'Animal', hint: 'Réptil que muda de cor' },
        { word: 'PINGUIM', category: 'Animal', hint: 'Ave que não voa mas nada' },
        { word: 'CROCODILO', category: 'Animal', hint: 'Réptil aquático perigoso' },
        { word: 'FLAMINGO', category: 'Animal', hint: 'Ave rosa de uma perna só' },
        // Profissões Complexas
        { word: 'ENGENHEIRO', category: 'Profissão', hint: 'Projeta construções' },
        { word: 'ARQUITETO', category: 'Profissão', hint: 'Desenha casas e prédios' },
        { word: 'VETERINARIO', category: 'Profissão', hint: 'Médico de animais' },
        { word: 'ASTRONAUTA', category: 'Profissão', hint: 'Viaja para o espaço' },
        { word: 'NEUROLOGISTA', category: 'Profissão', hint: 'Médico do cérebro' },
        { word: 'PALEONTÓLOGO', category: 'Profissão', hint: 'Estuda fósseis' },
        { word: 'METEOROLOGISTA', category: 'Profissão', hint: 'Prevê o tempo' },
        // Tecnologia
        { word: 'COMPUTADOR', category: 'Tecnologia', hint: 'Máquina para processar dados' },
        { word: 'SMARTPHONE', category: 'Tecnologia', hint: 'Telefone inteligente' },
        { word: 'INTERNET', category: 'Tecnologia', hint: 'Rede mundial de computadores' },
        { word: 'INTELIGENCIA', category: 'Tecnologia', hint: 'IA que simula pensamento' },
        { word: 'HOLOGRAFIA', category: 'Tecnologia', hint: 'Imagem tridimensional' },
        { word: 'NANOTECNOLOGIA', category: 'Tecnologia', hint: 'Tecnologia microscópica' },
        // Esportes
        { word: 'BASQUETEBOL', category: 'Esporte', hint: 'Jogo com cesta alta' },
        { word: 'VOLEIBOL', category: 'Esporte', hint: 'Jogo com rede no meio' },
        { word: 'BADMINTON', category: 'Esporte', hint: 'Jogo com peteca e raquete' },
        { word: 'TAEKWONDO', category: 'Esporte', hint: 'Arte marcial coreana' },
        { word: 'ESGRIMA', category: 'Esporte', hint: 'Luta com espadas' },
        // Ciências
        { word: 'ASTRONOMIA', category: 'Ciência', hint: 'Estudo dos astros' },
        { word: 'BIOLOGIA', category: 'Ciência', hint: 'Estudo da vida' },
        { word: 'QUIMICA', category: 'Ciência', hint: 'Estudo dos elementos' },
        { word: 'ARQUEOLOGIA', category: 'Ciência', hint: 'Estudo de civilizações antigas' },
        { word: 'PSICOLOGIA', category: 'Ciência', hint: 'Estudo da mente humana' },
        // Geografia
        { word: 'CONTINENTE', category: 'Geografia', hint: 'Grande massa de terra' },
        { word: 'ARQUIPELAGO', category: 'Geografia', hint: 'Conjunto de ilhas' },
        { word: 'PENINSULA', category: 'Geografia', hint: 'Terra cercada de água' },
        { word: 'CORDILHEIRA', category: 'Geografia', hint: 'Cadeia de montanhas' }
    ]
};

// Sistema de pontuação
const POINTS_SYSTEM = {
    initial: 100,
    correct_letter: 5,
    wrong_letter: -2,
    word_complete: 20,
    hint_costs: {
        reveal_letter: 10,
        remove_wrong: 15,
        show_hint: 20
    }
};

// Classe principal do jogo
class HangmanGame {
    constructor() {
        this.currentWord = '';
        this.currentCategory = '';
        this.currentHint = '';
        this.guessedLetters = [];
        this.wrongGuesses = 0;
        this.maxWrongGuesses = 6;
        this.gameActive = false;
        this.points = POINTS_SYSTEM.initial;
        this.currentLevel = 'easy';
        
        // Cronômetro
        this.startTime = null;
        this.timerInterval = null;
        this.gameTime = 0;
        this.isPaused = false;
        this.pausedTime = 0;
        
        this.initializeUI();
        this.setupEventListeners();
    }
    
    initializeUI() {
        // Mostrar tela de seleção de níveis inicialmente
        this.showLevelSelection();
        this.updatePointsDisplay();
    }
    
    setupEventListeners() {
        // Botões de seleção de nível
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const level = e.currentTarget.dataset.level;
                this.selectLevel(level);
            });
        });
        
        // Botão voltar para níveis
        const backBtn = document.getElementById('backToLevels');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.showLevelSelection();
            });
        }
        
        // Teclado virtual
        const keyboard = document.getElementById('keyboard');
        if (keyboard) {
            keyboard.addEventListener('click', (e) => {
                if (e.target.classList.contains('key')) {
                    const letter = e.target.dataset.letter;
                    this.guessLetter(letter, e.target);
                }
            });
        }
        
        // Botões de dica
        document.getElementById('hintBtn1')?.addEventListener('click', () => this.useHint1());
        document.getElementById('hintBtn2')?.addEventListener('click', () => this.useHint2());
        document.getElementById('hintBtn3')?.addEventListener('click', () => this.useHint3());
        
        // Botão jogar novamente
        document.getElementById('playAgainBtn')?.addEventListener('click', () => {
            this.hideGameOverModal();
            this.startNewGame();
        });
        
        // Modal de aviso - botões de fechar
        document.getElementById('warningCloseBtn')?.addEventListener('click', () => {
            this.hideWarningModal();
        });
        document.getElementById('warningOkBtn')?.addEventListener('click', () => {
            this.hideWarningModal();
        });
    }
    
    selectLevel(level) {
        this.currentLevel = level;
        this.showGameArea();
        this.startNewGame();
    }
    
    showLevelSelection() {
        document.getElementById('levelSelection').style.display = 'block';
        document.getElementById('gameHeader').style.display = 'none';
        document.getElementById('gameArea').style.display = 'none';
        this.gameActive = false;
    }
    
    showGameArea() {
        document.getElementById('levelSelection').style.display = 'none';
        document.getElementById('gameHeader').style.display = 'flex';
        document.getElementById('gameArea').style.display = 'block';
        
        // Atualizar display do nível atual
        const levelNames = { easy: 'Fácil', medium: 'Médio', hard: 'Difícil' };
        document.getElementById('currentLevel').textContent = levelNames[this.currentLevel];
    }
    
    startNewGame() {
        // Selecionar palavra aleatória do nível atual
        const words = WORDS_DATABASE[this.currentLevel];
        const randomIndex = Math.floor(Math.random() * words.length);
        const selectedWord = words[randomIndex];
        
        this.currentWord = selectedWord.word;
        this.currentCategory = selectedWord.category;
        this.currentHint = selectedWord.hint;
        
        // Reset do jogo
        this.guessedLetters = [];
        this.wrongGuesses = 0;
        this.gameActive = true;
        
        // Reset e iniciar cronômetro
        this.startTimer();
        
        // Reset da interface
        this.resetKeyboard();
        this.resetHangman();
        this.updateCategoryDisplay();
        this.updateWordDisplay();
        this.updatePointsDisplay();
    }
    
    guessLetter(letter, keyElement) {
        if (!this.gameActive || this.guessedLetters.includes(letter)) {
            return;
        }
        
        this.guessedLetters.push(letter);
        keyElement.disabled = true;
        
        if (this.currentWord.includes(letter)) {
            // Letra correta
            keyElement.classList.add('correct');
            this.addPoints(POINTS_SYSTEM.correct_letter);
            
            if (this.isWordComplete()) {
                this.winGame();
            }
        } else {
            // Letra incorreta
            keyElement.classList.add('incorrect');
            this.wrongGuesses++;
            this.subtractPoints(POINTS_SYSTEM.wrong_letter);
            this.drawHangmanPart();
            
            if (this.wrongGuesses >= this.maxWrongGuesses) {
                this.loseGame();
            }
        }
        
        this.updateWordDisplay();
        this.updatePointsDisplay();
    }
    
    updateCategoryDisplay() {
        const categoryElement = document.getElementById('categoryHint');
        if (categoryElement) {
            categoryElement.textContent = this.currentCategory;
        }
    }
    
    updateWordDisplay() {
        const wordDisplay = document.getElementById('wordDisplay');
        if (wordDisplay) {
            wordDisplay.innerHTML = '';
            for (let letter of this.currentWord) {
                const letterSpace = document.createElement('div');
                letterSpace.className = 'letter-space';
                if (this.guessedLetters.includes(letter)) {
                    letterSpace.textContent = letter;
                } else {
                    letterSpace.textContent = '';
                }
                wordDisplay.appendChild(letterSpace);
            }
        }
    }
    
    updatePointsDisplay() {
        const pointsElement = document.getElementById('points');
        if (pointsElement) {
            pointsElement.textContent = this.points;
        }
        document.getElementById('gamePoints').textContent = this.points;
        document.getElementById('gamePointsDesktop').textContent = this.points;
    }
    
    addPoints(amount) {
        this.points += amount;
        if (this.points < 0) this.points = 0;
    }
    
    subtractPoints(amount) {
        this.points -= amount;
        if (this.points < 0) this.points = 0;
    }
    
    isWordComplete() {
        return this.currentWord.split('').every(letter => this.guessedLetters.includes(letter));
    }
    
    drawHangmanPart() {
        const parts = ['head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];
        if (this.wrongGuesses <= parts.length) {
            const part = document.querySelector(`.hangman-part.${parts[this.wrongGuesses - 1]}`);
            if (part) {
                part.style.display = 'block';
            }
        }
    }
    
    useHint1() {
        // Revelar uma letra aleatória
        if (this.points < POINTS_SYSTEM.hint_costs.reveal_letter) {
            this.showWarningModal('Pontos insuficientes para revelar uma letra!');
            return;
        }
        
        const unguessedLetters = this.currentWord.split('').filter(letter => !this.guessedLetters.includes(letter));
        if (unguessedLetters.length > 0) {
            const randomLetter = unguessedLetters[Math.floor(Math.random() * unguessedLetters.length)];
            const keyElement = document.querySelector(`[data-letter="${randomLetter}"]`);
            
            this.subtractPoints(POINTS_SYSTEM.hint_costs.reveal_letter);
            this.guessLetter(randomLetter, keyElement);
        }
    }
    
    useHint2() {
        // Pausar/Despausar o timer
        if (!this.gameActive) {
            return;
        }
        
        const hintBtn2 = document.getElementById('hintBtn2');
        const hintIcon = hintBtn2.querySelector('.hint-icon');
        const hintCost = hintBtn2.querySelector('.hint-cost');
        
        if (this.isPaused) {
            // Despausar
            this.resumeTimer();
            hintIcon.textContent = '⏸️';
            hintCost.textContent = 'Pausar';
            this.isPaused = false;
        } else {
            // Pausar
            this.pauseTimer();
            hintIcon.textContent = '▶️';
            hintCost.textContent = 'Continuar';
            this.isPaused = true;
        }
    }
    
    useHint3() {
        // Mostrar dica da palavra
        if (this.points < POINTS_SYSTEM.hint_costs.show_hint) {
            this.showWarningModal('Pontos insuficientes para mostrar a dica!');
            return;
        }
        
        // Mostrar dica em modal personalizado
        const modal = document.getElementById('insufficientPointsModal');
        const modalContent = modal.querySelector('.modal-content');
        modalContent.classList.remove('warning-modal');
        modalContent.classList.add('hint-modal');
        
        const messageElement = modal.querySelector('p');
        if (messageElement) {
            messageElement.textContent = `${this.currentHint}`;
        }
        
        const titleElement = modal.querySelector('h2');
        if (titleElement) {
            titleElement.textContent = '💡 Dica da Palavra';
        }
        
        if (modal) {
            modal.style.display = 'flex';
        }
        this.subtractPoints(POINTS_SYSTEM.hint_costs.show_hint);
        this.updatePointsDisplay();
    }
    
    winGame() {
        this.gameActive = false;
        this.stopTimer();
        this.addPoints(POINTS_SYSTEM.word_complete);
        this.updatePointsDisplay();
        
        setTimeout(() => {
            this.showGameOverModal('Parabéns!', 'Você acertou a palavra!', true);
        }, 500);
    }
    
    loseGame() {
        this.gameActive = false;
        this.stopTimer();
        
        setTimeout(() => {
            this.showGameOverModal('Game Over!', 'Você perdeu! Tente novamente.', false);
        }, 500);
    }
    
    showGameOverModal(title, message, won) {
        document.getElementById('gameOverTitle').textContent = title;
        document.getElementById('gameOverMessage').textContent = message;
        document.getElementById('correctWord').textContent = this.currentWord;
        document.getElementById('finalScore').textContent = this.points;
        document.getElementById('finalTime').textContent = this.formatTime(this.gameTime);
        document.getElementById('gameOverModal').style.display = 'flex';
    }
    
    hideGameOverModal() {
        document.getElementById('gameOverModal').style.display = 'none';
    }
    
    showWarningModal(message = 'Pontos insuficientes!') {
        const modal = document.getElementById('insufficientPointsModal');
        const modalContent = modal.querySelector('.modal-content');
        modalContent.classList.remove('hint-modal');
        modalContent.classList.add('warning-modal');
        
        const messageElement = modal.querySelector('p');
        if (messageElement) {
            messageElement.textContent = message;
        }
        
        const titleElement = modal.querySelector('h2');
        if (titleElement) {
            titleElement.textContent = '⚠️ Aviso';
        }
        
        if (modal) {
            modal.style.display = 'flex';
        }
    }
    
    hideWarningModal() {
        const modal = document.getElementById('insufficientPointsModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
    
    // Métodos do cronômetro
    startTimer() {
        this.startTime = Date.now();
        this.gameTime = 0;
        this.updateTimerDisplay();
        
        this.timerInterval = setInterval(() => {
            this.updateTimer();
        }, 1000);
    }
    
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    
    updateTimer() {
        if (this.startTime && this.gameActive && !this.isPaused) {
            this.gameTime = Math.floor((Date.now() - this.startTime - this.pausedTime) / 1000);
            this.updateTimerDisplay();
        }
    }
    
    pauseTimer() {
        if (!this.isPaused) {
            this.pauseStartTime = Date.now();
        }
    }
    
    resumeTimer() {
        if (this.isPaused && this.pauseStartTime) {
            this.pausedTime += Date.now() - this.pauseStartTime;
            this.pauseStartTime = null;
        }
    }
    
    updateTimerDisplay() {
        const timerElement = document.getElementById('gameTimer');
        if (timerElement) {
            timerElement.textContent = this.formatTime(this.gameTime);
        }
    }
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    resetKeyboard() {
        document.querySelectorAll('.key').forEach(key => {
            key.disabled = false;
            key.classList.remove('correct', 'incorrect', 'hint-disabled');
        });
    }
    
    resetHangman() {
        document.querySelectorAll('.hangman-part').forEach(part => {
            part.style.display = 'none';
        });
    }
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    new HangmanGame();
});