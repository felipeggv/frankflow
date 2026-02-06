FROM mcr.microsoft.com/devcontainers/python:1-3.12-bookworm

# AQUI ESTÁ A CORREÇÃO:
# Removemos o repositório do Yarn quebrado antes que qualquer 'apt-get update'
# seja executado pelas features do devcontainer.
RUN rm -f /etc/apt/sources.list.d/yarn.list
