# ZDJĘCIA – PION Budownictwo i Remonty

Strona działa bez zdjęć: w ich miejscu są zaślepki z nazwą pliku.
Gdy wgrasz plik, zdjęcie pojawi się samo, bez zmian w kodzie.

## Jak wgrać
1. Wygeneruj obraz w Gemini (prompt poniżej).
2. Zapisz jako JPG albo PNG pod **dokładnie podaną nazwą**, np. `kawalerka-38m2-po.jpg`.
3. Wrzuć do folderu `zdjecia-oryginaly/` (zalecane) albo `public/zdjecia/`.
4. Przy publikacji skrypt sam zrobi wersje WebP 800 i 1600 px.

Kolejność według ważności: najpierw 3 pary przed/po, potem 3 zdjęcia „po”.

**Pary przed/po (ten sam kadr):** najpierw wygeneruj zdjęcie „PO”. Potem w tej samej rozmowie
wklej je z powrotem do Gemini i poproś o edycję: *„Edit this exact photo: keep the same camera angle,
framing, room layout and window positions, but show the room BEFORE renovation: …”*.
Tylko tak oba zdjęcia mają ten sam kadr i suwak przed/po dobrze działa.

**Wspólne zasady (są już w promptach):** fotorealizm, realistyczne polskie mieszkania i domy,
naturalne światło, bez napisów, logotypów i rozpoznawalnych twarzy.

---

## Co jest zrobione kodem (nie trzeba generować)
- **Hero:** rysunek techniczny (rzut mieszkania 54 m² z wymiarami i pionem murarskim).
- **og-image.jpg** (obrazek przy udostępnianiu linku): już jest w `public/zdjecia/`.
- **Podstrony realizacji:** zamiast galerii jest rzut pomieszczeń rysowany z danych.
- Usługi, kalkulator, obszar działania, oś procesu: grafiki w kodzie.

**Do wygenerowania zostało 9 zdjęć:** 3 pary przed/po (główne realizacje z podstronami)
i 3 pojedyncze zdjęcia „po”.

---

## Realizacje (proporcje **4:3**, min. 1600×1200 px)

### Pary przed/po – 3 realizacje z podstronami (6 zdjęć)

#### lazienka-pod-klucz-6m2-po.jpg
> Photorealistic photo of a small 6 m² bathroom in a Polish 1980s apartment block after full renovation: walk-in shower with linear drain and frameless glass, large-format 60×120 light grey tiles, wall-hung toilet, floating wooden vanity, round mirror with LED light, small window-less room lit by warm ceiling lights and soft daylight from the doorway. Realistic, not luxurious, clean. Eye-level shot from the doorway, 4:3. No text, no logos, no people.

#### lazienka-pod-klucz-6m2-przed.jpg (edycja zdjęcia „po”)
> Edit this exact photo: keep the same camera angle, framing and room shape, but show the bathroom BEFORE renovation: old beige 1990s tiles with dark grout, a white enamel bathtub with a shower curtain, an old washbasin on a pedestal, exposed old pipes, slightly stained ceiling, dim yellowish light. Realistic, not dirty or ruined, just outdated. No text, no logos, no people.

#### remont-mieszkania-54m2-po.jpg
> Photorealistic photo of a living room with an open kitchen in a renovated Polish pre-war tenement apartment, about 54 m² flat: high ceilings, freshly painted warm white walls, restored pine floorboards with natural oil finish, simple light kitchen cabinets, tall original windows with daylight. Minimal furniture. Eye-level shot, 4:3. No text, no logos, no people.

#### remont-mieszkania-54m2-przed.jpg (edycja zdjęcia „po”)
> Edit this exact photo: keep the same camera angle, framing, windows and room shape, but show it BEFORE renovation: old patterned wallpaper partly peeling, worn and scratched floorboards with old varnish, a partition wall where the kitchen opening is now, old surface-mounted electric cables, an old ceiling lamp. Empty room, realistic. No text, no logos, no people.

#### dom-stan-deweloperski-140m2-po.jpg
> Photorealistic photo of a newly built single-family house in Poland, about 140 m², single storey on a rectangular plan, white silicone render facade, anthracite window frames, red-brown ceramic roof tiles. Construction just finished, levelled soil around the house, no garden yet. Overcast natural daylight. Eye-level shot from the plot, 4:3. No text, no logos, no people.

#### dom-stan-deweloperski-140m2-przed.jpg (edycja zdjęcia „po”)
> Edit this exact photo: keep the same camera angle, framing and surroundings, but show the plot BEFORE construction: only the concrete foundation and ground floor slab of the house, rebar sticking out, formwork boards, a small excavator and pallets of blocks nearby. Realistic Polish building site. No text, no logos, no people.

### Pojedyncze zdjęcia „po” – pozostałe 3 realizacje (3 zdjęcia)

#### docieplenie-domu-220m2-po.jpg
> Photorealistic photo of a two-storey Polish house from the 1990s after thermal insulation and new facade: smooth light grey render with an anthracite accent band, new window sills, clean gutters. Daylight, realistic suburban street. Eye-level shot, 4:3. No text, no logos, no people.

#### kawalerka-38m2-po.jpg
> Photorealistic photo of a renovated 38 m² studio apartment in a Polish apartment block, prepared for rent: light oak vinyl floor, white walls, compact white kitchenette with wooden worktop, simple sofa, daylight from a balcony door. Eye-level shot, 4:3. No text, no logos, no people.

#### lazienka-4m2-prysznic-po.jpg
> Photorealistic photo of a small 4 m² attic bathroom in a Polish house after renovation: shower under the sloped ceiling with glass panel, light herringbone wall tiles, wall-hung toilet with concealed frame, small white vanity, roof window with daylight. Eye-level shot, 4:3. No text, no logos, no people.

---
