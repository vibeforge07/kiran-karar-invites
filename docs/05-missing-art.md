# 05. Art status (2026-11-14)

All art the site uses now exists, including `gaatchhora`, `groom-bg`, `mangal-ghat` and `topor-mukut`.

Not used, do not generate: `bride-bg-wide` (desktop now shows `bride-bg` as the left half), `groom-bg-wide`, `gaatchhora-wide`, `window-shutter`, `banana-tree`, `butterfly`, `footprint`, `alpona-tile`.

New art brief for the extraordinary pass: `docs/06-extraordinary-art.md` (finale, drishti, paan-hands, petals, curtain, valance).

Optional upgrade later: `door-left` / `door-right` (the bride scene's doors are drawn in CSS until these exist). Ask the owner first.

## Rules for any new image

1. Save the raw file as `art/raw/<file>.png`, then `npm run img -- <file>`. Only `tools/process-images.mjs` + `tools/images.json` decide sizes and keying.
2. Touch only `art/raw/`, `public/img/` and `STATUS.md`. No code changes.
3. Commit `public/img/<file>.webp` + `STATUS.md`.

## অনুষ্ঠান: all 8 ceremonies have their own picture (2026-12-06)

`event-bouboron`, `event-jalsa`, `event-bhatkapor` (the groom feeding the bride) and `event-boubhat` (the rajbari reception) came from the client's ChatGPT set; `event-aiburobor` / `event-aiburokone` are the two halves of `event-aiburobhat`. `event-mehendi` and `event-bouvat` are no longer used. The prompts below are kept for remakes: attach one current event picture as the style reference and `art/raw/gaatchhora.png` for the faces, save as `art/raw/<file>.png` (4:3), run `npm run img -- <file>`.

### `event-bouboron` (বধুবরন)
```
Use the attached pictures: the same bride and groom, same style. Bou boron at the groom's home: the new bride, in a red Banarasi saree with sindoor and a gold mukut, steps over the threshold with her feet dipped in alta, leaving red footprints on a white cloth; the groom's mother (warm, middle-aged, glasses, red-and-white saree) welcomes her holding a brass plate with a lamp, paddy and durba; the groom stands beside the bride, smiling. Marigold strings on the door frame, a few falling petals. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-jalsa` (জলসা)
```
Use the attached pictures: the same bride and groom, same style. A jalsa evening at home: the couple sits together on a carpeted floor among cushions, laughing, while friends and cousins sing around them, one playing a harmonium and one a tabla; fairy lights and marigold strings overhead, warm evening lamp light. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

### `event-boubhat` (বৌভাত)
```
Use the attached pictures: the same bride and groom, same style. The wedding reception evening in a heritage Kolkata rajbari courtyard: tall white colonnades with arches, chandeliers and marigold garlands; the bride in a heavy red-and-gold Banarasi with jewellery and the groom in an ivory sherwani stand together on a decorated stage, greeting guests with folded hands, warm golden lights. On a soft plain cream background that fades out at the edges. STYLE: match the attached event picture exactly: warm golden illustrated Bengali wedding art, fine detailed linework, soft painterly colour, cream and marigold palette, the same faces as the attached bride and groom. Landscape 4:3. Not chibi, not 3D, not photorealistic. No text, no letters, no numbers, no watermark.
```

## Last page (finale): same faces as the বর and কনে pictures

Attach two pictures to ChatGPT as face references, in this order:
1. `public/img/bor-hero.webp` (the groom, chin on his hand)
2. `public/img/kone-hero.webp` (the bride, chin on her hand)

### Phone (portrait, 2:3, saved as art/raw/finale.png)

```
Use the two attached pictures as the only face references. Picture 1 is the groom, picture 2 is the bride. Keep their faces exactly: same face shape, eyes, nose, smile, skin tone, hair and age. Do not beautify or change them.

Paint them in the same warm illustrated wedding style as the references: soft semi-realistic Bengali wedding art, golden evening light, fine detail, not cartoon, not chibi.

Scene: the newly married couple walking slowly toward the camera down a lamp-lit courtyard path at dusk, string lights and hanging lanterns behind them, marigold petals on the stone floor, soft bokeh. Full figures, head to feet, centred, with some space above their heads.

Groom (from picture 1): short dark wavy hair, full trimmed dark beard and moustache, grey rectangular glasses, broad warm smile. White shola topor with red dots and white pom-poms, cream and gold brocade sherwani with gold buttons, cream dhoti, red and gold dupatta over his left shoulder, gold mojris.

Bride (from picture 2): very long, full, curly auburn-brown hair falling over one shoulder, big dark eyes, small red bindi, maang tikka, wide smile. White and red shola mukut, cream saree with red flower buti and a broad red border, red blouse, gold choker and jhumkas, red and white shankha-pola and gold bangles.

Pose and hands, exactly: they walk side by side, smiling at each other. Her right arm is linked through the crook of his left arm, and her right hand rests on his forearm. Her left hand holds the pleats of her saree. His right hand rests over her hand on his forearm. Each of them has exactly two arms and two hands. No extra hands, no hands without an arm.

Portrait 2:3, 1024x1536. No text, no watermark, no frame.
```

### Desktop (wide, 16:9, saved as art/raw/finale-wide.png)

```
Same two references and the same face rules as before: keep both faces exactly as in the attached pictures, same warm semi-realistic Bengali wedding art style.

Scene: the couple seated together on a low decorated platform at the wedding mandap, white and marigold garlands, red and white curtains, brass lamps, soft firelight from the yagna in front. Shown from the knees up, side by side, turned slightly toward each other and smiling. Leave calm, darker space at the top centre for a line of text.

Same clothes, mukut, topor, jewellery and hair as described for the phone picture. Hands, exactly: his hands rest on his knees; her two hands are folded in her lap. Each has exactly two hands.

Wide 16:9, 1920x1080. No text, no watermark, no frame.
```

Put the finished pictures in `art/raw/` with those names, then run `node tools/process-images.mjs finale finale-wide`.
