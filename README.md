# React + Vue Micro-Frontend Platform

A minimal runnable micro-frontend example. The React shell loads three React remotes and two Vue remotes using Vite and Module Federation.

## 1. Build and serve the remotes

Module Federation remotes are built first and served from their `dist` folders. The OriginJS federation plugin does not provide the remote entry in ordinary Vite dev mode, so used the `start:*` commands below when running the integrated platform. You can use each remote's `dev` script to view that app by itself, but the shell cannot consume that dev server as a federated remote.

Open five terminals, all from the project root, and run one command in each:

```bash
npm install

npm run start:products
npm run start:cart
npm run start:profile
npm run start:dashboard
npm run start:reports
```

Each command builds its remote and then serves its production bundle:

- Products: http://localhost:3001
- Cart: http://localhost:3002
- Profile: http://localhost:3003
- Dashboard: http://localhost:4001
- Reports: http://localhost:4002

Leave these terminals running.

## 2. Start the shell

In a sixth terminal, from the project root:

```bash
npm run dev:shell
```

Open http://localhost:3000.

## 4. Build everything

With dependencies installed:

```bash
npm run build
```

## Notes

- The shell uses React Router-free local navigation to keep the example small.
- Vue remotes expose mount/unmount functions. The React shell mounts them into a DOM element; it does not try to render Vue components as React components.
- React remotes share React and React DOM with the shell. Vue remotes bundle Vue independently.

## Additional Notes

- Above all the project was built with the help of AI only as assistance.
