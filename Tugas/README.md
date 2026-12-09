# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Demo accounts (local dev)

Seed users in `db.json` / `db/user.json` use the placeholder password
`changeme` (same for all demo accounts: admin@mail.com, rizqy@mail.com,
operator@mail.com, viewer@mail.com). Change it locally if you need
different dev passwords.

Do NOT commit real passwords to this repo. The live deployment at
psk.0xvdkaaa.com stores its own passwords in D1 and they are managed
separately — the seed passwords in this repo are local-dev only.
