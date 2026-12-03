/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   EVERYTHING you can change lives in this one file: her name, your photos,
   the song, your message and every word on the screen. You never need to
   touch any other file.

   How to edit safely (no coding needed):
   1. Change only the words between the quote marks "like this".
      Apostrophes are fine inside them:  "I'm here"  works.
   2. Keep the commas at the ends of lines exactly where they are.
   3. Your message (part 7) sits between two backticks  `  ...  `
      Type it line by line. Leave ONE empty line to start a new card.
      Never type a backtick inside it.
   4. Save, then open  index.html?preview  in your browser. It skips the
      countdown and lists "rehearsal notes" if anything needs fixing.
   5. Lines that start with // are notes for you. The page ignores them.
   ========================================================================= */
window.BDAY_CONFIG = {

  /* ---------- 1. Who it's for --------------------------------------------- */
  name: "Smitu ❤️",        // her name, the way you'd write it in a sentence
  nickname: "Babe",      // what you call her. "" = use her name instead
  lights: "BABE",            // what the sign spells at the big moment.
                         // "" = her name. Up to 20 letters; spaces allowed.
                         // Examples: "BAABYY", "HBD BABY". Two words can wrap to two lines.
  portrait: "",   // her picture for the "Starring" slide. "" = none

  /* ---------- 2. Who it's from -------------------------------------------- */
  from: "Krips ❤️",              // your name. "" = your name is never shown anywhere
  replyLink: "",         // optional: a link she can tap at the very end to message you,
                         // e.g. "https://wa.me/6281234567890". "" = no button

  /* ---------- 3. Dates and clocks ----------------------------------------- */
  birthdayDate: "2026-12-04",      // optional, written "YYYY-MM-DD", e.g. "2026-12-01".
                         // Before midnight of that day the page stays locked and shows
                         // a countdown. "" = never locked.
                         // Testing? Open index.html?preview to skip the lock.
  locale: "en-GB",       // how dates are written: "en-US", "en-GB", "id-ID", ...
  clock: "12h",          // "12h" shows 12:03 AM, "24h" shows 00:03

  /* ---------- 4. The cake -------------------------------------------------- */
  age: null,             // optional. A number like 24 puts number candles "2" and "4"
                         // on the cake. null = plain candles instead
  candles: 5,            // how many plain candles when age is null (1 to 9)

  /* ---------- 5. Photos (1 to 12, any shape) ------------------------------- */
  // Every photo is shown whole, never cropped. "caption" is optional: "" = none.
  // Only photo1.jpg and photo2.jpg are listed: photo3.jpg to photo5.jpg in the
  // folder are copies of them. To add a photo, put it in assets/images, copy the
  // example line below, remove the // in front of it and change the file name.
  // To remove a photo, delete its line.
  photos: [
    { src: "assets/images/photo1.jpg", caption: "" },
    { src: "assets/images/photo2.jpg", caption: "" },
    { src: "assets/images/photo3.jpg", caption: "" },
    { src: "assets/images/photo4.jpg", caption: "" },
  ],

  /* ---------- 6. Music ----------------------------------------------------- */
  music: {
    src: "assets/audio/hbd.mp3",   // "" = no music at all
    volume: 0.9,                   // 0 (silent) to 1 (full)
    // At the big moment the room sings "happy birthday dear ..." and her name
    // lights up exactly on the name. These three numbers fit hbd.mp3 only.
    // Using another song? Leave them alone: when your song is a different
    // length, the page notices and restarts your song from the top instead.
    nameAt: 50.36,                 // the second where hbd.mp3 sings the name
    beat: 0.673,                   // seconds per beat (89 beats a minute)
    songLength: 77.45              // how long hbd.mp3 is, in seconds
  },

  /* ---------- 7. Your message ---------------------------------------------- */
  // One line here = one line on a card. An EMPTY line starts the next card.
  // Up to 5 lines fit on a card; a longer card is split into smaller cards for you.
  // No empty lines at all? Then the lines are grouped into cards of about 3.
  // Every word is shown exactly as you type it.
  message: `
Happy birthday, Babe 🎂
Yes, I'm starting with the best part
This day is all yours

Today means a lot to me
because the world got you on this day
and I got lucky enough to love you

I hope you grow more and more
in your life, in your heart
in everything you dream of
and I'll be clapping the loudest

Just be happy, Babe
truly, madly, ridiculously happy
stay well
and stay with me

Life has its ups and downs
(mostly your hunger and my patience 😄)
but we'll climb every one of them together

I wish we stay together
always, like this
happy... and then even more happy
for lifetimes, not just years

I want you to feel
how deeply you are loved
and how appreciated you truly are
every single day, not only today

You deserve all the joy in the world
today and always
and if the world runs out
I'll make some more for you

May every goal you chase
turn into a goal you've achieved
and when you get tired
I'll be right here with snacks 🍫

Funny confession time...
I'd choose arguing with you
over winning with anyone else
(but I'm still right 99% of the time 😌)

Romantic confession time...
you are my favourite hello
my hardest goodbye
and my safest place

So blow the candles
make a wish
and I promise to be part of it
Happy birthday, Smitu
I love you, always ❤️
`,

  /* ---------- 7B. THE CARD PAGE (opens after "Open your card") -------------
     Everything on card.html is edited here. Same rules: change only the
     words between "quotes", keep the commas. */
  cardPage: {
    frontTitle: "Happy Birthday",     // big title on the closed card
    frontName: "Babe",                // pink name under it
    insideTitle: "Happy Birthday!",   // heading when the card is opened
    frontPhoto: "assets/images/memory1.jpg", // photo inside the front cover
    frontPhotoCaption: "Forever & Always",
    // the message that types itself inside the card (add/remove lines freely)
    lines: [
      "Happy birthday, Babe🎂! Keep growing, keep glowing, and may every goal you dream of come true.",
      "On your special day, I just want you to feel how deeply loved and appreciated you truly are.",
      "Ups and downs are part of life, but with you even the downs feel like a fun ride 😄",
      "You deserve all the joy in the world, today and always. Let's stay together, happier than ever, I love you, always ❤️"
    ],
    signOff: "With all my love,",
    signName: "Krips",               // YOUR name at the bottom of the card
    heartPopup: "You are my everything! ✨",   // shows when she taps the heart
    music: "card/b-home-song.mpeg",   // song on the card page. "" = none

    // "Our Memories" section below the card (1 to 8 photos)
    memoriesTitle: "Our Memories 📸",
    memoriesSub: "Every picture is a little piece of us.",
    memories: [
      { src: "assets/images/memory1.jpg", caption: "Us, always" },
      { src: "assets/images/memory2.jpg", caption: "My favourite moment" },
      { src: "assets/images/memory3.jpg", caption: "Just you and me" },
      { src: "assets/images/memory4.jpg", caption: "My happy place" }
    ],
    // quotes that change every 5 seconds (add/remove freely)
   quotes: [
  "I hope I get to celebrate a hundred more birthdays with you.",
  "More silly moments, random surprises, and unforgettable memories.",
  "I'll keep cheering for you, teasing you, and stealing your attention.",
  "May we always find reasons to laugh, even on the most ordinary days.",
  "You bring the butterflies, I'll bring the snacks. Deal? 😄"
],
    endLine: "Happy Birthday, Babe. Here's to many more memories together ❤️",
    credit: "Made with love by Krips ❤️",
    replayText: "↺ Watch the surprise again"
  },

  /* ---------- 8. Analytics (optional) -------------------------------------- */
  googleAnalyticsId: "",   // "" = no tracking script is loaded at all

  /* ---------- 9. Every word on the screen ---------------------------------- */
  // Reword or translate anything below. Words in {curly braces} are filled in
  // for you, so keep them as they are:
  //   {name} {nickname} {from} {lights} {age} {time} {date} {n} {total}
  // A line that uses {from} is simply not shown while "from" (part 2) is "".
  ui: {
    meta: {
      title: "Happy birthday, {name}"                     // the browser tab
    },
    chrome: {                                             // the thin bar at the top
      slate: "Scene {n} of {total}",
      soundHint: "(Sound on, if you can)",
      pauseMusic: "Pause music",
      playMusic: "Play music"
    },
    countdown: {                                          // only if birthdayDate is in the future
      slug: "INT. A DARK ROOM — NOT YET",
      lead: "Not yet, {nickname}.",
      line: "This room opens at midnight on your birthday.",
      oneDay: "{n} DAY",                                  // shown before the clock: 1 DAY 03:14:09
      manyDays: "{n} DAYS",                               // 2 DAYS 03:14:09
      hint: "(Leave this open. It starts by itself.)",
      timerLabel: "Time left until midnight"              // read aloud by screen readers
    },
    dark: {                                               // scene 1: the dark room
      slug: "INT. A DARK ROOM — {time}",
      leadOfficial: "It’s officially your birthday, {name}.",   // first hour of the day
      leadToday: "It’s your birthday, {name}.",                 // later on the birthday
      leadDefault: "Happy birthday, {name}.",                   // any other time
      line: "Every light in here is yours to turn on.",
      cordLabel: "Pull for the lights",
      cordAria: "Pull the cord to turn on the lights",
      cordHint: "(A tap works too.)",
      lightsUp: "(Lights up. It’s all for you.)",
      midnight: "(You came at midnight. Of course you did.)",
      playRecord: "Put the record on"
    },
    record: {                                             // scene 2: the record player
      playing: "(It’s your song today.)",
      blocked: "(No sound? Tap Play music, up top.)",
      missing: "(The record’s quiet tonight. The show goes on.)",
      projectorOn: "Turn on the projector"
    },
    projector: {                                          // scene 3: the photos
      starring: "STARRING",
      portraitAlt: "{name}",
      next: "Next photo",
      back: "Back",
      skip: "Skip to the cake",
      counter: "Photo {n} / {total}",
      photoAlt: "Photo {n} of {total}",
      captionHint: "(add a caption in config.js)",        // only seen with ?preview
      bringCake: "Bring out the cake"
    },
    cake: {                                               // scene 4: candles and the wish
      enter: "(Candles first. Then a wish.)",
      strike: "Strike a match",
      strikeHint: "(Tap it, or swipe the match along the box.)",
      light: "Light the candles",
      lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
      counter: "{n} of {total} lit",
      candleAria: "Light candle {n} of {total}",
      wish: "Make a wish. Take your time.",
      hold: "Hold to blow out the candles",
      holdLonger: "Hold it a little longer.",
      useMic: "or blow into your mic",
      micNote: "(Nothing is recorded.)",
      listening: "Blow now. I’m listening.",
      micFailed: "Couldn’t hear you. Hold the label instead."
    },
    peak: {                                               // scene 5: your name in lights
      title: "Happy birthday,",
      wishMade: "(Wish made at {time}. Don’t tell anyone.)",
      openCard: "Open your card",
      encore: "Light your name again",
      sr: "Happy birthday, {name}. Your name is in lights.",
      srCustom: "Happy birthday, {name}. The sign says {lights}."
    },
    card: {                                               // scene 6: the cue cards
      next: "Next card",
      back: "Back",
      counter: "{n} / {total}",
      cardLabel: "Card {n} of {total}",
      lightsOff: "Turn off the lights",
      readAll: "Read it all at once"
    },
    letter: {                                             // the whole message on one page
      heading: "For {nickname}",
      stamp: "({date} · {time})",
      signoff: "— {from}",
      save: "Save it as a picture",
      saved: "(Saved. Look in your downloads.)",
      savedIos: "(Press and hold the picture to keep it.)",
      close: "Close",
      fileName: "a-letter-for-{name}"
    },
    curtain: {                                            // scene 7: one light stays on
      direction: "(The show’s over. One light stays on for you.)",
      title: "Happy birthday, {name}.",
      playbill: "Opening night · {date} · {time}",
      credit: "Made with love by {from}",
      replay: "Start from the top",
      relight: "or light the candles again",
      reply: "Write back to {from}",
      replyNoName: "Write back"
    },
    rehearsal: {                                          // notes for YOU, only with ?preview
      heading: "REHEARSAL NOTES",
      start: "(Tap anywhere to start the show.)",
      roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
      photoFailed: "{file} didn’t load, so it’s skipped.",
      tooManyPhotos: "Only the first 12 photos are shown.",
      portraitFailed: "{file} didn’t load. The Starring slide shows the name only.",
      musicFailed: "{file} didn’t load. The show runs without music.",
      songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
      signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
      signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
      signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
      dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-01, so there’s no countdown.",
      cardSplit: "A card had more than 5 lines, so it was split to fit.",
      replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
      missingText: "Some words are missing in config.js: {key}.",
      unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
    }
  }
};
