# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Instala o pnpm globalmente
RUN npm install -g pnpm

# Copia os arquivos de dependência
COPY package.json pnpm-lock.yaml ./

# Instala as dependências de forma otimizada
RUN pnpm install --frozen-lockfile

# Copia o restante do código fonte
COPY . .

# Faz o build do projeto para produção
RUN pnpm build

# Final stage: Engine de servidor estático
FROM nginx:stable-alpine

# Copia os arquivos gerados no estágio de build para o diretório padrão do Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Exposição da porta 80
EXPOSE 80

# Comando para iniciar o Nginx
CMD ["nginx", "-g", "daemon off;"]
