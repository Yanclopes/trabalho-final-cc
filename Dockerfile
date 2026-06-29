# Dockerfile - Empacota a API "Plataforma de Podcasts e Áudios" em um container.
# Imagem base enxuta com Node.js 20 (variante Alpine, menor superfície e tamanho).
FROM node:20-alpine

# Diretório de trabalho dentro do container.
WORKDIR /app

# Copia primeiro os manifests de dependências para aproveitar o cache de camadas:
# enquanto package.json/package-lock.json não mudarem, o npm ci não roda de novo.
COPY api/package*.json ./

# Instala apenas as dependências de produção (sem ferramentas de teste/lint).
RUN npm install --omit=dev

# Copia o restante do código da API para dentro do container.
COPY api/ ./

# Porta exposta pela aplicação.
EXPOSE 3000

# Comando padrão ao iniciar o container.
CMD ["node", "index.js"]
