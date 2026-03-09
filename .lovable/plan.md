
## Aplicação: Lista de Lugares

### Visão Geral
Aplicação minimalista para gerenciar lugares desejados e visitados, com dados salvos no localStorage.

### Páginas e Layout
- **Layout principal** com navegação por abas: "Lugares que desejo ir" e "Lugares que já fui"
- Design clean com fundo branco, tipografia moderna, cards com bordas suaves

### Funcionalidades

#### Lugares que desejo ir
- Cards com: nome, categoria (restaurante/experiência/ar livre), localização, link do Instagram
- Botão "Já fui!" que move o lugar para a aba "Já fui" e solicita a nota
- Formulário para adicionar novos lugares

#### Lugares que já fui
- Cards com: nome, categoria, localização, link do Instagram, nota de 1-5 estrelas
- Mapa embutido do Google Maps (iframe sem API key) mostrando a localização
- Possibilidade de editar nota e excluir

#### Formulário de adição
- Modal/dialog para cadastrar lugar com campos: nome, categoria (select), endereço/localização, link do Instagram
- Ao mover de "desejo ir" → "já fui", abre um mini modal para dar a nota

### Mapa
- Embed do Google Maps via iframe usando o endereço digitado (sem necessidade de API key)

### Armazenamento
- Todos os dados persistidos no localStorage do navegador

### Filtros
- Filtro por categoria em ambas as abas
