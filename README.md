![A burger stacks itself layer by layer on a kiosk while the kitchen ticket prints](.github/readme-assets/hero.svg)

# Restaurant Kiosk

A self-order screen for the front of the shop and a live order board for the kitchen.

**[Order something →](https://yashraj-ghemud.github.io/Restaurant_kiosk/)**

<img src=".github/readme-assets/screen.jpg" alt="Screenshot of Restaurant Kiosk" width="49%">
<img src=".github/readme-assets/screen2.jpg" alt="Screenshot of Restaurant Kiosk" width="49%">

- Pick a dish, choose extras, send the order.
- Open **Dashboard** in a second tab and move the order from received to preparing to ready. The customer screen follows.
- Orders placed offline wait in a queue until you sync.
- Installs as an app.

## Run it

```bash
npm install
npm run dev
```

For a kiosk and a kitchen on different devices, run the JSON server too:

```bash
npx json-server --watch db.json --port 3001
npm run dev:server
```

## Good to know

- The live demo keeps orders in your own browser. Nothing is really cooked.

---

Made by [Yashraj Ghemud](https://github.com/yashraj-ghemud).
