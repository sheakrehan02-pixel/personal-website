# Rehan Sheak

Next.js portfolio with a space gallery, local audio, and a four-person Mount Rushmore photomontage.

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000). Stop development before running `npm run build` and `npm start`.

Edit projects, school data, and experience in `lib/portfolio.ts`. Search that file for `type texts here` to fill the personal copy. Competition source links describe event sizes and formats, not individual rankings. If `public/media/conrad-video.mp4` is present at build time, BlindAid includes its presentation. The large original video is not committed or deployed.

Academic stats and projects each reference a Blender render by name. Keep its silent MP4 and matching WebP still together in `public/space/`. Only visible animations play; visitors who prefer reduced motion get the stills.

## Credits

- Mars, Saturn, Saturn’s rings and the Moon: [Solar System Scope textures](https://www.solarsystemscope.com/textures/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), mapped and relit in Blender.
- NASA: [Atlantis, STS-132](https://images.nasa.gov/details/iss023e044604) (cut out and composited), [Hubble, STS-125](https://images.nasa.gov/details/s125e012033) and [Eagle, Apollo 11](https://images.nasa.gov/details/as11-44-6642). The black hole is an AI illustration.
- Experience: cropped and color-graded NASA images of [Endeavour](https://images.nasa.gov/details/KSC-00pp1806), [Andrew Morgan](https://images.nasa.gov/details/iss061e058345), [guitar in orbit](https://images.nasa.gov/details/iss022e068631), the [ISS Cupola](https://images.nasa.gov/details/iss038e013587) and [Earthset](https://images.nasa.gov/details/art002e021278).
- Manrope, SIL Open Font License (`app/manrope-LICENSE.txt`).
- Soundtrack: Throttle — For Me, Dreamer, Japan, Cities. Local files supplied by the site owner. Verify web playback and redistribution rights before publishing.

### My Mount Rushmore

The [layered Photoshop document](artwork/Mount%20Rushmore.psd) and its WebP export are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The site serves only the WebP. The granite was cloned and reshaped from [Mount Rushmore detail view](https://commons.wikimedia.org/wiki/File:Mount_Rushmore_detail_view_(100MP).jpg) by Thomas Wolf, [www.foto-tw.de](https://www.foto-tw.de) / Wikimedia Commons / CC BY-SA 3.0.

Portraits were cropped, masked, color-graded and textured for the montage. Sources, from left to right:

- [Isaac Newton, 1689](https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg) — oil portrait by Godfrey Kneller.
- [Albert Einstein, 1947](https://commons.wikimedia.org/wiki/File:Albert_Einstein_Head_cleaned.jpg) — Oren Jack Turner.
- [Richard Feynman, 1939](https://commons.wikimedia.org/wiki/File:Richard_Feynman_1939_MIT_yearbook_portrait.jpg) — MIT Technique yearbook.
- [J. Robert Oppenheimer, 1944](https://commons.wikimedia.org/wiki/File:Oppenheimer_(cropped).jpg) — U.S. National Archives.
