FROM mcr.microsoft.com/devcontainers/python:1-3.12-bookworm

# Remove o repositório do Yarn quebrado antes que qualquer 'apt-get update'
# seja executado pelas features do devcontainer.
RUN rm -f /etc/apt/sources.list.d/yarn.list

# Instala GitHub CLI (gh) + build tools para modulos nativos npm
# (better-sqlite3, tree-sitter usados pelo docs-mcp-server)
RUN curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg && \
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | tee /etc/apt/sources.list.d/github-cli.list > /dev/null && \
    apt-get update && \
    apt-get install -y gh make g++ xdg-utils && \
    rm -rf /var/lib/apt/lists/*
