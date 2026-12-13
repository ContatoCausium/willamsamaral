# Imagem de prévia e ícones

- `og.html` gera `public/og-willams.jpg` (1200×630): a imagem que aparece quando o link do site é colado no WhatsApp, Instagram, LinkedIn etc.
- `icone.html` gera `public/icone-512.png` e `public/apple-touch-icon.png` (180×180).

Para gerar de novo: edite o HTML, abra no Chrome sem interface com a janela no tamanho certo e salve o print. Na raiz do projeto, no PowerShell:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$PWD\og.png" "$PWD\fonte\og\og.html"
```

Depois converta `og.png` para JPG (qualidade ~88, abaixo de 300 KB) e troque `public/og-willams.jpg`.

O WhatsApp guarda a prévia de cada link por um tempo: conversas onde o link já foi enviado não mudam.
