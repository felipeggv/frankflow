#!/bin/bash

echo "🚀 Iniciando configuração do terminal..."

# Criar diretório de fontes
echo "📁 Criando diretório de fontes..."
mkdir -p ~/.local/share/fonts

# Instalar Zsh
echo "📦 Instalando Zsh..."
sudo apt update
sudo apt install -y zsh

# Fazer backup do .zshrc existente se houver
if [ -f ~/.zshrc ]; then
    mv ~/.zshrc ~/.zshrc.backup
fi

# Instalar Oh My Zsh
echo "🛠 Instalando Oh My Zsh..."
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended

# Instalar Powerlevel10k
echo "💎 Instalando tema Powerlevel10k..."
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k

# Instalar fontes MesloLGS NF
echo "🎨 Instalando fontes necessárias..."
curl -L https://github.com/romkatv/powerlevel10k-media/raw/master/MesloLGS%20NF%20Regular.ttf -o ~/.local/share/fonts/"MesloLGS NF Regular.ttf"
curl -L https://github.com/romkatv/powerlevel10k-media/raw/master/MesloLGS%20NF%20Bold.ttf -o ~/.local/share/fonts/"MesloLGS NF Bold.ttf"
curl -L https://github.com/romkatv/powerlevel10k-media/raw/master/MesloLGS%20NF%20Italic.ttf -o ~/.local/share/fonts/"MesloLGS NF Italic.ttf"
curl -L https://github.com/romkatv/powerlevel10k-media/raw/master/MesloLGS%20NF%20Bold%20Italic.ttf -o ~/.local/share/fonts/"MesloLGS NF Bold Italic.ttf"

# Atualizar cache de fontes
echo "🔄 Atualizando cache de fontes..."
fc-cache -f -v

# Instalar plugins
echo "🔌 Instalando plugins..."
git clone https://github.com/zsh-users/zsh-autosuggestions ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-autosuggestions
git clone https://github.com/zsh-users/zsh-syntax-highlighting.git ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-syntax-highlighting

# Configurar .zshrc
echo "⚙️ Configurando .zshrc..."
cat > ~/.zshrc << 'EOL'
# Enable Powerlevel10k instant prompt. Should stay close to the top of ~/.zshrc.
if [[ -r "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh" ]]; then
  source "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh"
fi

export ZSH="$HOME/.oh-my-zsh"

ZSH_THEME="powerlevel10k/powerlevel10k"

plugins=(
  git
  zsh-autosuggestions
  zsh-syntax-highlighting
)

# Configurações do histórico
HISTSIZE=10000
SAVEHIST=10000
HISTFILE=~/.zsh_history

# Configurações de autocompletar
zstyle ':completion:*' menu select
zstyle ':completion:*' matcher-list 'm:{a-zA-Z}={A-Za-z}'

source $ZSH/oh-my-zsh.sh

# To customize prompt, run `p10k configure`
[[ ! -f ~/.p10k.zsh ]] || source ~/.p10k.zsh
EOL

# Copiar o arquivo de configuração p10k
echo "📄 Copiando arquivo de configuração do Powerlevel10k..."
cp -f .devcontainer/.p10k.zsh ~/.p10k.zsh

# Definir Zsh como shell padrão
echo "🔒 Definindo Zsh como shell padrão..."
chsh -s $(which zsh)

echo "✨ Configuração concluída! Para ativar as mudanças, feche e reabra o terminal ou execute: exec zsh"
echo "💡 A configuração do Powerlevel10k já foi aplicada automaticamente."
echo "⚠️ Lembre-se de configurar a fonte MesloLGS NF no VSCode (Settings > Terminal > Integrated: Font Family > \"MesloLGS NF\")"
