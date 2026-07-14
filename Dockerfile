FROM node:current-alpine3.18
WORKDIR /tmp/frontend
COPY ./frontend .
RUN npm install
ENTRYPOINT [ "npm" , "start" ]
