FROM node:20-alpine

# set working directory
WORKDIR /app

# copy package files
COPY  app/package*.json ./

RUN npm install

# copy all project files
COPY app/  .

RUN npm run build

# install serve to run production build
RUN npm install -g serve

EXPOSE 3000

CMD ["serve", "-s", "build", "-l", "3000"]
