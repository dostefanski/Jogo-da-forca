// ==========================================================================
//   INICIALIZAÇÃO DA PÁGINA INICIAL
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
    initializeModal();
});



// ==========================================================================
//   BOTÕES E NAVEGAÇÃO
// ==========================================================================

function initializeButtons() {
    const playButton = document.getElementById('playBtn');
    const howToPlayButton = document.getElementById('howToPlayBtn');
    
    // Verificar se os elementos existem antes de adicionar event listeners
    if (!playButton || !howToPlayButton) {
        console.error('Botões não encontrados:', { playButton, howToPlayButton });
        return;
    }
    
    // Botão Jogar - navegar para o jogo
    playButton.addEventListener('click', function() {
        // Adicionar efeito de clique
        this.style.transform = 'translateY(-2px)';
        
        setTimeout(() => {
            // Navegar para a página do jogo
            window.location.href = 'game.html';
        }, 200);
    });
    
    // Botão Como Jogar - abrir modal
    howToPlayButton.addEventListener('click', function() {
        openHelpModal();
    });
    
    // Efeitos sonoros simulados (vibração visual)
    playButton.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(-2px) scale(0.98)';
    });
    
    playButton.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-5px) scale(1)';
    });
    
    howToPlayButton.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0) scale(0.98)';
    });
    
    howToPlayButton.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px) scale(1)';
    });
}

// ==========================================================================
//   MODAL DE AJUDA
// ==========================================================================

function initializeModal() {
    const modal = document.getElementById('howToPlayModal');
    const closeBtn = document.querySelector('.close-btn');
    
    // Verificar se os elementos existem
    if (!modal || !closeBtn) {
        console.error('Elementos do modal não encontrados:', { modal, closeBtn });
        return;
    }
    
    // Fechar modal ao clicar no X
    closeBtn.addEventListener('click', function() {
        closeHelpModal();
    });
    
    // Fechar modal ao clicar fora dele
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeHelpModal();
        }
    });
    
    // Fechar modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeHelpModal();
        }
    });
}

function openHelpModal() {
    const modal = document.getElementById('howToPlayModal');
    if (!modal) {
        console.error('Modal não encontrado');
        return;
    }
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    
    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
    
    // Focar no modal para acessibilidade
    modal.focus();
}

function closeHelpModal() {
    const modal = document.getElementById('howToPlayModal');
    if (!modal) {
        console.error('Modal não encontrado');
        return;
    }
    
    // Adicionar animação de saída
    modal.style.animation = 'modalSlideOut 0.3s ease-in-out';
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.style.display = 'none';
        modal.style.animation = '';
        
        // Restaurar scroll do body
        document.body.style.overflow = 'auto';
    }, 300);
}

// ==========================================================================
//   ANIMAÇÕES ADICIONAIS
// ==========================================================================

// Adicionar animação de entrada suave para os elementos
function addEntranceAnimations() {
    const elements = document.querySelectorAll('.game-title, .brain-icon, .buttons-container');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Executar animações de entrada após o carregamento
window.addEventListener('load', function() {
    setTimeout(addEntranceAnimations, 100);
});

// ==========================================================================
//   EFEITOS VISUAIS ADICIONAIS
// ==========================================================================

// Efeito de hover no quadro-negro
function addChalkboardHoverEffect() {
    const chalkboard = document.querySelector('.chalkboard');
    if (!chalkboard) {
        return;
    }

    chalkboard.addEventListener('mouseenter', () => {
        chalkboard.style.transform = 'scale(1.02)';
        chalkboard.style.boxShadow = '0 0 0 4px #654321, 0 15px 40px rgba(0, 0, 0, 0.4), inset 0 0 50px rgba(0, 0, 0, 0.2)';
    });

    chalkboard.addEventListener('mouseleave', () => {
        chalkboard.style.transform = 'scale(1)';
        chalkboard.style.boxShadow = '0 0 0 4px #654321, 0 10px 30px rgba(0, 0, 0, 0.3), inset 0 0 50px rgba(0, 0, 0, 0.2)';
    });
}

// Inicializar efeitos adicionais
document.addEventListener('DOMContentLoaded', function() {
    addChalkboardHoverEffect();
});

// ==========================================================================
//   RESPONSIVIDADE E OTIMIZAÇÕES
// ==========================================================================



// ==========================================================================
//   ANIMAÇÃO CSS ADICIONAL PARA MODAL
// ==========================================================================

// Adicionar keyframe para animação de saída do modal
const style = document.createElement('style');
style.textContent = `
    @keyframes modalSlideOut {
        0% {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
        100% {
            transform: scale(0.7) translateY(-50px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);