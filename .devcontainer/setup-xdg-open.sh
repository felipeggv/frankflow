#!/bin/bash
# Setup xdg-open wrapper for devcontainer

# Cria um wrapper para xdg-open que funciona no VS Code
mkdir -p ~/bin

cat > ~/bin/xdg-open << 'EOF'
#!/bin/bash
# xdg-open wrapper for VS Code devcontainer

URL="$1"

# Se for uma URL, apenas imprime de forma clicável
if [[ "$URL" =~ ^https?:// ]]; then
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  🌐 Open this URL in your browser:"
    echo ""
    echo "     $URL"
    echo ""
    echo "  💡 Ctrl+Click on the URL to open in browser"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    exit 0
else
    # Se for um arquivo, abre no VS Code
    if command -v code &> /dev/null; then
        code "$URL"
    else
        echo "Cannot open: $URL"
        exit 1
    fi
fi
EOF

chmod +x ~/bin/xdg-open

# Adiciona ~/bin ao PATH se ainda não estiver
if ! grep -q 'export PATH="$HOME/bin:$PATH"' ~/.bashrc; then
    echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
fi

if ! grep -q 'export PATH="$HOME/bin:$PATH"' ~/.zshrc; then
    echo 'export PATH="$HOME/bin:$PATH"' >> ~/.zshrc
fi

echo "✅ xdg-open wrapper installed at ~/bin/xdg-open"
