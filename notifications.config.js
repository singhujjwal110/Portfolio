/* =========================================================
   NOTIFICATIONS — all the words (and timings) in one place.
   Edit the text freely; nothing else needs to change.
   - app: the small grey name above the title (leave it out to show your name)
   - {project} is replaced with a project's name
   - yes / no / button / later are the button labels
   ========================================================= */

const NOTIFY_SETTINGS = {
  gap: 20,                          // seconds between notifications (the rest wait their turn)
  duration: 6,                      // seconds a notification stays up (paused while the mouse is over it)
  maxStack: 3,                      // most notifications on screen at once
  remindLater: 120,                 // "Remind me later" brings a notification back once, after this many seconds
  firstDelay: 3,                    // seconds after the page loads before the welcome
  idle: 45,                         // seconds without any movement before "Still there?"
  typing: 2.2,                      // seconds of "typing…" before the Messages notification shows its line
  lateNight: { from: 23, to: 4 },   // the visitor's local hours that count as late night (11pm–4am)
};

const NOTIFICATIONS = {
  // first visit, 3 seconds after the page loads
  welcome: { title: "Hi there, welcome! 😊", body: "Glad you made it! Relax and enjoy exploring." },
  // someone who has been here before
  welcomeBack: { title: "Welcome back!", body: "You came back. That's a good sign 😄" },
  // visitor's clock says 11pm–4am
  lateNight: { title: "Browsing portfolios at midnight?", body: "Respect. Designers work late too 🌙" },
  // the first stroke on the desktop (paint kit, bottom left) — also says that paintings are shared with you
  painted: { title: "Ooh, an artist 🎨", body: "I get to see what you paint here. Undo anything you'd rather keep to yourself." },

  // a project window scrolled halfway
  rate: { title: "Be honest… do you like this one?", body: "{project}", yes: "👍", no: "👎" },
  liked: { title: "Knew it 😌", body: "I spent way too long on those details." },
  disliked: { title: "Fair!", body: "Try {project} instead →", button: "Open {project}" },
  // a project scrolled to the very end
  end: { title: "You made it to the end.", body: "Best compliment a designer can get 🫶", button: "Next project" },
  // a project scrolled through very fast
  speedrun: { title: "Speedrunning? 👀", body: "The good part is in the middle." },
  // 3 different projects opened
  crush: { title: "3 projects in…", body: "I think this is a crush 💜", button: "Say hi" },

  // Resume window or the Experience note opened
  fitCheck: { title: "Checking if I'm the right fit?", body: "Spoiler: perfect fit ✨", yes: "Let's talk", no: "Still checking" },
  // Resume / Experience closed without getting in touch (orange Reminders style)
  reminder: { app: "Reminders", title: "⏰ Reminder", body: "Don't let this designer slip away", yes: "Schedule a call", later: "Remind me later" },
  // Download pressed in the Resume window
  resumeSaved: { title: "Resume saved ✅", body: "It looks even better printed on your desk." },
  // email copied (Contact card, Contact menu, or selecting and copying it)
  emailCopied: { title: "Email copied 📋", body: "I usually reply within 24h." },

  // nothing moved for a while
  idle: { title: "Still there?", body: "Get a coffee ☕ I'll keep the windows open." },
  // the mouse leaves the page through the top (desktop only)
  exit: { title: "Leaving already?", body: "Leave a quick hello — 30 seconds 👋", button: "Say hi" },
  // Contact card opened (green Messages style: "typing…" first, then the line)
  contact: { app: "Messages", title: "Ujjwal Singh", typing: "Ujjwal is typing…", body: "Hey! 👋 Thanks for stopping by. Tell me what you're working on — I'd love to hear about it." },
};
