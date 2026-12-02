const CONFIG = {
  // 1. TICKET BOOTH DETAILS (Scene 1 — Unlocks scrolling when punched)
  passengerName: "My Favorite Boy", // or "Alex" / "My Love"
  ticketSubtitle: "One-Way Ticket to Christmas With You",
  trainNumber: "DEC-25",
  departureYear: "2026",
  destination: "Warm Hugs & Snowy Nights",
  punchButtonText: "Punch Ticket to Board ♡",

  // 2. COCOA SCENE HEADING & HINT (Scene 2 — Enlarged Cup + Window)
  cocoaSceneHeading: "Carriage 02 • Cozy Cocoa For Two",
  cocoaHintText: "Make your cup extra sweet with cream & marshmallows, then scroll ↓",
  cocoaCaption: "Warming up before our trip",

  // 3. JOURNAL GATE SCENE (Scene 3 — Window Cabin + Centered Closed Journal)
  journalGateHeading: "Carriage 03 • Our Love Story",
  journalCoverTitle: "Us in 2026",
  journalCoverSubtitle: "Moments I Hold Close ♥",
  unlockJournalText: "Open Our Journal",

  // 4. OPEN JOURNAL SPREADS (Scene 4 — Hidden until "Unlock Journal" is clicked)
  // Tip: Put your photos in the 'assets/' folder (e.g., "assets/photo1.jpg").
  // Leave image empty ("") to use the built-in winter art!
    journalPages: [
    {
      image: "assets/photo1.jpg", // Warm lamp light, looking up at him in a suit
      placeholderTheme: "snowy-lantern",
      polaroidDate: "Chapter I • The Beginning",
      polaroidCaption: "The way you look at me ✨",
      noteTitle: "My Favorite View,",
      noteText: "Even in a crowded room or under a quiet lamp, you have this way of making me feel like the only person in the world. Thank you for always looking at me with so much warmth and love.",
      doodle: "❄️"
    },
    {
      image: "assets/photo2.jpg", // Record store with vinyl cover
      placeholderTheme: "starry-window",
      polaroidDate: "Chapter II • Our Soundtrack",
      polaroidCaption: "Every love song reminds me of you",
      noteTitle: "Our Little Dates,",
      noteText: "Whether we’re browsing old records or doing absolutely nothing at all, every moment turns into my favorite memory just because I’m spending it with you.",
      doodle: "🎶"
    },
    {
      image: "assets/photo3.jpg", // Hands forming a heart
      placeholderTheme: "cozy-cocoa",
      polaroidDate: "Chapter III • Always Yours",
      polaroidCaption: "My hand fits best in yours ♡",
      noteTitle: "Right Where I Belong,",
      noteText: "No matter how cold the winter gets or how crazy life becomes, holding your hand always feels like coming home. Thank you for being my safest place.",
      doodle: "🎄"
    },
    {
      image: "assets/photo4.jpg", // Black & white train window sharing earphones
      placeholderTheme: "midnight-pine",
      polaroidDate: "Chapter IV • Late Night Laughs",
      polaroidCaption: "Two earphones, one heartbeat",
      noteTitle: "The Best Kind of Magic,",
      noteText: "It’s the rainy train rides, sharing the same playlist, and laughing until our stomachs hurt that I treasure most. Nobody makes me smile the way you do.",
      doodle: "🕯️"
    },
    {
      image: "assets/photo5.jpg", // Sunset lift in the pink dress
      placeholderTheme: "north-star",
      polaroidDate: "Christmas Eve • Forever",
      polaroidCaption: "Merry Christmas, my love ♥",
      noteTitle: "To Every Year Ahead,",
      noteText: "You lift me up in every possible way, and loving you has been the greatest gift of my entire year. Here’s to a lifetime of sunsets, midnight train rides, and Christmases together.",
      doodle: "🎁"
    }
  ],

  // 5. AUDIO SETTINGS
  // Optional: Drop your own .mp3 file into the assets/ folder and set its path below.
  customMusicPath: "assets/song.mp3", // Leave empty ("") to use the default music

  // 6. BRANDING
  brandName: "DEARLINK",
  brandUrl: "https://dearlink.carrd.co",
  closingSignature: "With warmth & stardust ♥"
};
