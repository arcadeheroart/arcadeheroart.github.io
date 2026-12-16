/* =====================================================================
   ВСЁ СОДЕРЖИМОЕ САЙТА НАХОДИТСЯ В ЭТОМ ФАЙЛЕ.
   Менять нужно только текст в кавычках "..." — остальное не трогайте.
   Открывайте файл в любом текстовом редакторе (Блокнот, VS Code).
   Строки, которые начинаются с // — это комментарии, сайт их игнорирует.
   Можно писать и по-русски, и по-английски.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. ОСНОВНОЕ ---------- */
  name: "Arcade Hero • Pixel Artist",                         // ваше имя / ник
  tagline: "Pixel Artist • Animator",        // подзаголовок под именем
  pageTitle: "Arcade Hero • Pixel Artist",     // заголовок вкладки браузера
  heroLogo: "images/logo.png",
  avatar: "images/avatar.png",
  email: "arcadeheroart@gmail.com",          // почта для кнопки Contact

  /* ---------- 2. СОЦСЕТИ ---------- */
  // Добавляйте, удаляйте и меняйте строки как хотите.
  // label — что написано на кнопке, url — ссылка.
  socials: [
    { label: "Twitter / X",  url: "https://x.com/arcadehero" },
    { label: "Bluesky",      url: "https://bsky.app/profile/arcadehero.bsky.social" },
    { label: "Instagram",    url: "https://www.instagram.com/arcadehero" },
    { label: "itch.io",      url: "https://arcadehero.itch.io" }
  ],

  /* ---------- 3. ОБО МНЕ (необязательно) ---------- */
  // Оставьте пустые кавычки "", чтобы скрыть блок.
  about: "Hi! I'm a pixel artist who loves making characters, animations and tiny worlds for games. Open for commissions and collaborations.",
  aboutPageText: `Hi! I’m a pixel artist with 10+ years of experience in game development. My main focus is tilesets, environments, props, and icons, and I love adapting to different art styles or crafting a unique visual look tailored to a specific project.

Over the years, I’ve worked at Konfa Games (Hull Rupture, Slime 3K: Rise Against Despot, Slime 3K: Demake), as well as on Astebros, Demons of Asteborg DX, Direct Drive (Playdate), Lume and The Shifting Void, Rubi: The Wayward Mira, One Dog Story, and a bunch of other projects I can barely remember :D

Outside of client work, I’m also a game developer making my own small experimental games. I love the pixel art medium, skateboarding, achievement hunting, and video games. Thanks for stopping by, and have a great day :)`,

  /* ---------- 4. ГЛАВНЫЕ ПРОЕКТЫ ---------- */
  // Каждый проект — это блок { ... }, между блоками стоит запятая.
  // id        — короткое имя латиницей без пробелов (нужно для ссылки на страницу проекта)
  // title     — название
  // year      — год (можно "2024 - 2025")
  // role      — что вы делали
  // link      — ссылка на игру / студию (можно оставить "")
  // logo      — картинка-превью на главной (положите в папку images/projects/)
  // text      — описание на странице проекта (можно "")
  // images    — картинки и анимации для страницы проекта. Можно .png .gif .webp .mp4
  featured: [
    {
      id: "hull-rupture",
      title: "Hull Rupture",
      year: "2026",
      role: "Animation, 2D VFX, Props, Icons",
      link: "https://store.steampowered.com/app/4358660/Hull_Rupture/",
      logo: "images/placeholder/logo-2.png",
      text: "Animation, 2D visual effects, props, icons, and achievement assets.",
      images: [
        "images/stuff/hullrupture/GUNS-Showcase-Arcade.gif",
        "images/stuff/hullrupture/hull-rupture-achievements-pre.png",
        "images/stuff/hullrupture/bow-turret.gif",
        "images/stuff/hullrupture/tesla-gun.gif",
        "images/stuff/hullrupture/blackhole.gif",
        "images/stuff/hullrupture/shooter-room.gif",
        "images/stuff/hullrupture/basic-converter.gif",
        "images/stuff/hullrupture/element-zero1.gif",
        "images/stuff/hullrupture/sat2.gif",
        "images/stuff/hullrupture/band1t1.gif",
        "images/stuff/hullrupture/outer-ice-mod-upd.gif",
        "images/stuff/hullrupture/shroomdrone.gif",
        "images/stuff/hullrupture/mystical-gen-cam.gif"
      ]
    },
    {
      id: "slime-3k",
      title: "Slime 3K: Rise Against Despot",
      year: "2024",
      role: "Animation, 2D VFX, Tilesets, Icons",
      link: "https://store.steampowered.com/app/2348610/Slime_3K_Rise_Against_Despot/",
      logo: "images/placeholder/logo-1.png",
      text: "Animation, 2D visual effects, tilesets, icons, and store assets.",
      images: [
        "images/stuff/slime3k/slime3k-1.png",
        "images/stuff/slime3k/slime3k-achievementicons.png",
        "images/stuff/slime3k/New abilities and meta.png",
        "images/stuff/slime3k/Effects.gif",
        "images/stuff/slime3k/Effects2.gif",
        "images/stuff/slime3k/jaws.gif",
        "images/stuff/slime3k/plant-punyhumans.gif",
        "images/stuff/slime3k/anvil-fall-promo.gif",
        "images/stuff/slime3k/reward_screen_mockup.gif",
        "images/stuff/slime3k/3k_test_arcade_promo.png",
        "images/stuff/slime3k/5446-export.gif",
        "images/stuff/slime3k/Badges.png",
        "images/stuff/slime3k/absorbite-map-despotewe.png",
        "images/stuff/slime3k/arcadehero-PrmN5ZzQQju7PLZyRWVvy-proj.gif"
      ]
    },
        {
      id: "slime3k-demake",
      title: "Slime 3K: Demake",
      year: "2024",
      role: "Pixel Artist/Lead Artist",
      link: "https://konfa-games.itch.io/slime-299k",
      logo: "images/placeholder/logo-10.png",
      text: "All the stuff",
      images: [
        "images/stuff/slime3k-demake/Game_GUI_GameOver_BG.png",
        "images/stuff/slime3k-demake/Game_GUI_GameWin_BG.png",
        "images/stuff/slime3k-demake/Hrk5x4.gif",
        "images/stuff/slime3k-demake/beSj0n.png",
        "images/stuff/slime3k-demake/gHIVLz.png",
        "images/stuff/slime3k-demake/rH4-it.png",
        "images/stuff/slime3k-demake/vis-Ti.png"
      ]
    },
    {
      id: "demons-of-asteborg-dx",
      title: "Demons of Asteborg DX",
      year: "TBA",
      role: "Pixel Artist",
      link: "https://store.steampowered.com/app/4604530/Demons_of_Asteborg_DX/",
      logo: "images/placeholder/logo-4.png",
      text: "Pixel art for Neofid Studios.",
      images: [
        "images/stuff/doa-dx/doa-dx-1.png",
        "images/stuff/doa-dx/doa=dx=2.png",
        "images/stuff/doa-dx/doa-dx-3.png"
      ]
    },
    {
      id: "astebros",
      title: "Astebros",
      year: "2023",
      role: "Tilesets, Backgrounds, Characters, Portraits, Icons, UI",
      link: "https://neofid-studios.com/products/pre-order-astebros-new-boxed-cartridge-with-printed-manual-for-sega-megadrive-genesis-i-ii-and-iii",
      logo: "images/placeholder/logo-3.png",
      text: "Tilesets, backgrounds, characters, portraits, icons, and UI.",
      images: [
        "images/stuff/astebros/astebros-1.gif",
        "images/stuff/astebros/astebros-2.gif",
        "images/stuff/astebros/astebros-3.gif",
        "images/stuff/astebros/astebros-4.png",
        "images/stuff/astebros/astebros-portraits.png.webp",
        "images/stuff/astebros/astebros-m-icons.png.webp",
        "images/stuff/astebros/3.png",
        "images/stuff/astebros/FvSZRe3akAU-X_0.png.webp",
        "images/stuff/astebros/FvXYpSWX0AAOuMn.png.webp",
        "images/stuff/astebros/arcadehero-4QaJQXwZlLGSQc4o5PpT1-mini_fx.gif"
      ]
    },
        {
      id: "babatn",
      title: "Bob & Bernard Against The Nazis",
      year: "TBA",
      role: "Developer/Art Lead/Pixel Artist",
      link: "https://store.steampowered.com/app/599580/Bob_Bernard_Against_The_Nazis/",
      logo: "images/placeholder/logo-8.png",
      text: "All the stuff",
      images: [
        "images/stuff/Babatn/ss_17709597a1ebfa84d9e38ca54ec12e0eeaa85dbd.jpg",
        "images/stuff/Babatn/ss_2fbc4ef6b0c558d4c74f29cf8ab38302eec19b9e.jpg",
        "images/stuff/Babatn/ss_3494701d66cff81ab5973cb239e56c3fe2bea66e.jpg",
        "images/stuff/Babatn/ss_53daf1454d9854e899ece2caa1e89d266e0a0407.jpg",
        "images/stuff/Babatn/ss_6b871b72f3c1e355883452b9afb5206b4ef7d688.jpg",
        "images/stuff/Babatn/ss_7201d537fe11ca33527f34aed67a86529979b5fa.jpg"
      ]
    },
    {
      id: "direct-drive",
      title: "Direct Drive",
      year: "2023",
      role: "Character Animation, Pixel Art",
      link: "https://play.date/games/direct-drive/",
      logo: "images/placeholder/logo-9.png",
      text: "Character animation and pixel art for DAC Vector.",
      images: [
        "images/stuff/directdrive/dd-1.gif",
        "images/stuff/directdrive/dd-2.gif",
        "images/stuff/directdrive/dd-3.webp",
        "images/stuff/directdrive/dd-4.webp",
        "images/stuff/directdrive/dd-5.png",
        "images/stuff/directdrive/dd-6.gif",
        "images/stuff/directdrive/dd_vinyl_2x_1.png"
      ]
    },
    {
      id: "lume-and-the-shifting-void",
      title: "Lume and the Shifting Void",
      year: "TBA",
      role: "Tilesets, Environments, Backgrounds, Characters, Animation, 2D VFX",
      link: "https://store.steampowered.com/app/1133470/?snr=1_5_9__205",
      logo: "images/placeholder/logo-5.png",
      text: "Tilesets, environments, backgrounds, characters, animation, and 2D visual effects.",
      images: [
        "images/stuff/lume/lume-1.gif",
        "images/stuff/lume/lume-2.png",
        "images/stuff/lume/lume-3.png",
        "images/stuff/lume/lume-4.png",
        "images/stuff/lume/lume-5.png.webp",
        "images/stuff/lume/lume-6.png.webp",
        "images/stuff/lume/lume-7.png.webp",
        "images/stuff/lume/lume-8.png"
      ]
    },
    {
      id: "rubi-the-wayward-mira",
      title: "Rubi: The Wayward Mira",
      year: "TBA",
      role: "Pixel Artist",
      link: "https://store.steampowered.com/app/1167110/Rubi_The_Wayward_Mira/",
      logo: "images/placeholder/logo-6.png",
      text: "Tilesets, environments, animation, UI, and 2D visual effects.",
      images: [
        "images/stuff/rubi/rubi-1.gif",
        "images/stuff/rubi/rubi-2.gif",
        "images/stuff/rubi/rubi-3.gif",
        "images/stuff/rubi/rubi-4.gif",
        "images/stuff/rubi/rubi-5.gif",
        "images/stuff/rubi/rubi-6.png"
      ]
    },
    {
      id: "one-dog-story",
      title: "One Dog Story",
      year: "2017",
      role: "Environments, Tilesets, UI, Logo Design",
      link: "https://store.steampowered.com/app/588110/One_Dog_Story/",
      logo: "images/placeholder/logo-7.png",
      text: "Environments, tilesets, UI, and logo design.",
      images: [
        "images/stuff/ods/ODS_effects.gif",
        "images/stuff/ods/CicgS1XUYAAlrD-.jpeg",
        "images/stuff/ods/CpfskRSWEAA-XsI.jpeg",
        "images/stuff/ods/CplSD_6WYAANWB0.jpeg",
        "images/stuff/ods/CwH2dysWgAIfc_0.png",
        "images/stuff/ods/CxyoEuyXgAAy1Fn.png",
        "images/stuff/ods/ss_db520a86ed81d90233c0e61cb738058c23723d70.jpg"
      ]
    }
  ],

  /* ---------- 5. ПРОШЛЫЕ РАБОТЫ (простой список без картинок) ---------- */
  past: [
    { title: "Hull Rupture",  year: "2026", role: "Animation, 2D VFX, Props, Icons, Store Assets (Achievements)",      link: "https://store.steampowered.com/app/4358660/Hull_Rupture/" },
    { title: "Slime 3K: Rise Against Despot",    year: "2024", role: "Animation, 2D VFX, Tilesets, Icons, Store Assets (Achievements, Steam Cards, Emotions, Backgrounds)",     link: "https://store.steampowered.com/app/2348610/Slime_3K_Rise_Against_Despot/" },
    { title: "Astebros", year: "2023", role: "Tilesets, Backgrounds, Characters, Portraits, Icons, UI",   link: "https://neofid-studios.com/products/pre-order-astebros-new-boxed-cartridge-with-printed-manual-for-sega-megadrive-genesis-i-ii-and-iii" }
  ],

  /* ---------- 6. ОПЫТ РАБОТЫ ---------- */
  // period — когда, place — где / для кого, role — должность, text — что делали
  experience: [
    {
      period: "2023 - 2026",
      place: "Konfa Games (tinyBuild) / Senior Pixel Artist - Full Time",
      role: "Slime 3K Rise Against Despot, Slime 3K Demake, Hull Rupture",
      text: "Characters, animations, tilesets and UI for indie games."
    },
        {
      period: "2022 - 2024",
      place: "Neofid Studios / Contractor",
      role: "Astebros, Demons Of Asteborg DX",
      text: "Characters, animations, icons, 2D VFX, tilesets and UI"
    },
        {
      period: "2020 - 2022",
      place: "DAC Vector / Contractor",
      role: "Direct Drive",
      text: "Character Animations, Generalist Pixel Artist"
    },
        {
      period: "2019 - 2021",
      place: "Howltide / Contractor",
      role: "Lume and the Shifting Void",
      text: "Tilesets, environments, backgrounds, characters, animations, 2D VFX"
    },
        {
      period: "2018 - 2020",
      place: "Wayward Games / Contractor",
      role: "Rubi: The Wayward Mira",
      text: "Tilesests, environments, animations, UI and 2D vfx"
    },
    {
      period: "2016 - 2017",
      place: "Big Way Games / Contractor",
      role: "One Dog Story",
      text: "Worked on environments, tilesets, some UI + logo design"
    }
  ],

  /* ---------- 7. ПОДВАЛ ---------- */
  footer: "© 2026 Arcade Hero"
};
