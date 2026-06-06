# mf1

Repositorio isolado do remote **mf1**.

## Papel

Este projeto expoe `./Component` via Angular Native Federation para ser consumido pelo shell.

## Executar

```bash
npm install
npm start
```

O remote ficara disponivel em `http://localhost:4201/remoteEntry.json`.

## Validacao

```bash
npm run build
npm test -- --watch=false
```
