# 💕 Contador do Amor

Um lindo aplicativo de contagem regressiva romântica para namorados e casais apaixonados!

## ✨ Funcionalidades

- ⏰ Contador regressivo até uma data especial
- 💝 Mensagens românticas que nunca se repetem
- 🌸 Interface linda com animações suaves
- 🇧🇷 Horário sempre em horário de Brasília (BRT/BRST)
- 💖 Corações flutuantes animados
- 📱 Responsivo para mobile e desktop

## 🚀 Como usar

### Instalação

```bash
npm install
```

### Configuração

1. Configure a data do evento especial no arquivo `.env`:

```env
VITE_TARGET_DATE=2025-12-31T23:59:59
```

O formato é: `YYYY-MM-DDTHH:mm:ss` (ano-mês-dia + hora em formato 24h)

Exemplos:
- `2025-06-15T18:30:00` = 15/06/2025 às 18:30
- `2025-12-25T00:00:00` = 25/12/2025 à meia-noite

### Executar

```bash
npm run dev
```

Abra o navegador em http://localhost:5173

### Build para produção

```bash
npm run build
```

## 💌 Personalização

### Adicionar mais mensagens românticas

Edite o arquivo `src/data/messages.js` e adicione novas mensagens ao array `romanticMessages`.

### Mudar cores

Edite `tailwind.config.js` para personalizar as cores do tema.

## 🛠️ Tecnologias

- React + Vite
- Tailwind CSS
- Framer Motion
- date-fns
- React Icons

---

Feito com 💖
