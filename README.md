# 土萌猫猫毛衣时钟 (Ugly Sweater Cat Clock)

Fly.io Hack-mas 2026 entry for the **Ugliest Sweater Award** — the most
gloriously tacky personal agent we could knit.

It lives on a Fly.io Sprite and watches over a cat's three daily meals
(08:00 / 14:00 / 20:00 Asia/Shanghai), counting down to the next bowl
under a marquee, blinking Christmas lights, and a WordArt rainbow title.
Poke the cat for hearts and tacky compliments; swap between five
increasingly hideous sweaters (red-and-green Christmas, Dongbei floral,
neon leopard, gold-chain sequins, rainbow bells) while the ugliness
meter climbs.

It uses a **Sprites connector** for GitHub: the page asks the connector
gateway who it is (`/user`) without any token ever touching the Sprite.

## Run

```sh
node server.js        # PORT env, default 8080
```

No dependencies. Built during Hack-mas (Dec 26, 2026 – Jan 1, 2027).
