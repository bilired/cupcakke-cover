# cupcakke-cover

**专辑封面磨砂玻璃背景** — the cupcakke album-cover frosted-glass background as
the DeepSeek Harness appearance theme.

Choosing a cover in 设置 → 通用设置 → 外观 turns the whole Harness into a
frosted-glass pane over the artwork: the browser half samples the cover's
dominant color, derives an accent + glass palette, and recolors the controls to
match — while the logo in the sidebar is swapped for `deekpsee.svg`. The plugin
is fully self-contained: one folder with its own `assets/`, served over the
profile's `webServer`.

Bundled covers (`assets/*.png`), each shown as a picker chip:

| Cover | Cover |
| --- | --- |
| Audacious | enphorize |
| Dauntless Manifesto | Queen Elizabitch |
| Eden | The BakKery |

## Install

Copy the folder into the profile's `node_modules`:

```sh
cp -r cupcakke-cover "$DSH_HOME/profiles/node_modules/"
```

then register the entry in your profile's `cordis.patch.yml`
(`$DSH_HOME/profiles/web/cordis.patch.yml`):

```yaml
- insert:
    - id: cupcakke-cover
      name: cupcakke-cover
      config:
        albumsRoot: 'C:\Users\Administrator\.dsh\profiles\node_modules\cupcakke-cover\assets'
```

and restart `dsh web`.

`albumsRoot` is **optional**: when omitted, the plugin serves its bundled
`assets/` folder wherever it lives. When importing into a new harness, keep only
the `id` + `name` rows — the absolute path above just pins the current
installation's assets.

## How it works

- **Host half** (`lib/index.js`): registers the `/cupcakke` prefix on the
  profile's `webServer` service, serving `index.json` (the sorted cover listing)
  plus each album file — with directory-traversal guarding and content-sniffed
  MIME (no CDN, no patched static server).
- **Browser half** (`lib/client.js`): injects the frosted-glass stylesheet, the
  Appearance-row picker (`settings.general.item` slot, `zh`/`en` dictionaries),
  and the logo-replacement CSS. It samples the chosen cover to a 48×48 palette,
  writes `--cc-*` custom properties, and toggles `<html data-cc-cover>`.
- Selection persists in `localStorage` (key `cupcakke.cover`) and syncs across
  tabs; switching covers re-derives the palette live.
- Logo replacement relies on CSS `:has()`; browsers without it keep the original
  wordmark.

## Uninstall

```sh
rm -rf "$DSH_HOME/profiles/node_modules/cupcakke-cover"
```

(and drop the entry from `cordis.patch.yml`).

## License

MIT. Cover artwork belongs to its owners — swap `assets/*.png` with your own set.
