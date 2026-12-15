# Shared icons

One icon package for the admin portal and the field app. Both load `glyphs.js`, then `icons.js`.

| File | Content |
| ---- | ------- |
| `icon-map.json` | Our icon name → name in the source set |
| `glyphs.js` | Generated SVG paths, do not edit |
| `icons.js` | `icon(name, size, cls)`, `workGlyph(type)` for farming work, `flagIcon(lang)`, `brandMark(size)` |
| `build.mjs` | Regenerates `glyphs.js` from `icon-map.json` (needs internet) |

## Add an icon

Use Font Awesome for general icons. Use UIX only when Font Awesome has no suitable farming, pest or inspection icon. Add the name to `icon-map.json`, then run:

```bash
node _proto/v1/shared/icons/build.mjs
```

## Credits

| Set | Author | Licence |
| --- | ------ | ------- |
| [Font Awesome Free 7, Solid](https://fontawesome.com/icons) | Fonticons, Inc. | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [UIX Icons, Solid](https://github.com/mdrakibshekh/uix-icons) | MD Rakib Shekh | MIT, see `uix-icons-LICENSE.txt` |

The paths are unchanged and reach the build through the [Iconify](https://iconify.design) API.
