# RM Ambiental — Site redesenhado

Versão moderna, responsiva (mobile + desktop) e instalável (PWA) do site da **RM Ambiental**, redesenhada a partir do site original em Wix (`rmambientalbrasil.com.br`).

Construído em **HTML, CSS e JavaScript puro** — sem build, sem dependências — para rodar direto no **GitHub Pages**.

## ✨ Destaques

- **Navegação diferenciada**
  - **Command Palette** (`⌘K` / `Ctrl+K`) para buscar serviços, seções e ações.
  - **Menu fullscreen** com animação de revelação (clip-path circular).
  - **Dots de navegação** lateral com scroll-spy.
  - Barra de progresso de leitura.
- **Efeitos e movimento**
  - Hero com **canvas de partículas** interativo (rede que reage ao mouse).
  - Reveal on scroll, contadores animados, cursor customizado magnético, cards com tilt 3D e spotlight.
  - Fundo com aurora/gradiente, grid e textura de ruído.
- **Funcionalidade única: Calculadora de Pegada de Carbono** — estima tCO₂e anual e equivalências (árvores, carros).
- **Wizard de contato** em 3 passos que monta a mensagem e abre o **WhatsApp**.
- **Tema claro/escuro** com persistência.
- **PWA**: instalável no celular/desktop e com cache offline (service worker).
- **Acessível e SEO-friendly**: HTML semântico, meta tags, Open Graph, `robots.txt`, página `404`.

## 🗂 Estrutura

```
.
├── index.html              # Página principal (todas as seções)
├── 404.html
├── css/style.css           # Design system completo
├── js/
│   ├── data.js             # Serviços + dados de contato  ← EDITE AQUI
│   ├── main.js             # Navegação, drawer, wizard, command palette
│   ├── animations.js       # Reveal, contadores, canvas, tilt
│   └── calculator.js       # Calculadora de carbono
├── assets/                 # Logo e favicon (SVG)
├── manifest.webmanifest    # PWA
├── sw.js                   # Service worker
└── .github/workflows/deploy.yml  # Deploy automático no GitHub Pages
```

## ✏️ Personalização rápida

Abra **`js/data.js`** e preencha os dados reais no objeto `CONTACT`:

```js
const CONTACT = {
  whatsapp: "5562999999999",          // DDI + DDD + número (somente dígitos)
  email: "contato@rmambiental.com.br",
  instagram: "https://instagram.com/...",
  linkedin: "https://linkedin.com/company/...",
};
```

Os **serviços** (títulos, descrições, itens, tags) também ficam em `js/data.js` no array `SERVICES`.

## 🚀 Deploy no GitHub Pages

O workflow `.github/workflows/deploy.yml` publica automaticamente a cada push.
Ele usa `actions/configure-pages` com `enablement: true`, que **tenta habilitar o Pages sozinho**.

Se o site não subir na primeira vez, habilite manualmente:

1. Vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Rode o workflow novamente (aba **Actions → Deploy site → Run workflow**) ou faça um push.

A URL publicada fica em **Settings → Pages** e também no resumo da execução do workflow
(normalmente `https://<usuário>.github.io/<repositório>/`).

> Observação: o Pages costuma publicar a partir do branch padrão. Se o deploy ficar
> restrito, faça o merge deste branch para o branch padrão (ou ajuste o
> *Deployment branch* do environment `github-pages` em Settings → Environments).

## 🧪 Rodar localmente

Qualquer servidor estático serve:

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

---

Feito para ser leve, rápido e fácil de manter.
