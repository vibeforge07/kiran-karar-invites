# 05. Art status (2026-11-14)

All art the site uses now exists, including `gaatchhora`, `groom-bg`, `mangal-ghat` and `topor-mukut`.

Not used, do not generate: `bride-bg-wide` (desktop now shows `bride-bg` as the left half), `groom-bg-wide`, `gaatchhora-wide`, `window-shutter`, `banana-tree`, `butterfly`, `footprint`, `alpona-tile`.

New art brief for the extraordinary pass: `docs/06-extraordinary-art.md` (finale, drishti, paan-hands, petals, curtain, valance).

Optional upgrade later: `door-left` / `door-right` (the bride scene's doors are drawn in CSS until these exist). Ask the owner first.

## Rules for any new image

1. Save the raw file as `art/raw/<file>.png`, then `npm run img -- <file>`. Only `tools/process-images.mjs` + `tools/images.json` decide sizes and keying.
2. Touch only `art/raw/`, `public/img/` and `STATUS.md`. No code changes.
3. Commit `public/img/<file>.webp` + `STATUS.md`.

## অনুষ্ঠান: 3 ceremonies still on borrowed pictures (2026-12-06)

The ceremony list now has 8 items. Until these exist, `বউবরণ` shows `event-biye`, `জলসা` shows `event-mehendi` and `বউভাত` shows `event-bouvat` (the same picture as `ভাত-কাপড়`, which it really shows). Make each in ChatGPT with two attachments: one current event picture (for example `art/raw/event-bouvat.png`) as the style reference, and `art/raw/gaatchhora.png` for the faces. Save as `art/raw/<file>.png` (4:3 landscape); the entries are already in `tools/images.json`, so `npm run img -- <file>` makes the web and phone copies. Then point the item's `image` in `src/content/invite.ts` at it.

### `event-bouboron` (বউবরণ)
```
Use the attached pictures: the same bride and groom, same style. Bou boron at the groom's home: the new bride, in a red Banarasi saree with sindoor and a gold mukut, steps over the threshold with her feet dipped in alta, leaving red footprints on a white cloth; the groom's mother (warm, middle-aged, glasses, red-and-white saree) welcomes her holding a brass plate with a lamp, paddy and durba; the groom stands beside the bride, smiling. Marigold strings on the door frame, a few falling petals. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-jalsa` (জলসা)
```
Use the attached pictures: the same bride and groom, same style. A jalsa evening at home: the couple sits together on a carpeted floor among cushions, laughing, while friends and cousins sing around them, one playing a harmonium and one a tabla; fairy lights and marigold strings overhead, warm evening lamp light. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-boubhat` (বউভাত)
```
Use the attached pictures: the same bride and groom, same style. The wedding reception evening in a heritage Kolkata rajbari courtyard: tall white colonnades with arches, chandeliers and marigold garlands; the bride in a heavy red-and-gold Banarasi with jewellery and the groom in an ivory sherwani stand together on a decorated stage, greeting guests with folded hands, warm golden lights. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```
