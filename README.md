# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Cognito configuration

Set `VITE_USER_POOL_ID` and `VITE_USER_POOL_CLIENT_ID` in `.env.local` for local development. Copy `.env.example` as a starting point and fill in the values from your Cognito user pool and app client. Set the same variables in your deployment environment.

These `VITE_` variables are included in the browser bundle, so they must contain public identifiers only, not secrets.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
