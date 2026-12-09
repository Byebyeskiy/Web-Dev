# Web-Dev

Web-Dev contains standalone web development exercises and a Nuxt demo for comparing sample subscription plans and simulating checkout. It is intended for students learning Vue and web development.

[Try the live demo](https://byebyeskiy.github.io/Web-Dev/).

## Run the demo locally

Use Node.js 22.18 or newer and pnpm 10.32.1.

```sh
git clone https://github.com/Byebyeskiy/Web-Dev.git
cd Web-Dev/nuxt-app
npm install --global pnpm@10.32.1
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000), select a sample plan and confirm checkout. The application collects no payment details.

- `lab4/` through `lab7/` contain standalone HTML and JavaScript exercises.
- `nuxt-app/` contains the Vue 3, Nuxt 4, Nuxt UI, Tailwind CSS and TypeScript demo.

Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` from `nuxt-app/` before opening a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for ways to help.

## License

The original project code is available under the [MIT License](LICENSE). The [Nuxt UI starter license](nuxt-app/LICENSE) and third-party dependencies retain their own notices and terms.
