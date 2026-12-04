FROM node:20.18.0

WORKDIR /home/app
COPY --chown=node:node package*.json ./
RUN npm install
COPY prisma ./prisma

COPY --chown=node:node . .
CMD ["sh","-c", "npx prisma generate && npm run dev"]