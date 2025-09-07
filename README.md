# 🎯 Jogo da Forca

Um jogo da forca moderno e responsivo desenvolvido com HTML, CSS e JavaScript vanilla. Desafie seu vocabulário com três níveis de dificuldade e um sistema de pontuação dinâmico!

## 📸 Screenshots

### Tela Inicial
![Tela Inicial](screenshots/home-screen.png)
*Tela inicial com design moderno e animações suaves*

### Seleção de Níveis
![Seleção de Níveis](screenshots/level-selection.png)
*Escolha entre três níveis de dificuldade*

### Gameplay
![Gameplay](screenshots/gameplay.png)
*Interface do jogo com timer, pontuação e dicas*

### Versão Mobile
![Mobile](screenshots/mobile-version.png)
*Layout totalmente responsivo para dispositivos móveis*

## ✨ Funcionalidades

### 🎮 Mecânicas do Jogo
- **Três níveis de dificuldade**: Fácil (4-6 letras), Médio (7-9 letras), Difícil (10+ letras)
- **Banco de palavras extenso**: Mais de 200 palavras organizadas por categorias
- **Categorias temáticas**: Família, animais, cores, objetos, frutas, profissões, comidas, países, tecnologia, esportes, ciências e geografia
- **Sistema de vidas**: 6 tentativas antes de perder o jogo
- **Feedback visual**: Animações para acertos e erros

### ⏱️ Sistema de Timer
- **Cronômetro em tempo real**: Acompanhe seu tempo de jogo
- **Função pausar/despausar**: Pause o jogo quando necessário
- **Exibição formatada**: Timer no formato MM:SS

### 🎯 Sistema de Pontuação
- **Pontuação inicial**: 100 pontos
- **Letra correta**: +5 pontos
- **Letra errada**: -2 pontos
- **Palavra descoberta**: +20 pontos de bônus
- **Penalidades por dicas**: Varia de -10 a -20 pontos

### 💡 Sistema de Dicas
1. **Revelar Letra** (🔍): Revela uma letra aleatória da palavra (-10 pontos)
2. **Pausar Timer** (⏸️): Pausa/despausa o cronômetro
3. **Mostrar Dica** (💡): Exibe a categoria da palavra (-20 pontos)

### 📱 Design Responsivo
- **Layout adaptativo**: Funciona perfeitamente em desktop, tablet e mobile
- **Breakpoints otimizados**: 
  - Desktop Grande (1200px+)
  - Desktop Médio (992px - 1199px)
  - Tablet Landscape (768px - 991px)
  - Tablet Portrait (576px - 767px)
  - Mobile Large (408px - 575px)
  - Mobile Small (até 407px)
- **Interface touch-friendly**: Botões otimizados para toque

### 🎨 Interface Visual
- **Tema escuro moderno**: Design elegante com cores contrastantes
- **Animações suaves**: Transições e efeitos visuais polidos
- **Feedback visual**: Indicadores claros para acertos, erros e estados do jogo
- **Modais informativos**: Telas de fim de jogo e avisos

## 🚀 Como Jogar

1. **Acesse o jogo**: Abra o arquivo `index.html` no seu navegador
2. **Escolha o nível**: Selecione entre Fácil, Médio ou Difícil
3. **Adivinhe a palavra**: Clique nas letras do teclado virtual
4. **Use as dicas**: Utilize as dicas disponíveis quando necessário
5. **Vença o jogo**: Descubra a palavra antes que o boneco seja completamente desenhado!

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: 
  - Flexbox e Grid Layout
  - Media Queries para responsividade
  - Animações e transições CSS
  - Gradientes e efeitos visuais
- **JavaScript ES6+**:
  - Classes e módulos
  - Event Listeners
  - Manipulação do DOM
  - LocalStorage (futuras implementações)

## 📁 Estrutura do Projeto

```
jogo-da-forca/
├── index.html          # Página inicial
├── game.html           # Página do jogo
├── home.css           # Estilos da página inicial
├── game.css           # Estilos da página do jogo
├── home.js            # Lógica da página inicial
├── game.js            # Lógica principal do jogo
├── logo sem texto.png # Logo do projeto
└── README.md          # Documentação
```

## 🎯 Características Técnicas

### Performance
- **Código otimizado**: JavaScript vanilla para máxima performance
- **Sem dependências**: Não requer bibliotecas externas
- **Carregamento rápido**: Assets mínimos e otimizados

### Acessibilidade
- **Navegação por teclado**: Suporte completo para navegação via teclado
- **Contraste adequado**: Cores que atendem padrões de acessibilidade
- **Semântica HTML**: Estrutura acessível para leitores de tela

### Compatibilidade
- **Navegadores modernos**: Chrome, Firefox, Safari, Edge
- **Dispositivos móveis**: iOS e Android
- **Tablets**: Otimizado para tablets em orientação portrait e landscape

## 🔧 Instalação e Execução

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/jogo-da-forca.git
   ```

2. **Navegue até o diretório**:
   ```bash
   cd jogo-da-forca
   ```

3. **Abra no navegador**:
   - Abra o arquivo `index.html` diretamente no navegador
   - Ou use um servidor local:
     ```bash
     # Com Python
     python -m http.server 8000
     
     # Com Node.js
     npx serve .
     ```

## 🎮 Regras do Jogo

- Você tem **6 tentativas** antes de perder
- Cada **letra correta** adiciona pontos
- Cada **letra errada** remove pontos e desenha uma parte do boneco
- **Dicas custam pontos** mas podem ajudar em momentos difíceis
- **Vença** descobrindo a palavra completa antes que o desenho seja finalizado

## 🏆 Sistema de Pontuação Detalhado

| Ação | Pontos |
|------|--------|
| Início do jogo | +100 |
| Letra correta | +5 |
| Letra incorreta | -2 |
| Palavra completa | +20 |
| Dica: Revelar letra | -10 |
| Dica: Mostrar categoria | -20 |
| Dica: Pausar timer | Gratuito |

## 🔮 Futuras Implementações

- [ ] Sistema de ranking local
- [ ] Modo multiplayer
- [ ] Mais categorias de palavras
- [ ] Sistema de conquistas
- [ ] Temas personalizáveis
- [ ] Estatísticas de jogo
- [ ] Modo offline completo

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

**Code by Stefanski**

---

⭐ Se você gostou do projeto, não esqueça de dar uma estrela no repositório!

🎯 **Divirta-se jogando e testando seu vocabulário!**