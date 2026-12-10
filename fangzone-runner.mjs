// runner/runner.ts
import { createSign } from "node:crypto";

// runner/localization-stub.ts
function getLocales() {
  return [{ languageCode: "de" }];
}

// src/lib/i18n.en.ts
var en = {
  "Lobby": "Lobby",
  "Vorsprung": "Head start",
  "Jagd l\xE4uft": "Hunt on",
  "Beendet": "Finished",
  "Du": "You",
  "Noch keine Gruppe": "No group yet",
  "Erstelle eine Gruppe oder tritt mit einem Code bei, um loszuspielen.": "Create a group or join one with a code to start playing.",
  "Zur Gruppe": "Go to group",
  "Disqualifiziert": "Disqualified",
  "Gefangen": "Caught",
  "Im Gef\xE4ngnis": "In jail",
  "Ausgeschieden": "Out",
  "Frei": "Free",
  "Ping": "Ping",
  "Entfernung": "Distance",
  "H\xF6he": "Altitude",
  "Et.": "fl.",
  "Tempo": "Speed",
  "Akku": "Battery",
  "Position vom Ping {ago}": "Position from ping {ago}",
  "Aktualisiert {ago}": "Updated {ago}",
  "Karte": "Map",
  "Spiel": "Game",
  "Chat": "Chat",
  "Gruppe": "Group",
  "Schiri": "Referee",
  "Fangen": "Catch",
  "Video ansehen": "Watch video",
  "1 Stimme": "1 vote",
  "{n} Stimmen": "{n} votes",
  "Umfrage erstellen": "Create poll",
  "Frage": "Question",
  "z. B. Wo treffen wir uns?": "e.g. Where do we meet?",
  "Option {n}": "Option {n}",
  "Option hinzuf\xFCgen": "Add option",
  "Umfrage senden": "Send poll",
  "Sticker": "Stickers",
  "Spielfeld": "Play area",
  "{n} von mind. 3 Punkten": "{n} of at least 3 points",
  "Fehler": "Error",
  "Zone l\xF6schen?": "Delete zone?",
  "Abbrechen": "Cancel",
  "L\xF6schen": "Delete",
  "Nur Admins k\xF6nnen Zonen bearbeiten": "Only admins can edit zones",
  "Tippe auf das Ziel der Zone": "Tap the zone's destination",
  "Tippe auf die Karte f\xFCr den Mittelpunkt": "Tap the map to set the center",
  "Tippe Punkte auf die Karte (mind. 3)": "Tap points on the map (at least 3)",
  "Zone bearbeiten": "Edit zone",
  "Neue Zone": "New zone",
  "Name der Zone": "Zone name",
  "Safe": "Safe",
  "Sperre": "No-go",
  "Gef\xE4ngnis": "Jail",
  "Kreis": "Circle",
  "Vieleck": "Polygon",
  "Radius": "Radius",
  "Zone bewegt sich": "Zone moves",
  "Wandert w\xE4hrend des Spiels zu einem Ziel.": "Moves to a destination during the game.",
  "Tippe auf die Karte \u2026": "Tap the map \u2026",
  "Ziel auf der Karte setzen": "Set destination on map",
  "Start nach": "Starts after",
  "Ankunft nach": "Arrives after",
  "Zone schrumpft": "Zone shrinks",
  "Wird mit der Zeit kleiner \u2013 wie bei Battle Royale.": "Gets smaller over time \u2013 like battle royale.",
  "Endgr\xF6\xDFe": "Final size",
  "Fertig nach": "Done after",
  "Zeiten z\xE4hlen ab Spielstart (inklusive Vorsprung).": "Times count from game start (including head start).",
  "Aktiv": "Active",
  "Speichern": "Save",
  "Gehe auf console.firebase.google.com und erstelle ein neues Projekt.": "Go to console.firebase.google.com and create a new project.",
  "Unter \u201EAuthentication\u201C \u2192 \u201EAnmeldemethode\u201C den Anbieter \u201EAnonym\u201C aktivieren.": "Under \u201CAuthentication\u201D \u2192 \u201CSign-in method\u201D, enable the \u201CAnonymous\u201D provider.",
  "\u201EFirestore Database\u201C erstellen (Region z. B. europe-west3) und die Regeln aus firestore.rules einf\xFCgen.": "Create a \u201CFirestore Database\u201D (e.g. region europe-west3) and paste the rules from firestore.rules.",
  "\u201EStorage\u201C aktivieren (f\xFCr Fotos, Videos und Sprachnachrichten) und storage.rules einf\xFCgen.": "Enable \u201CStorage\u201D (for photos, videos and voice messages) and paste storage.rules.",
  "Projekteinstellungen \u2192 \u201EApp hinzuf\xFCgen\u201C \u2192 Web (</>) \u2192 die Konfigurationswerte kopieren.": "Project settings \u2192 \u201CAdd app\u201D \u2192 Web (</>) \u2192 copy the config values.",
  "Im Projektordner .env.example zu .env kopieren, die Werte eintragen und \u201Enpx expo start\u201C neu starten.": "In the project folder copy .env.example to .env, fill in the values and restart \u201Cnpx expo start\u201D.",
  "Fast geschafft!": "Almost there!",
  "Die Verbindung zu Firebase hat nicht geklappt. Pr\xFCfe, ob \u201EAnonym\u201C unter Authentication aktiviert ist.": "Couldn't connect to Firebase. Check that \u201CAnonymous\u201D is enabled under Authentication.",
  "Fangzone braucht eine kostenlose Firebase-Datenbank, damit alle Spieler ihre Standorte live teilen k\xF6nnen. Das dauert etwa 10 Minuten.": "Fangzone needs a free Firebase database so all players can share their live locations. This takes about 10 minutes.",
  "Die ausf\xFChrliche Anleitung steht in der Datei README.md im Projektordner.": "Detailed instructions are in README.md in the project folder.",
  "Verstecken, Fangen & Manhunt \u2013 in echt.": "Hide & seek, tag & manhunt \u2013 in real life.",
  "Live-Standorte auf der Karte": "Live locations on the map",
  "Fangen per Knopfdruck im Fangradius": "Catch with one tap inside the catch radius",
  "Eigene Zonen \u2013 auch bewegend & schrumpfend": "Custom zones \u2013 even moving & shrinking",
  "Schiedsrichter mit voller \xDCbersicht": "Referee with full overview",
  "Gruppenchat mit Fotos, Sprachnachrichten & Umfragen": "Group chat with photos, voice messages & polls",
  "Los geht\u2019s": "Let's go",
  "Wie hei\xDFt du?": "What's your name?",
  "So sehen dich die anderen auf der Karte und im Chat.": "This is how others see you on the map and in chat.",
  "Dein Name": "Your name",
  "Deine Farbe": "Your color",
  "Weiter": "Next",
  "Berechtigungen": "Permissions",
  "Damit das Spiel funktioniert, braucht Fangzone ein paar Freigaben. Dein Standort wird nur mit deiner Gruppe geteilt.": "Fangzone needs a few permissions to work. Your location is only shared with your group.",
  "Standort": "Location",
  "F\xFCr die Karte, den Fangradius und Zonen.": "For the map, catch radius and zones.",
  "Erlauben": "Allow",
  "Standort im Hintergrund": "Background location",
  "Damit du auch mit gesperrtem Handy im Spiel bleibst. W\xE4hle \u201EImmer erlauben\u201C.": "So you stay in the game with your phone locked. Choose \u201CAlways allow\u201D.",
  "Mitteilungen": "Notifications",
  "Warnungen wie \u201EJ\xE4ger in der N\xE4he\u201C, Pings und F\xE4nge.": "Alerts like \u201Chunter nearby\u201D, pings and catches.",
  "Sicherheit zuerst: Achte auf den Verkehr, betritt keine Privatgrundst\xFCcke und halte dich an alle Gesetze. Spielt nur mit Leuten, die zugestimmt haben, ihren Standort zu teilen.": "Safety first: watch for traffic, stay off private property and obey all laws. Only play with people who agreed to share their location.",
  "Fertig": "Done",
  "Du kannst das alles sp\xE4ter im Profil \xE4ndern.": "You can change all of this later in your profile.",
  "Verbinde \u2026": "Connecting \u2026",
  "Profil": "Profile",
  "Name": "Name",
  "Sprache": "Language",
  "Auch im Hintergrund teilen": "Share in the background too",
  "Empfohlen: Das Spiel l\xE4uft weiter, wenn dein Handy gesperrt ist. Braucht \u201EImmer erlauben\u201C und einen eigenen App-Build (nicht Expo Go).": "Recommended: the game keeps running while your phone is locked. Needs \u201CAlways allow\u201D and your own app build (not Expo Go).",
  "Hintergrund-Standort nicht erlaubt": "Background location not allowed",
  "\xD6ffne die Einstellungen und w\xE4hle \u201EImmer\u201C.": "Open Settings and choose \u201CAlways\u201D.",
  "Status": "Status",
  "Hintergrund aktiv": "Background active",
  "Nur bei offener App": "Only while app is open",
  "Aus": "Off",
  "System-Einstellungen \xF6ffnen": "Open system settings",
  "Mitteilungen erlauben": "Allow notifications",
  "Mitteilungen aktiv": "Notifications on",
  "Mitteilungen sind aus": "Notifications are off",
  "Test-Meldung anzeigen": "Show test alert",
  "\u26A0\uFE0F J\xE4ger in der N\xE4he!": "\u26A0\uFE0F Hunter nearby!",
  "ca. 42 m entfernt": "about 42 m away",
  "\xDCber": "About",
  "Spielt fair, achtet auf euch und andere und haltet euch an alle Gesetze.": "Play fair, look out for yourselves and others, and obey all laws.",
  "Spieler nicht gefunden.": "Player not found.",
  "Zur\xFCck": "Back",
  "Nur Schiedsrichter und Admins sehen diese Details.": "Only referees and admins can see these details.",
  "Kopiert": "Copied",
  "Koordinaten in der Zwischenablage.": "Coordinates copied to clipboard.",
  "aufgedeckt": "revealed",
  "Alles in Ordnung": "All good",
  "Exakter Standort": "Exact location",
  "Kopieren": "Copy",
  "Breitengrad": "Latitude",
  "L\xE4ngengrad": "Longitude",
  "Genauigkeit": "Accuracy",
  "H\xF6he \xFC. NN": "Altitude (MSL)",
  "Richtung": "Heading",
  "Letztes Update": "Last update",
  "nie": "never",
  "App-Status": "App state",
  "Testspieler": "Test player",
  "Hintergrund": "Background",
  "Vordergrund": "Foreground",
  "Uhrzeit": "Time",
  "Diese Runde": "This round",
  "Strecke": "Distance",
  "Max. Tempo": "Top speed",
  "F\xE4nge": "Catches",
  "Verst\xF6\xDFe": "Violations",
  "Keine.": "None.",
  "Verwarnen": "Warn",
  "Standort 5 min f\xFCr alle aufdecken": "Reveal location to everyone for 5 min",
  "Als gefangen markieren": "Mark as caught",
  "Ins Gef\xE4ngnis": "Send to jail",
  "Freilassen": "Release",
  "Disqualifizieren": "Disqualify",
  "{name} disqualifizieren?": "Disqualify {name}?",
  "Die Person scheidet aus dieser Runde aus.": "This person is out for this round.",
  "Entscheidung des Schiedsrichters": "Referee's decision",
  "Verwarnung f\xFCr {name}": "Warning for {name}",
  "Spielfeld verlassen": "Left play area",
  "Fahrzeug benutzt": "Used a vehicle",
  "GPS ausgeschaltet": "Turned off GPS",
  "Unsportlich": "Unsporting",
  "Grund": "Reason",
  "Beitreten fehlgeschlagen": "Couldn't join",
  "Spiel mit mir in Fangzone! Tritt meiner Gruppe \u201E{name}\u201C bei mit dem Code: {code}": "Play Fangzone with me! Join my group \u201C{name}\u201D with the code: {code}",
  "Rolle": "Role",
  "Zum Admin machen": "Make admin",
  "Admin-Rechte entziehen": "Remove admin rights",
  "Details & Standort": "Details & location",
  "Testspieler entfernen": "Remove test player",
  "Aus der Gruppe entfernen": "Remove from group",
  "{name} entfernen?": "Remove {name}?",
  "Entfernen": "Remove",
  "Meine Gruppen": "My groups",
  "Gedr\xFCckt halten zum Sortieren": "Hold to reorder",
  "Mitglieder": "members",
  "Spiel l\xE4uft": "Game running",
  "Du bist noch in keiner Gruppe.": "You're not in a group yet.",
  "Erstellen": "Create",
  "Beitreten": "Join",
  "Freunde einladen": "Invite friends",
  "Beitritts-Code": "Join code",
  "Code teilen": "Share code",
  "Dein Standort wird nicht geteilt. Erlaube den Standortzugriff in den Einstellungen.": "Your location isn't being shared. Allow location access in Settings.",
  "Dein Standort wird nur geteilt, solange die App offen ist. F\xFCr Hintergrund-Tracking siehe Profil.": "Your location is only shared while the app is open. See Profile for background tracking.",
  "Niemand": "Nobody",
  "du": "you",
  "Besitzer": "Owner",
  "Admin": "Admin",
  "kein Standort": "no location",
  "Verwaltung": "Management",
  "Teams zuf\xE4llig verteilen": "Shuffle teams",
  "Testspieler hinzuf\xFCgen": "Add test players",
  "Bots, die herumlaufen \u2013 zum Ausprobieren ohne Freunde.": "Bots that walk around \u2013 to try it out without friends.",
  "Gruppe umbenennen": "Rename group",
  "Gruppe verlassen": "Leave group",
  "Gruppe verlassen?": "Leave group?",
  "Verlassen": "Leave",
  "Gruppe l\xF6schen": "Delete group",
  "Gruppe endg\xFCltig l\xF6schen?": "Delete group permanently?",
  "Das kann nicht r\xFCckg\xE4ngig gemacht werden.": "This can't be undone.",
  "Neue Gruppe": "New group",
  "z. B. Manhunt Freitag": "e.g. Friday Manhunt",
  "Gruppe erstellen": "Create group",
  "Gruppe beitreten": "Join group",
  "Code": "Code",
  "Anzahl {h}": "Number of {h}",
  "Schiedsrichter und Zuschauer bleiben, wie sie sind.": "Referees and spectators stay as they are.",
  "Verteilen": "Shuffle",
  "Testspieler bewegen sich nur, solange deine App ge\xF6ffnet ist.": "Test players only move while your app is open.",
  "Alle Testspieler entfernen": "Remove all test players",
  "Kein Standort": "No location",
  "Testspieler erscheinen um deinen Standort herum. Erlaube zuerst den Standortzugriff.": "Test players appear around your location. Allow location access first.",
  "Regeln & Start": "Rules & start",
  "Zonen": "Zones",
  "Spiel kann nicht starten": "Can't start the game",
  "Zeitlimit": "Time limit",
  "Wenn die Zeit abl\xE4uft, gewinnen die Verstecker.": "When time runs out, the hiders win.",
  "Spiel l\xE4uft, bis alle gefangen sind oder ein Admin beendet.": "Game runs until everyone is caught or an admin ends it.",
  "Spielzeit": "Game time",
  "Zeit f\xFCr die {v}, sich zu verstecken": "Time for the {v} to hide",
  "Spiel starten": "Start game",
  "Ein Admin startet das Spiel.": "An admin starts the game.",
  "Spiel vorzeitig beenden": "End game early",
  "Spiel beenden?": "End game?",
  "Die aktuelle Runde wird sofort beendet.": "The current round ends immediately.",
  "Beenden": "End",
  "Spiel beendet": "Game over",
  "Neue Runde einrichten": "Set up new round",
  "Spielmodus": "Game mode",
  "Der Modus kann w\xE4hrend eines Spiels nicht ge\xE4ndert werden.": "The mode can't be changed during a game.",
  "Fangradius": "Catch radius",
  "So nah muss man dran sein (GPS-Ungenauigkeit wird etwas ausgeglichen).": "How close you need to be (GPS inaccuracy is partly compensated).",
  "Wie wird gefangen?": "How are players caught?",
  "Knopf": "Button",
  "Automatisch": "Automatic",
  "Melden": "Report",
  "J\xE4ger dr\xFCckt \u201EFangen\u201C, die App pr\xFCft den Abstand.": "Hunter taps \u201CCatch\u201D, the app checks the distance.",
  "Bleibt ein J\xE4ger einige Sekunden im Fangradius, ist man automatisch gefangen.": "If a hunter stays within the catch radius for a few seconds, you're caught automatically.",
  "J\xE4ger meldet einen Fang, der Verstecker oder Schiri best\xE4tigt ihn.": "Hunter reports a catch, the hider or referee confirms it.",
  "Zeit im Radius": "Time in radius",
  "Schiri muss F\xE4nge best\xE4tigen": "Referee must confirm catches",
  "Jeder Fang wartet, bis ein Schiedsrichter ihn pr\xFCft.": "Every catch waits until a referee reviews it.",
  "Kein Zur\xFCckfangen": "No tag-backs",
  "Sperre nach einem Fang": "Cooldown after a catch",
  "Befreien erlaubt": "Jailbreak allowed",
  "Freie R\xE4uber befreien alle, wenn sie das Gef\xE4ngnis betreten.": "Free robbers release everyone by entering the jail.",
  "Team selbst w\xE4hlen": "Pick own team",
  "Spieler d\xFCrfen in der Lobby ihr Team wechseln.": "Players may switch teams in the lobby.",
  "Sichtbarkeit auf der Karte": "Map visibility",
  "{h} sehen {v}": "{h} see {v}",
  "Live": "Live",
  "Pings": "Pings",
  "Gar nicht": "Not at all",
  "Ping alle": "Ping every",
  "{v} sehen {h}": "{v} see {h}",
  "Nur N\xE4he-Warnung": "Proximity alert only",
  "Warnung ab": "Alert within",
  "Schiedsrichter sehen immer alle Spieler exakt und live.": "Referees always see all players exactly and live.",
  "Fairplay & Schiedsrichter": "Fair play & referee",
  "Tempolimit": "Speed limit",
  "Schneller als das wird als Regelversto\xDF gemeldet (gegen Rad/Auto).": "Faster than this is reported as a violation (against bikes/cars).",
  "aus": "off",
  "GPS gilt als veraltet nach": "GPS counts as stale after",
  "Zone verlassen = aufgedeckt": "Leaving the zone = revealed",
  "Wer das Spielfeld verl\xE4sst, ist 2 Minuten f\xFCr alle sichtbar.": "Anyone leaving the play area is visible to all for 2 minutes.",
  "Standort senden alle": "Send location every",
  "K\xFCrzer = genauer, aber mehr Akkuverbrauch.": "Shorter = more accurate, but uses more battery.",
  "Eigene Regeln": "House rules",
  "Noch keine Regeln.": "No rules yet.",
  "Neue Regel hinzuf\xFCgen \u2026": "Add a new rule \u2026",
  "Haltet euch an alle Gesetze und achtet auf eure Sicherheit und die eurer Mitmenschen.": "Obey all laws and look out for your own safety and that of others.",
  "bewegt sich": "moves",
  "schrumpft auf {p} %": "shrinks to {p} %",
  "Neue Zone zeichnen": "Draw new zone",
  "Noch keine Zonen": "No zones yet",
  "Zeichne ein Spielfeld, Safe-Zonen, Sperrzonen oder ein Gef\xE4ngnis \u2013 als Kreis oder Vieleck, auch bewegend und schrumpfend.": "Draw a play area, safe zones, no-go zones or a jail \u2013 as a circle or polygon, even moving and shrinking.",
  "aktiv": "active",
  "Gestrichelte Linien zeigen, wohin sich eine Zone bewegt oder wie klein sie wird.": "Dashed lines show where a zone moves to or how small it gets.",
  "Schiri-Zentrale": "Referee HQ",
  "Nur f\xFCr Schiedsrichter": "Referees only",
  "Schiedsrichter sehen alle Standorte exakt und live, pr\xFCfen F\xE4nge und Regelverst\xF6\xDFe.": "Referees see all locations exactly and live, and review catches and violations.",
  "Ich werde Schiedsrichter": "Become referee",
  "Exakte Live-Standorte aller Spieler": "Exact live locations of all players",
  "Replay": "Replay",
  "online": "online",
  "auff\xE4llig": "flagged",
  "frei": "free",
  "Noch keine Spieler.": "No players yet.",
  "OK": "OK",
  "Tippen: Details \xB7 Lange dr\xFCcken: Karte folgt dem Spieler": "Tap: details \xB7 Long press: map follows player",
  "Zu pr\xFCfen": "To review",
  "Keine offenen F\xE4nge.": "No open catches.",
  "Vom Schiri abgelehnt": "Rejected by referee",
  "Entschieden": "Decided",
  "Noch nichts.": "Nothing yet.",
  "gepr\xFCft von {n}": "reviewed by {n}",
  "gemeldet": "reported",
  "automatisch": "automatic",
  "Abstand beim Fang": "Distance at catch",
  "Abstand jetzt": "Distance now",
  "Vom Verstecker bestritten": "Disputed by hider",
  "Best\xE4tigen": "Confirm",
  "Ablehnen": "Reject",
  "Verwarnung erteilen": "Issue warning",
  "Offen": "Open",
  "Keine offenen Verst\xF6\xDFe. \u{1F44D}": "No open violations. \u{1F44D}",
  "Erledigt & Strafen": "Resolved & penalties",
  "Wen verwarnen?": "Warn whom?",
  "Sperrzone betreten": "Entered no-go zone",
  "Noch keine Runde": "No round yet",
  "Nach dem Start kannst du hier jede Bewegung nachverfolgen.": "After the start you can follow every move here.",
  "Punkte": "points",
  "Der Verlauf wird w\xE4hrend des Spiels etwa alle {s} Sekunden gespeichert.": "History is saved about every {s} seconds during the game.",
  "Nicht gesendet": "Not sent",
  "Video wird hochgeladen \u2026": "Uploading video \u2026",
  "Foto wird hochgeladen \u2026": "Uploading photo \u2026",
  "Upload fehlgeschlagen": "Upload failed",
  "Ist Firebase Storage eingerichtet? ({msg})": "Is Firebase Storage set up? ({msg})",
  "Kamera nicht erlaubt": "Camera not allowed",
  "Erlaube den Kamerazugriff in den Einstellungen.": "Allow camera access in Settings.",
  "Mikrofon nicht erlaubt": "Microphone not allowed",
  "Erlaube den Mikrofonzugriff in den Einstellungen.": "Allow microphone access in Settings.",
  "Aufnahme nicht m\xF6glich": "Can't record",
  "Sprachnachricht wird gesendet \u2026": "Sending voice message \u2026",
  "Sprachnachricht fehlgeschlagen": "Voice message failed",
  "Noch keine Nachrichten. Sag Hallo!": "No messages yet. Say hi!",
  "Loslassen zum Senden": "Release to send",
  "Nachricht \u2026": "Message \u2026",
  "Senden": "Send",
  "Foto oder Video aus Galerie": "Photo or video from library",
  "Kamera": "Camera",
  "Umfrage": "Poll",
  "Nachricht": "Message",
  "Keine Gruppe": "No group",
  "Standort aus": "Location off",
  "N\xE4chster Ping": "Next ping",
  "{role} in der N\xE4he": "{role} nearby",
  "sehr nah": "very close",
  "nah": "close",
  "Du bist au\xDFerhalb des Spielfelds!": "You're outside the play area!",
  "Gruppe w\xE4hlen": "Choose group",
  "Gruppe erstellen oder beitreten": "Create or join a group",
  "Du bist": "You are",
  "Der F\xE4nger!": "It!",
  "{n} F\xE4nge": "{n} catches",
  "Das Spiel hat noch nicht begonnen. Ein Admin startet es im Tab \u201ESpiel\u201C.": "The game hasn't started yet. An admin starts it in the \u201CGame\u201D tab.",
  "Spiel vorbei": "Game over",
  "Wurdest du gefangen?": "Were you caught?",
  "{name} meldet einen Fang": "{name} reports a catch",
  "Ja, stimmt": "Yes, true",
  "Nein": "No",
  "Bestritten \u2013 der Schiri entscheidet.": "Disputed \u2013 the referee decides.",
  "Dein Ziel": "Your target",
  "Vorsprung \u2026": "Head start \u2026",
  "Melden unten": "Report below",
  "FANGEN": "CATCH",
  "{name} ist im Fangradius!": "{name} is within catch radius!",
  "Jemand ist im Fangradius!": "Someone is within catch radius!",
  "N\xE4chstes Ziel: {name} \xB7 {d}": "Nearest target: {name} \xB7 {d}",
  "Niemand im Fangradius ({r} m)": "Nobody within catch radius ({r} m)",
  "Fangradius: {r} m": "Catch radius: {r} m",
  "Automatisches Fangen ist aktiv ({s} s im Radius).": "Automatic catching is on ({s} s in radius).",
  "Fang melden": "Report catch",
  "{n} Meldung(en) warten auf Best\xE4tigung.": "{n} report(s) awaiting confirmation.",
  "{name} gemeldet \u2013 Schiri pr\xFCft": "{name} reported \u2013 referee reviewing",
  "{name} gefangen!": "{name} caught!",
  "Abstand: {d}": "Distance: {d}",
  "Tippe auf \u201EFang melden\u201C, wenn du sicher bist.": "Tap \u201CReport catch\u201D if you're sure.",
  "Lauf! {name} ist gerade dran.": "Run! {name} is it.",
  "Du siehst nicht, wo die J\xE4ger sind. Bleib wachsam!": "You can't see where the hunters are. Stay alert!",
  "Du bist gerade f\xFCr alle sichtbar!": "You're currently visible to everyone!",
  "Ich wurde gefangen": "I was caught",
  "Du bist im Gef\xE4ngnis. Geh zur Gef\xE4ngnis-Zone \u2013 ein freier R\xE4uber kann dich befreien.": "You're in jail. Go to the jail zone \u2013 a free robber can release you.",
  "Du bist raus. Schau zu und feuere dein Team an!": "You're out. Watch and cheer for your team!",
  "Zeit als F\xE4nger": "Time as it",
  "Spieler": "Players",
  "F\xE4nge dieser Runde": "Catches this round",
  "Noch keine F\xE4nge.": "No catches yet.",
  "Wen hast du gefangen?": "Whom did you catch?",
  "Die Person (oder der Schiri) muss den Fang best\xE4tigen.": "That person (or the referee) has to confirm the catch.",
  "Gemeldet": "Reported",
  "Warte auf Best\xE4tigung durch {name} oder den Schiri.": "Waiting for confirmation by {name} or the referee.",
  "Wer hat dich gefangen?": "Who caught you?",
  "Fair play! Der Fang wird sofort gewertet.": "Fair play! The catch counts immediately.",
  "Keine J\xE4ger in Sicht": "No hunters in sight",
  "GEFAHR \u2013 J\xE4ger ganz nah!": "DANGER \u2013 hunter very close!",
  "J\xE4ger kommen n\xE4her": "Hunters getting closer",
  "Alles ruhig": "All quiet",
  "selbst gemeldet": "self-reported",
  "Meine Gruppe": "My group",
  "{name} hat die Gruppe erstellt.": "{name} created the group.",
  "Bitte gib einen g\xFCltigen Code ein.": "Please enter a valid code.",
  "Diesen Code gibt es nicht.": "This code doesn't exist.",
  "{name} ist der Gruppe beigetreten.": "{name} joined the group.",
  "gerade eben": "just now",
  "vor {n} s": "{n} s ago",
  "vor {n} min": "{n} min ago",
  "vor {n} h": "{n} h ago",
  "vor {n} Tagen": "{n} days ago",
  "Kein GPS": "No GPS",
  "GPS alt": "GPS stale",
  "Au\xDFerhalb": "Outside",
  "Sperrzone": "No-go zone",
  "Safe-Zone": "Safe zone",
  "Keine Fahrzeuge (Fahrrad, Roller, Bus, Auto) \u2013 nur zu Fu\xDF.": "No vehicles (bike, scooter, bus, car) \u2013 on foot only.",
  "Keine Privatgrundst\xFCcke, Geb\xE4ude nur mit Erlaubnis.": "No private property, buildings only with permission.",
  "Gefangen ist man durch Antippen oder wenn die App den Fang best\xE4tigt.": "You're caught when tagged or when the app confirms the catch.",
  "Standort immer an lassen. Wer GPS ausschaltet, wird disqualifiziert.": "Keep location on at all times. Turning off GPS means disqualification.",
  "Haltet euch an Gesetze und Verkehrsregeln. Sicherheit geht vor!": "Obey laws and traffic rules. Safety first!",
  "Manhunt": "Manhunt",
  "Verstecken mit Live-Karte": "Hide & seek with live map",
  "J\xE4ger suchen die Verstecker. Pings verraten regelm\xE4\xDFig ihre Position. Gefangene scheiden aus. J\xE4ger gewinnen, wenn alle gefangen sind \u2013 Verstecker, wenn die Zeit abl\xE4uft.": "Hunters search for the hiders. Pings regularly reveal their position. Caught players are out. Hunters win when everyone is caught \u2013 hiders win when time runs out.",
  "J\xE4ger": "Hunters",
  "Verstecker": "Hiders",
  "Einer ist dran": "One person is it",
  "Eine Person ist der F\xE4nger. Wer gefangen wird, ist selbst dran. Kein Zur\xFCckfangen f\xFCr ein paar Sekunden. Am Ende verliert, wer am l\xE4ngsten F\xE4nger war.": "One person is it. Whoever gets tagged becomes it. No tag-backs for a few seconds. At the end, whoever was it the longest loses.",
  "F\xE4nger": "It",
  "L\xE4ufer": "Runners",
  "R\xE4uber & Gendarm": "Cops & Robbers",
  "Mit Gef\xE4ngnis & Befreien": "With jail & jailbreak",
  "Gendarmen fangen R\xE4uber und schicken sie ins Gef\xE4ngnis (Gef\xE4ngnis-Zone). Freie R\xE4uber k\xF6nnen alle befreien, indem sie die Gef\xE4ngnis-Zone betreten. Gendarmen gewinnen, wenn alle sitzen.": "Cops catch robbers and send them to jail (jail zone). Free robbers can release everyone by entering the jail zone. Cops win when everyone is locked up.",
  "Gendarm": "Cops",
  "R\xE4uber": "Robbers",
  "Infektion": "Infection",
  "Gefangene werden J\xE4ger": "Caught players become hunters",
  "Wer gefangen wird, wechselt sofort ins J\xE4ger-Team. Die Jagd wird immer gr\xF6\xDFer. Der letzte \xDCberlebende ist der Held \u2013 oder die Verstecker halten bis zum Ende durch.": "Whoever is caught joins the hunters right away. The hunt keeps growing. The last survivor is the hero \u2013 or the hiders hold out until the end.",
  "Infizierte": "Infected",
  "\xDCberlebende": "Survivors",
  "Senior Assassin": "Senior Assassin",
  "Jeder jagt jeden": "Everyone hunts everyone",
  "Jeder bekommt ein geheimes Ziel. F\xE4ngst du dein Ziel, \xFCbernimmst du dessen Ziel. Wer zuletzt \xFCbrig ist, gewinnt.": "Everyone gets a secret target. Catch your target and you inherit their target. Last one standing wins.",
  "Assassine": "Assassins",
  "Schiedsrichter": "Referee",
  "Zuschauer": "Spectator",
  "Alle m\xFCssen innerhalb bleiben. Verlassen wird gemeldet.": "Everyone must stay inside. Leaving is reported.",
  "Hier kann niemand gefangen werden.": "Nobody can be caught here.",
  "Darf nicht betreten werden. Betreten wird gemeldet.": "Must not be entered. Entering is reported.",
  "Gefangene R\xE4uber warten hier. Freie R\xE4uber befreien sie durch Betreten.": "Caught robbers wait here. Free robbers release them by entering.",
  "\u{1F3C3} {a} hat {b} erwischt \u2013 {b} ist jetzt dran!": "\u{1F3C3} {a} tagged {b} \u2013 {b} is it now!",
  "\u{1F9DF} {a} hat {b} infiziert!": "\u{1F9DF} {a} infected {b}!",
  "\u{1F693} {a} hat {b} verhaftet \u2013 ab ins Gef\xE4ngnis!": "\u{1F693} {a} arrested {b} \u2013 off to jail!",
  "\u{1F5E1}\uFE0F {a} hat {b} ausgeschaltet!": "\u{1F5E1}\uFE0F {a} took out {b}!",
  "\u{1F3AF} {a} hat {b} gefangen!": "\u{1F3AF} {a} caught {b}!",
  "{name} ist als Letzte\xB7r \xFCbrig und gewinnt!": "{name} is the last one standing and wins!",
  "Alle wurden infiziert \u2013 die {h} gewinnen!": "Everyone got infected \u2013 the {h} win!",
  "Alle {v} gefangen \u2013 die {h} gewinnen!": "All {v} caught \u2013 the {h} win!",
  "Zeit abgelaufen.": "Time's up.",
  "{a} war am k\xFCrzesten F\xE4nger ({ta}) und gewinnt. {b} war am l\xE4ngsten dran ({tb}).": "{a} was it the shortest ({ta}) and wins. {b} was it the longest ({tb}).",
  "Zeit abgelaufen! {name} hat mit {n} Treffern \xFCberlebt und gewinnt.": "Time's up! {name} survived with {n} hits and wins.",
  "Zeit abgelaufen! {n} {v} nicht gefangen \u2013 die {v} gewinnen!": "Time's up! {n} {v} not caught \u2013 the {v} win!",
  "Die {h} gewinnen!": "The {h} win!",
  "Es braucht mindestens 2 Spieler.": "You need at least 2 players.",
  "Es braucht mindestens eine Person im J\xE4ger-Team.": "You need at least one person on the hunter team.",
  "Es braucht mindestens eine Person im Verstecker-Team.": "You need at least one person on the hider team.",
  "\u{1F6A8} Spiel gestartet: {mode}.": "\u{1F6A8} Game started: {mode}.",
  "{n} Minuten Vorsprung f\xFCr die {v}!": "{n} minutes head start for the {v}!",
  "{name} ist zuerst dran.": "{name} is it first.",
  "Spiel vorzeitig beendet.": "Game ended early.",
  "Neue Runde wird vorbereitet.": "A new round is being set up.",
  "Noch l\xE4uft der Vorsprung.": "The head start is still running.",
  "Gerade l\xE4uft kein Spiel.": "No game is running.",
  "Du kannst gerade niemanden fangen.": "You can't catch anyone right now.",
  "Dein Standort ist noch nicht bekannt.": "Your location isn't known yet.",
  "Dein GPS ist veraltet. Warte kurz auf ein neues Signal.": "Your GPS is stale. Wait a moment for a new signal.",
  "Die Person ist in einer Safe-Zone.": "That person is in a safe zone.",
  "Niemand im Fangradius ({r} m).": "Nobody within catch radius ({r} m).",
  "Fang nicht gefunden.": "Catch not found.",
  "Nicht mehr g\xFCltig": "No longer valid",
  "(vom Schiri best\xE4tigt)": "(confirmed by referee)",
  "(selbst gemeldet)": "(self-reported)",
  "\u{1F513} {name} hat {n} Gefangene befreit!": "\u{1F513} {name} released {n} prisoners!",
  "freigelassen": "released",
  "ins Gef\xE4ngnis geschickt": "sent to jail",
  "aus dem Spiel genommen": "removed from the game",
  "als gefangen markiert": "marked as caught",
  "\u{1F7E8} Schiri: {name} wurde {label}.": "\u{1F7E8} Referee: {name} was {label}.",
  "\u{1F7E8} Verwarnung f\xFCr {name}: {reason}": "\u{1F7E8} Warning for {name}: {reason}",
  "Standort {n} min f\xFCr alle sichtbar": "Location visible to all for {n} min",
  "\u{1F441}\uFE0F Strafe: {name} ist {n} Minuten f\xFCr alle sichtbar.": "\u{1F441}\uFE0F Penalty: {name} is visible to everyone for {n} minutes.",
  "\u{1F7E5} {name} wurde disqualifiziert: {reason}": "\u{1F7E5} {name} was disqualified: {reason}",
  "Zu schnell": "Too fast",
  "GPS ausgefallen": "GPS lost",
  "Verwarnung": "Warning",
  "Strafe": "Penalty",
  "\u{1F6A8} Spiel gestartet!": "\u{1F6A8} Game started!",
  "\u{1F3C1} Spiel vorbei": "\u{1F3C1} Game over",
  "\u{1F3C3} Du bist dran!": "\u{1F3C3} You're it!",
  "Fang jemanden \u2013 schnell!": "Tag someone \u2013 quick!",
  "\u{1F5E1}\uFE0F Neues Ziel": "\u{1F5E1}\uFE0F New target",
  "Dein Ziel ist jetzt {name}.": "Your target is now {name}.",
  "\u{1F635} Du wurdest gefangen": "\u{1F635} You were caught",
  "von {name}": "by {name}",
  "\u{1F3AF} Fang best\xE4tigt": "\u{1F3AF} Catch confirmed",
  "\u2753 Wurdest du gefangen?": "\u2753 Were you caught?",
  "{name} meldet einen Fang. Bitte im Fangen-Tab best\xE4tigen.": "{name} reports a catch. Please confirm in the Catch tab.",
  "\u{1F7E8} Fang pr\xFCfen": "\u{1F7E8} Review catch",
  "\u274C Fang abgelehnt": "\u274C Catch rejected",
  "\u{1F7E8} Verwarnung vom Schiri": "\u{1F7E8} Warning from referee",
  "\u{1F441}\uFE0F Strafe": "\u{1F441}\uFE0F Penalty",
  "\u{1F7E5} Disqualifiziert": "\u{1F7E5} Disqualified",
  "\u{1F6A8} Regelversto\xDF": "\u{1F6A8} Rule violation",
  "\u{1F4F7} Foto": "\u{1F4F7} Photo",
  "\u{1F3AC} Video": "\u{1F3AC} Video",
  "\u{1F3A4} Sprachnachricht": "\u{1F3A4} Voice message",
  "\u{1F4CA} Umfrage: {q}": "\u{1F4CA} Poll: {q}",
  "\u{1F3C3} Die Jagd beginnt!": "\u{1F3C3} The hunt begins!",
  "Der Vorsprung ist vorbei.": "The head start is over.",
  "\u{1F4CD} Ping!": "\u{1F4CD} Ping!",
  "Deine Position wurde gerade verraten.": "Your position was just revealed.",
  "\u{1F4CD} Neuer Ping": "\u{1F4CD} New ping",
  "Die Positionen auf der Karte sind aktualisiert.": "Positions on the map have been updated.",
  "\u23F3 Ping in 30 Sekunden": "\u23F3 Ping in 30 seconds",
  "Gleich sehen die J\xE4ger deine Position.": "The hunters will see your position soon.",
  "\u{1F53B} Zone schrumpft gleich": "\u{1F53B} Zone shrinking soon",
  "\u201E{name}\u201C schrumpft in 1 Minute.": "\u201C{name}\u201D shrinks in 1 minute.",
  "\u{1F53B} Zone schrumpft": "\u{1F53B} Zone shrinking",
  "\u201E{name}\u201C wird jetzt kleiner.": "\u201C{name}\u201D is getting smaller now.",
  "\u2197\uFE0F Zone bewegt sich": "\u2197\uFE0F Zone moving",
  "\u201E{name}\u201C wandert jetzt.": "\u201C{name}\u201D is moving now.",
  "\u26A0\uFE0F {role} in der N\xE4he!": "\u26A0\uFE0F {role} nearby!",
  "ca. {m} m entfernt": "about {m} m away",
  "\u{1F6AB} Spielfeld verlassen!": "\u{1F6AB} You left the play area!",
  "Geh sofort zur\xFCck. Der Schiedsrichter wurde informiert.": "Go back right away. The referee has been notified.",
  "\u2705 Zur\xFCck im Spielfeld": "\u2705 Back in the play area",
  "\u26D4 Sperrzone betreten!": "\u26D4 No-go zone entered!",
  "\u201E{name}\u201C ist verboten. Verlasse sie sofort.": "\u201C{name}\u201D is off limits. Leave it right away.",
  "\u26A0\uFE0F Spielfeldrand": "\u26A0\uFE0F Edge of play area",
  "Noch {m} m bis zur Grenze.": "{m} m to the boundary.",
  "\u{1F422} Zu schnell!": "\u{1F422} Too fast!",
  "{v} km/h \u2013 erlaubt sind {max} km/h.": "{v} km/h \u2013 the limit is {max} km/h.",
  "\u{1F7E8} Fang gemeldet": "\u{1F7E8} Catch reported",
  "{name} \u2013 wartet auf den Schiri.": "{name} \u2013 waiting for the referee.",
  "\u{1F513} Befreit!": "\u{1F513} Released!",
  "Du hast {n} Gefangene befreit.": "You released {n} prisoners.",
  "Ping in {t} \u2013 lass die App offen": "Ping in {t} \u2013 keep the app open",
  "Standort beim Ping gesendet. Bildschirm darf aus.": "Location sent for the ping. Screen may go off.",
  "Standort beim Ping gesendet.": "Location sent for the ping.",
  "Ping l\xE4uft \u2013 dein Standort wird gerade gesendet \u2026": "Ping running \u2013 sending your location \u2026",
  "N\xE4chster Ping in {t}": "Next ping in {t}",
  "Fangzone als App installieren": "Install Fangzone as an app",
  "Tippe in Safari unten auf \u201ETeilen\u201C (Quadrat mit Pfeil) und dann auf \u201EZum Home-Bildschirm\u201C. \xD6ffne Fangzone danach immer \xFCber das neue Symbol, nur so kommen Push-Nachrichten an.": "In Safari, tap \u201CShare\u201D (square with arrow) and then \u201CAdd to Home Screen\u201D. Always open Fangzone from the new icon afterwards, that's the only way push messages arrive.",
  "Tippe in Chrome oben rechts auf \u22EE und dann auf \u201EApp installieren\u201C oder \u201EZum Startbildschirm hinzuf\xFCgen\u201C.": "In Chrome, tap \u22EE at the top right and then \u201CInstall app\u201D or \u201CAdd to Home screen\u201D.",
  "Jetzt installieren": "Install now",
  "\xD6ffne diesen Link auf deinem Handy, um mitzuspielen.": "Open this link on your phone to play.",
  "Als infiziert melden": "Mark as infected",
  "Als gefangen melden": "Mark as caught",
  "Disqualifizierung zur\xFCcknehmen": "Undo disqualification",
  "\xD6ffne auf GitHub dein Repository fangzone und dort die Datei docs/config.js.": "On GitHub, open your repository fangzone and the file docs/config.js.",
  "Klicke auf den Stift zum Bearbeiten und trage die Werte aus Firebase ein (Anleitung, Teil 2).": "Click the pencil to edit and enter the values from Firebase (guide, part 2).",
  "Speichere mit \u201ECommit changes\u201C und warte 1 bis 2 Minuten.": "Save with \u201CCommit changes\u201D and wait 1 to 2 minutes.",
  "Lade diese Seite neu.": "Reload this page.",
  "Die ausf\xFChrliche Anleitung hei\xDFt \u201EFangzone: Web-App einrichten\u201C.": "The detailed guide is called \u201CFangzone: Web-App einrichten\u201D.",
  "Push geht erst, wenn Fangzone auf dem Home-Bildschirm liegt. Du kannst es sp\xE4ter im Profil einschalten.": "Push only works once Fangzone is on your home screen. You can turn it on later in your profile.",
  "Erinnerungen vor jedem Ping, auch wenn die App zu ist.": "Reminders before every ping, even when the app is closed.",
  "Bildschirm im Spiel anlassen": "Keep screen on during the game",
  "Die Web-App sendet nur, solange sie offen ist.": "The web app only sends while it is open.",
  "Aktiv, solange die App offen ist": "Active while the app is open",
  "Push-Nachrichten": "Push messages",
  "Eingeschaltet. Du bekommst Ping-Erinnerungen, auch wenn die App zu ist.": "On. You get ping reminders even when the app is closed.",
  "Geht nur, wenn Fangzone auf dem Home-Bildschirm liegt.": "Only works when Fangzone is on your home screen.",
  "Blockiert. Erlaube Mitteilungen f\xFCr Fangzone in den Einstellungen des Handys.": "Blocked. Allow notifications for Fangzone in your phone's settings.",
  "Dieser Browser kann keine Push-Nachrichten empfangen.": "This browser can't receive push messages.",
  "F\xFCr Ping-Erinnerungen bei geschlossener App.": "For ping reminders while the app is closed.",
  "An": "On",
  "Einschalten": "Turn on",
  "Push-Nachrichten sind an": "Push messages are on",
  "Push-Nachrichten sind aus": "Push messages are off",
  "Die Einladung ist in der Zwischenablage. F\xFCge sie z. B. in WhatsApp ein.": "The invitation is on your clipboard. Paste it into WhatsApp, for example.",
  "Ohne Standort": "No location",
  "Zeit ohne Standort": "Time without location",
  "Ab dem verpassten Ping": "From the missed ping",
  "Ab dem letzten Standort": "From the last location",
  "Danach": "Then",
  "Nur melden": "Report only",
  "Die Person gilt automatisch als gefangen. Der Schiri kann das zur\xFCcknehmen.": "The person counts as caught automatically. The referee can undo this.",
  "Die Person wird automatisch disqualifiziert. Der Schiri kann das zur\xFCcknehmen.": "The person is disqualified automatically. The referee can undo this.",
  "Es passiert nichts automatisch. Der Schiri entscheidet.": "Nothing happens automatically. The referee decides.",
  "Melden an": "Notify",
  "Die betroffene Person bekommt immer eine Nachricht.": "The person concerned always gets a message.",
  "Admins": "Admins",
  "J\xE4ger-Team": "Hunter team",
  "Verstecker-Team": "Hider team",
  "Push-Erinnerungen": "Push reminders",
  "Vor jedem Ping und jede Minute, solange der Standort fehlt.": "Before every ping and every minute while the location is missing.",
  "Ping: wartet": "Ping: waiting",
  "Kein Standort \xB7 noch {t}": "No location \xB7 {t} left",
  "Kein Standort seit {t}": "No location for {t}",
  "Schiri-Aktionen": "Referee actions",
  "Tippen: Details \xB7 \u22EF: gefangen, disqualifiziert, freilassen \xB7 Lange dr\xFCcken: Karte folgt": "Tap: details \xB7 \u22EF: caught, disqualified, release \xB7 Long press: map follows",
  "automatisch gefangen": "caught automatically",
  "automatisch disqualifiziert": "disqualified automatically",
  "Kein Push-Schl\xFCssel erhalten.": "No push token received.",
  "Lege Fangzone zuerst auf den Home-Bildschirm und \xF6ffne die App von dort.": "Add Fangzone to your home screen first and open the app from there.",
  "Mitteilungen wurden nicht erlaubt. \xC4ndern kannst du das in den Einstellungen des Handys.": "Notifications were not allowed. You can change this in your phone's settings.",
  "In config.js fehlt noch der vapidKey (siehe Anleitung).": "config.js is still missing the vapidKey (see guide).",
  "Push-Nachrichten sind eingeschaltet.": "Push messages are on.",
  "Push konnte nicht eingeschaltet werden: {msg}": "Couldn't turn on push: {msg}",
  "gilt als gefangen": "counts as caught",
  "ist disqualifiziert": "is disqualified",
  "wurde gemeldet": "was reported",
  "1 Minute": "1 minute",
  "{n} Minuten": "{n} minutes",
  "{n} min ohne Standort": "{n} min without location",
  "\u{1F4F5} {name} hat {n} min keinen Standort gesendet und {action}.": "\u{1F4F5} {name} sent no location for {n} min and {action}.",
  "Regelversto\xDF": "Rule violation",
  "\u{1F4F5} Kein Standort": "\u{1F4F5} No location",
  "Du hattest zu lange keinen Standort und giltst als gefangen.": "You had no location for too long and count as caught.",
  "Du hattest zu lange keinen Standort und bist disqualifiziert.": "You had no location for too long and are disqualified.",
  "Du hattest zu lange keinen Standort. Das wurde gemeldet.": "You had no location for too long. This was reported.",
  "Deine Position wird den J\xE4gern jetzt gezeigt.": "Your position is now shown to the hunters.",
  "\u23F3 Ping in 1 Minute": "\u23F3 Ping in 1 minute",
  "Lass Fangzone offen, bis der Ping vorbei ist.": "Keep Fangzone open until the ping is over.",
  "Standort ist blockiert": "Location is blocked",
  "Standort ist am Ger\xE4t aus": "Location is turned off on this device",
  "\xD6ffne die Einstellungen deines Handys und erlaube Fangzone den Standort.": "Open your phone's settings and allow Fangzone to use your location.",
  "iPhone-Einstellungen \u2192 \u201EDatenschutz & Sicherheit\u201C \u2192 \u201EOrtungsdienste\u201C: einschalten. Weiter unten \u201ESafari-Websites\u201C \u2192 \u201EBeim Verwenden der App\u201C.": "iPhone Settings \u2192 \u201CPrivacy & Security\u201D \u2192 \u201CLocation Services\u201D: turn on. Further down, \u201CSafari Websites\u201D \u2192 \u201CWhile Using the App\u201D.",
  "Einstellungen \u2192 \u201EApps\u201C \u2192 \u201ESafari\u201C (bei \xE4lterem iOS direkt \u201ESafari\u201C) \u2192 \u201EStandort\u201C \u2192 \u201EFragen\u201C.": "Settings \u2192 \u201CApps\u201D \u2192 \u201CSafari\u201D (on older iOS just \u201CSafari\u201D) \u2192 \u201CLocation\u201D \u2192 \u201CAsk\u201D.",
  "Fangzone ganz schlie\xDFen (vom unteren Rand hochwischen und wegschieben) und neu \xF6ffnen.": "Close Fangzone completely (swipe up from the bottom and swipe it away) and open it again.",
  "Den Link in Safari \xF6ffnen, nicht in einer anderen App. Dann neu laden.": "Open the link in Safari, not inside another app. Then reload.",
  "Wische von oben herunter und schalte \u201EStandort\u201C ein.": "Swipe down from the top and turn on \u201CLocation\u201D.",
  "In Chrome links neben der Adresse auf das Symbol tippen \u2192 \u201EBerechtigungen\u201C \u2192 \u201EStandort\u201C \u2192 \u201EZulassen\u201C. Ist Fangzone installiert: Chrome \u2192 \u22EE \u2192 \u201EEinstellungen\u201C \u2192 \u201EWebsite-Einstellungen\u201C \u2192 \u201EStandort\u201C \u2192 {host} \u2192 \u201EZulassen\u201C.": "In Chrome, tap the icon left of the address \u2192 \u201CPermissions\u201D \u2192 \u201CLocation\u201D \u2192 \u201CAllow\u201D. If Fangzone is installed: Chrome \u2192 \u22EE \u2192 \u201CSettings\u201D \u2192 \u201CSite settings\u201D \u2192 \u201CLocation\u201D \u2192 {host} \u2192 \u201CAllow\u201D.",
  "Fangzone neu \xF6ffnen.": "Open Fangzone again.",
  "Safari \u2192 \u201EEinstellungen\u201C \u2192 \u201EWebsites\u201C \u2192 \u201EStandort\u201C \u2192 bei {host} \u201EErlauben\u201C.": "Safari \u2192 \u201CSettings\u201D \u2192 \u201CWebsites\u201D \u2192 \u201CLocation\u201D \u2192 set {host} to \u201CAllow\u201D.",
  "Links in der Adresszeile auf das Symbol klicken und bei \u201EStandort\u201C die Sperre entfernen.": "Click the icon on the left of the address bar and remove the block next to \u201CLocation\u201D.",
  "Links in der Adresszeile auf das Symbol klicken (Schloss oder Regler) \u2192 \u201EStandort\u201C auf \u201EZulassen\u201C stellen.": "Click the icon on the left of the address bar (lock or sliders) \u2192 set \u201CLocation\u201D to \u201CAllow\u201D.",
  "Mac: Systemeinstellungen \u2192 \u201EDatenschutz & Sicherheit\u201C \u2192 \u201EOrtungsdienste\u201C: einschalten und deinen Browser anhaken.": "Mac: System Settings \u2192 \u201CPrivacy & Security\u201D \u2192 \u201CLocation Services\u201D: turn on and tick your browser.",
  "Windows: Einstellungen \u2192 \u201EDatenschutz und Sicherheit\u201C \u2192 \u201EStandort\u201C: \u201EOrtungsdienste\u201C und \u201EDesktop-Apps Zugriff auf Ihren Standort erlauben\u201C einschalten.": "Windows: Settings \u2192 \u201CPrivacy & security\u201D \u2192 \u201CLocation\u201D: turn on \u201CLocation services\u201D and \u201CLet desktop apps access your location\u201D.",
  "Seite neu laden und noch einmal \u201EErlauben\u201C tippen.": "Reload the page and tap \u201CAllow\u201D again.",
  "Standort blockiert \u2013 tippen f\xFCr Hilfe": "Location blocked \u2013 tap for help",
  "Kartentyp": "Map type"
};

// src/lib/i18n.ts
var dictionaries = {
  de: null,
  en
};
function detect() {
  try {
    const code = getLocales()[0]?.languageCode;
    if (code === "de") return "de";
    if (code && code in dictionaries) return code;
    return code ? "en" : "de";
  } catch {
    return "de";
  }
}
var current = detect();
function t(text, vars) {
  const dict = dictionaries[current];
  let out = dict && dict[text] || text;
  if (vars) {
    for (const k of Object.keys(vars)) out = out.split(`{${k}}`).join(String(vars[k]));
  }
  return out;
}

// src/lib/defaults.ts
var defaultSettings = {
  mode: "manhunt",
  durationMin: 45,
  headstartMin: 3,
  captureRadiusM: 10,
  captureMethod: "button",
  autoCaptureSec: 5,
  refereeConfirm: false,
  hiderVisibility: "ping",
  pingIntervalMin: 5,
  hunterVisibility: "proximity",
  proximityAlertM: 75,
  speedLimitKmh: 25,
  staleAfterSec: 90,
  updateIntervalSec: 8,
  noTagBackSec: 30,
  jailbreak: true,
  revealOnZoneExit: true,
  selfTeamPick: false,
  noLocationLimitMin: 3,
  noLocationAction: "caught",
  noLocationNotify: ["referee", "admins"],
  reminderPush: true
};
function modeInfo(mode) {
  return modes().find((m) => m.id === mode) ?? modes()[0];
}
function modes() {
  return [
    {
      id: "manhunt",
      icon: "\u{1F3AF}",
      title: t("Manhunt"),
      subtitle: t("Verstecken mit Live-Karte"),
      description: t("J\xE4ger suchen die Verstecker. Pings verraten regelm\xE4\xDFig ihre Position. Gefangene scheiden aus. J\xE4ger gewinnen, wenn alle gefangen sind \u2013 Verstecker, wenn die Zeit abl\xE4uft."),
      hunterLabel: t("J\xE4ger"),
      hiderLabel: t("Verstecker")
    },
    {
      id: "tag",
      icon: "\u{1F3C3}",
      title: t("Fangen"),
      subtitle: t("Einer ist dran"),
      description: t("Eine Person ist der F\xE4nger. Wer gefangen wird, ist selbst dran. Kein Zur\xFCckfangen f\xFCr ein paar Sekunden. Am Ende verliert, wer am l\xE4ngsten F\xE4nger war."),
      hunterLabel: t("F\xE4nger"),
      hiderLabel: t("L\xE4ufer")
    },
    {
      id: "cops",
      icon: "\u{1F693}",
      title: t("R\xE4uber & Gendarm"),
      subtitle: t("Mit Gef\xE4ngnis & Befreien"),
      description: t("Gendarmen fangen R\xE4uber und schicken sie ins Gef\xE4ngnis (Gef\xE4ngnis-Zone). Freie R\xE4uber k\xF6nnen alle befreien, indem sie die Gef\xE4ngnis-Zone betreten. Gendarmen gewinnen, wenn alle sitzen."),
      hunterLabel: t("Gendarm"),
      hiderLabel: t("R\xE4uber")
    },
    {
      id: "infection",
      icon: "\u{1F9DF}",
      title: t("Infektion"),
      subtitle: t("Gefangene werden J\xE4ger"),
      description: t("Wer gefangen wird, wechselt sofort ins J\xE4ger-Team. Die Jagd wird immer gr\xF6\xDFer. Der letzte \xDCberlebende ist der Held \u2013 oder die Verstecker halten bis zum Ende durch."),
      hunterLabel: t("Infizierte"),
      hiderLabel: t("\xDCberlebende")
    },
    {
      id: "assassin",
      icon: "\u{1F5E1}\uFE0F",
      title: t("Senior Assassin"),
      subtitle: t("Jeder jagt jeden"),
      description: t("Jeder bekommt ein geheimes Ziel. F\xE4ngst du dein Ziel, \xFCbernimmst du dessen Ziel. Wer zuletzt \xFCbrig ist, gewinnt."),
      hunterLabel: t("Assassine"),
      hiderLabel: t("Spieler")
    }
  ];
}

// src/lib/format.ts
function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1e3));
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m === 0) return `${s} s`;
  if (m < 60) return `${m} min ${String(s).padStart(2, "0")} s`;
  return `${Math.floor(m / 60)} h ${m % 60} min`;
}

// src/lib/rules.ts
function gamePhase(game, now) {
  if (!game || game.status === "lobby") return "lobby";
  if (game.status === "ended") return "ended";
  if (game.huntStartsAt && now < game.huntStartsAt) return "headstart";
  return "running";
}
function isPlayer(m) {
  return (m.role === "hunter" || m.role === "hider") && !m.disqualified;
}
function isFree(m) {
  return m.status === "free" && !m.disqualified;
}
function checkWin(mode, members) {
  const players = members.filter(isPlayer);
  const info = modeInfo(mode);
  switch (mode) {
    case "tag":
      return null;
    case "assassin": {
      const alive = players.filter(isFree);
      if (players.length >= 2 && alive.length === 1) {
        return {
          winner: "player",
          winnerUid: alive[0].uid,
          winnerText: t("{name} ist als Letzte\xB7r \xFCbrig und gewinnt!", { name: alive[0].name }),
          endReason: "last_standing"
        };
      }
      return null;
    }
    case "infection": {
      const survivors = players.filter((m) => m.role === "hider" && isFree(m));
      if (survivors.length === 0 && players.length > 0) {
        return { winner: "hunters", winnerText: t("Alle wurden infiziert \u2013 die {h} gewinnen!", { h: info.hunterLabel }), endReason: "all_caught" };
      }
      return null;
    }
    default: {
      const free = players.filter((m) => m.role === "hider" && isFree(m));
      const hiders = players.filter((m) => m.role === "hider");
      if (hiders.length > 0 && free.length === 0) {
        return { winner: "hunters", winnerText: t("Alle {v} gefangen \u2013 die {h} gewinnen!", { v: info.hiderLabel, h: info.hunterLabel }), endReason: "all_caught" };
      }
      return null;
    }
  }
}
function timeUpResult(mode, members, now) {
  const players = members.filter(isPlayer);
  const info = modeInfo(mode);
  switch (mode) {
    case "tag": {
      const totals = players.map((m) => ({
        m,
        total: (m.itTotalMs ?? 0) + (m.itSince ? Math.max(0, now - m.itSince) : 0)
      }));
      totals.sort((a, b) => a.total - b.total);
      const best = totals[0];
      const worst = totals[totals.length - 1];
      if (!best) return { winner: "none", winnerText: t("Zeit abgelaufen."), endReason: "time" };
      return {
        winner: "player",
        winnerUid: best.m.uid,
        winnerText: t("{a} war am k\xFCrzesten F\xE4nger ({ta}) und gewinnt. {b} war am l\xE4ngsten dran ({tb}).", {
          a: best.m.name,
          ta: formatDuration(best.total),
          b: worst.m.name,
          tb: formatDuration(worst.total)
        }),
        endReason: "time"
      };
    }
    case "assassin": {
      const alive = players.filter(isFree).sort((a, b) => (b.captures ?? 0) - (a.captures ?? 0));
      if (alive.length === 0) return { winner: "none", winnerText: t("Zeit abgelaufen."), endReason: "time" };
      return {
        winner: "player",
        winnerUid: alive[0].uid,
        winnerText: t("Zeit abgelaufen! {name} hat mit {n} Treffern \xFCberlebt und gewinnt.", { name: alive[0].name, n: alive[0].captures ?? 0 }),
        endReason: "time"
      };
    }
    default: {
      const free = players.filter((m) => m.role === "hider" && isFree(m));
      if (free.length > 0) {
        return {
          winner: "hiders",
          winnerText: t("Zeit abgelaufen! {n} {v} nicht gefangen \u2013 die {v} gewinnen!", { n: free.length, v: info.hiderLabel }),
          endReason: "time"
        };
      }
      return { winner: "hunters", winnerText: t("Die {h} gewinnen!", { h: info.hunterLabel }), endReason: "time" };
    }
  }
}
function isHunted(mode, m, members) {
  if (!isPlayer(m) || !isFree(m)) return false;
  switch (mode) {
    case "tag":
      return m.itSince == null && members.some((o) => o.itSince != null && o.uid !== m.uid);
    case "assassin":
      return members.some((o) => o.uid !== m.uid && o.targetId === m.uid && isFree(o));
    default:
      return m.role === "hider";
  }
}
function usesPings(settings) {
  return settings.hiderVisibility === "ping";
}
function pingIntervalMs(settings) {
  return Math.max(1, settings.pingIntervalMin) * 6e4;
}
function pingTimes(game, settings, now) {
  const start = game.huntStartsAt ?? game.startedAt ?? now;
  const iv = pingIntervalMs(settings);
  if (now < start) return { last: null, next: start, index: 0 };
  const k = Math.floor((now - start) / iv);
  return { last: start + k * iv, next: start + (k + 1) * iv, index: k + 1 };
}
var PING_GRACE_MS = 2e4;
function noLocationCheck(group, members, locations, now) {
  const game = group.game;
  if (game.status !== "active" || gamePhase(game, now) !== "running") return [];
  const s = group.settings;
  const mode = game.mode ?? s.mode;
  const start = game.huntStartsAt ?? game.startedAt ?? now;
  const limitMs = s.noLocationLimitMin > 0 ? s.noLocationLimitMin * 6e4 : null;
  const out = [];
  for (const m of members) {
    if (m.bot && !locations[m.uid]) continue;
    if (!isHunted(mode, m, members)) continue;
    const lastSeen = locations[m.uid]?.updatedAt ?? 0;
    let missedSince;
    let state;
    if (usesPings(s)) {
      const iv = pingIntervalMs(s);
      const j = lastSeen < start ? 0 : Math.floor((lastSeen - start) / iv) + 1;
      missedSince = start + j * iv;
      if (missedSince > now) state = "ok";
      else if (now - missedSince < PING_GRACE_MS) state = "waiting";
      else state = "remind";
    } else {
      missedSince = Math.max(lastSeen, start);
      state = now - missedSince < Math.max(30, s.staleAfterSec) * 1e3 ? "ok" : "remind";
    }
    const deadline = limitMs != null ? missedSince + limitMs : null;
    if (state === "remind" && deadline != null && now >= deadline) state = "act";
    out.push({
      uid: m.uid,
      name: m.name,
      lastSeen,
      missedSince,
      deadline,
      state,
      key: `nl_${game.id}_${m.uid}_${missedSince}`
    });
  }
  return out;
}
function systemCatchUpdates(mode, members, uid, kind, now, by) {
  const target = members[uid];
  const updates = {};
  if (!target) return updates;
  if (kind === "out") {
    updates[uid] = { status: "out", disqualified: true, caughtAt: now, caughtBy: by, targetId: null, itSince: null };
  } else if (mode === "infection") {
    updates[uid] = { role: "hunter", caughtAt: now, caughtBy: by };
  } else if (mode === "cops") {
    updates[uid] = { status: "jailed", caughtAt: now, caughtBy: by };
  } else if (mode === "tag" || mode === "assassin") {
    updates[uid] = { status: "out", caughtAt: now, caughtBy: by, targetId: null };
  } else {
    updates[uid] = { status: "caught", caughtAt: now, caughtBy: by };
  }
  if (mode === "assassin") {
    for (const m of Object.values(members)) {
      if (m.uid !== uid && m.targetId === uid) {
        const next = target.targetId && target.targetId !== m.uid ? target.targetId : null;
        updates[m.uid] = { ...updates[m.uid] ?? {}, targetId: next };
      }
    }
  }
  if (mode === "tag" && target.itSince != null) {
    const pool = Object.values(members).filter((m) => m.uid !== uid && isPlayer(m) && isFree(m));
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) updates[next.uid] = { ...updates[next.uid] ?? {}, itSince: now };
    updates[uid] = { ...updates[uid], itSince: null, itTotalMs: (target.itTotalMs ?? 0) + Math.max(0, now - target.itSince) };
  }
  return updates;
}
function notifyRecipients(settings, members, aboutUid) {
  const targets = settings.noLocationNotify ?? [];
  return members.filter((m) => {
    if (m.uid === aboutUid || m.bot) return false;
    if (targets.includes("referee") && m.role === "referee") return true;
    if (targets.includes("admins") && m.permission !== "member") return true;
    if (targets.includes("hunters") && m.role === "hunter") return true;
    if (targets.includes("hiders") && m.role === "hider") return true;
    return false;
  });
}
function noLocationActionText(action) {
  return action === "caught" ? t("gilt als gefangen") : action === "out" ? t("ist disqualifiziert") : t("wurde gemeldet");
}
function minutesText(ms) {
  const m = Math.max(1, Math.round(ms / 6e4));
  return m === 1 ? t("1 Minute") : t("{n} Minuten", { n: m });
}

// runner/runner.ts
var sa = { project_id: "", client_email: "", private_key: "" };
try {
  sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || "{}");
} catch {
}
if (!sa.project_id || !sa.client_email || !sa.private_key) {
  console.error("Das Secret FIREBASE_SERVICE_ACCOUNT fehlt oder ist kein vollst\xE4ndiges JSON. Siehe Anleitung, Teil 3.");
  process.exit(1);
}
var PID = sa.project_id;
var TEST = process.env.TEST === "true";
var [owner, repo] = (process.env.REPO || "").split("/");
var APP_URL = process.env.APP_URL || (owner && repo ? `https://${owner.toLowerCase()}.github.io/${repo}/` : "");
var MAX_MINUTES = Number(process.env.MAX_MINUTES || 340);
var TICK_MS = Number(process.env.TICK_MS || 15e3);
var DOCS = `projects/${PID}/databases/(default)/documents`;
var BASE = `${process.env.FIRESTORE_URL || "https://firestore.googleapis.com"}/v1/${DOCS}`;
var FCM = process.env.FCM_URL || "https://fcm.googleapis.com";
var log = (...a) => console.log((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin" }), ...a);
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var cached = { token: "", exp: 0 };
async function accessToken() {
  if (Date.now() < cached.exp - 6e4) return cached.token;
  const now = Math.floor(Date.now() / 1e3);
  const aud = sa.token_uri || "https://oauth2.googleapis.com/token";
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const head = b64({ alg: "RS256", typ: "JWT" });
  const claim = b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging",
    aud,
    iat: now,
    exp: now + 3600
  });
  const signer = createSign("RSA-SHA256");
  signer.update(`${head}.${claim}`);
  const sig = signer.sign(sa.private_key).toString("base64url");
  const res = await fetch(aud, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${sig}` })
  });
  const json = await res.json();
  if (!res.ok || !json.access_token) throw new Error("Anmeldung bei Google fehlgeschlagen: " + (json.error_description ?? res.status));
  cached = { token: json.access_token, exp: Date.now() + (json.expires_in ?? 3600) * 1e3 };
  return cached.token;
}
var ApiError = class extends Error {
  constructor(message, status, body) {
    super(message);
    this.status = status;
    this.body = body;
  }
  status;
  body;
};
async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { authorization: `Bearer ${await accessToken()}`, "content-type": "application/json" },
    body: body === void 0 ? void 0 : JSON.stringify(body)
  });
  const text = await res.text();
  let json = {};
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) throw new ApiError(json?.error?.message || res.statusText, res.status, json);
  return json;
}
function decode(v) {
  if ("nullValue" in v) return null;
  if ("booleanValue" in v) return v.booleanValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("stringValue" in v) return v.stringValue;
  if ("timestampValue" in v) return Date.parse(v.timestampValue);
  if ("mapValue" in v) return decodeFields(v.mapValue.fields || {});
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(decode);
  return null;
}
function decodeFields(f) {
  const o = {};
  for (const k of Object.keys(f)) o[k] = decode(f[k]);
  return o;
}
function encode(x) {
  if (x === null || x === void 0) return { nullValue: null };
  if (typeof x === "boolean") return { booleanValue: x };
  if (typeof x === "number") return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x };
  if (typeof x === "string") return { stringValue: x };
  if (Array.isArray(x)) return { arrayValue: { values: x.map(encode) } };
  if (typeof x === "object") return { mapValue: { fields: encodeFields(x) } };
  return { nullValue: null };
}
function encodeFields(o) {
  const f = {};
  for (const [k, v] of Object.entries(o)) if (v !== void 0) f[k] = encode(v);
  return f;
}
var idOf = (name) => name.split("/").pop();
async function listDocs(path) {
  const out = [];
  let pageToken = "";
  do {
    const r = await api("GET", `${BASE}/${path}?pageSize=300${pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : ""}`);
    for (const d of r.documents || []) out.push({ id: idOf(d.name), path: `${path}/${idOf(d.name)}`, data: decodeFields(d.fields || {}), updateTime: d.updateTime });
    pageToken = r.nextPageToken || "";
  } while (pageToken);
  return out;
}
async function getDoc(path) {
  try {
    const d = await api("GET", `${BASE}/${path}`);
    return { id: idOf(d.name), path, data: decodeFields(d.fields || {}), updateTime: d.updateTime };
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
async function runQuery(structuredQuery) {
  const r = await api("POST", `${BASE}:runQuery`, { structuredQuery });
  return r.filter((x) => x.document).map((x) => ({ id: idOf(x.document.name), path: x.document.name.slice(DOCS.length + 1), data: decodeFields(x.document.fields || {}), updateTime: x.document.updateTime }));
}
function updateWrite(path, fields, precondition = { exists: true }) {
  const nested = {};
  const paths = [];
  for (const [k, v] of Object.entries(fields)) {
    if (v === void 0) continue;
    paths.push(k);
    const keys = k.split(".");
    let o = nested;
    for (let i = 0; i < keys.length - 1; i++) o = o[keys[i]] ??= {};
    o[keys[keys.length - 1]] = v;
  }
  return { update: { name: `${DOCS}/${path}`, fields: encodeFields(nested) }, updateMask: { fieldPaths: paths }, currentDocument: precondition };
}
function createWrite(path, data) {
  return { update: { name: `${DOCS}/${path}`, fields: encodeFields(data) }, currentDocument: { exists: false } };
}
async function commit(writes) {
  return api("POST", `${BASE}:commit`, { writes });
}
var randomId = () => Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
async function systemMessage(gid, text) {
  await commit([
    createWrite(`groups/${gid}/messages/${randomId()}`, { uid: "system", name: "Fangzone", color: "#FF4D2E", type: "system", text, ts: Date.now() })
  ]).catch((e) => log("  Chat-Nachricht fehlgeschlagen:", e.message));
}
async function devicesOfUser(uid) {
  const docs = await listDocs(`users/${uid}/devices`).catch(() => []);
  return docs.filter((d) => typeof d.data.token === "string" && d.data.token).map((d) => ({ token: d.data.token, path: d.path }));
}
async function sendPush(devices, title, body, tag) {
  let sent = 0;
  for (const d of devices) {
    const message = {
      token: d.token,
      notification: { title, body },
      webpush: {
        headers: { Urgency: "high", TTL: "300" },
        notification: {
          icon: APP_URL ? APP_URL + "icon-192.png" : void 0,
          tag,
          renotify: tag ? true : void 0
        },
        fcm_options: APP_URL ? { link: APP_URL } : void 0
      }
    };
    try {
      await api("POST", `${FCM}/v1/projects/${PID}/messages:send`, { message });
      sent++;
    } catch (e) {
      const info = e instanceof ApiError ? JSON.stringify(e.body) + " " + e.message : String(e);
      if (e instanceof ApiError && e.status === 404 || /UNREGISTERED|not a valid FCM registration token|registration-token-not-registered/i.test(info)) {
        await api("DELETE", `${BASE}/${d.path}`).catch(() => {
        });
        log("  Ger\xE4t entfernt, weil es nicht mehr erreichbar ist.");
      } else {
        log("  Push-Fehler:", e instanceof Error ? e.message : String(e));
      }
    }
  }
  return sent;
}
var memory = /* @__PURE__ */ new Map();
function devicesFor(mem, uids) {
  return uids.flatMap((u) => mem.devices.get(u) ?? []);
}
async function refreshDevices(mem, members) {
  if (Date.now() - mem.devicesAt < 18e4 && members.every((m) => m.bot || mem.devices.has(m.uid))) return;
  mem.devicesAt = Date.now();
  for (const m of members) if (!m.bot) mem.devices.set(m.uid, await devicesOfUser(m.uid));
}
function endFields(win, now) {
  return {
    "game.status": "ended",
    "game.endedAt": now,
    "game.winner": win.winner,
    "game.winnerUid": win.winnerUid ?? null,
    "game.winnerText": win.winnerText,
    "game.endReason": win.endReason
  };
}
var isConflict = (e) => e instanceof ApiError && (e.status === 409 || e.status === 412 || /ALREADY_EXISTS|FAILED_PRECONDITION|already exists/i.test(JSON.stringify(e.body) + e.message));
async function applyNoLocation(group, members, locations, info, mem) {
  const gid = group.id;
  const s = group.settings;
  const mode = group.game.mode ?? s.mode;
  const now = Date.now();
  const loc = locations[info.uid];
  if (loc && loc.updatedAt > info.lastSeen) return;
  const target = members.find((m) => m.uid === info.uid);
  if (!target || !isFree(target)) return;
  const action = s.noLocationAction;
  const minutes = Math.max(1, Math.round((now - info.missedSince) / 6e4));
  const writes = [
    createWrite(`groups/${gid}/violations/${info.key}`, {
      gameId: group.game.id,
      uid: info.uid,
      type: "no_location",
      ts: now,
      details: `${minutes} min ohne Standort`,
      pos: loc ? { latitude: loc.lat, longitude: loc.lng } : null,
      resolved: action !== "notify",
      by: null,
      action,
      missedSince: info.missedSince
    })
  ];
  let win = null;
  if (action !== "notify") {
    const map = Object.fromEntries(members.map((m) => [m.uid, { ...m }]));
    const updates = systemCatchUpdates(mode, map, info.uid, action, now, "system");
    for (const [u, upd] of Object.entries(updates)) {
      writes.push(updateWrite(`groups/${gid}/members/${u}`, upd));
      map[u] = { ...map[u], ...upd };
    }
    win = checkWin(mode, Object.values(map));
    if (win) writes.push(updateWrite(`groups/${gid}`, endFields(win, now)));
  }
  try {
    await commit(writes);
  } catch (e) {
    if (isConflict(e)) {
      log("  Regel schon von einem Handy angewandt.");
      return;
    }
    throw e;
  }
  const actionText = noLocationActionText(action);
  log(`  ${target.name}: ${minutes} min ohne Standort \u2192 ${actionText}`);
  if (action !== "notify") await systemMessage(gid, `\u{1F4F5} ${target.name} hat ${minutes} min keinen Standort gesendet und ${actionText}.`);
  if (win) await systemMessage(gid, "\u{1F3C1} " + win.winnerText);
  await sendPush(
    devicesFor(mem, [info.uid]),
    "\u{1F4F5} Kein Standort",
    action === "caught" ? "Du hattest zu lange keinen Standort und giltst als gefangen." : action === "out" ? "Du hattest zu lange keinen Standort und bist disqualifiziert." : "Du hattest zu lange keinen Standort. Das wurde gemeldet.",
    "fz-noloc"
  );
  const recipients = notifyRecipients(s, members, info.uid);
  await sendPush(devicesFor(mem, recipients.map((m) => m.uid)), "\u{1F4F5} Kein Standort", `${target.name}: ${minutes} min ohne Standort \xB7 ${actionText}`, `fz-noloc-${info.uid}`);
  if (win) await sendPush(devicesFor(mem, members.map((m) => m.uid)), "\u{1F3C1} Spiel vorbei", win.winnerText, "fz-end");
}
async function handleGroup(doc) {
  const group = { ...doc.data, id: doc.id, settings: { ...defaultSettings, ...doc.data.settings ?? {} } };
  const game = group.game;
  const s = group.settings;
  const mode = game.mode ?? s.mode;
  const now = Date.now();
  let mem = memory.get(group.id);
  if (!mem || mem.gameId !== game.id) {
    mem = { gameId: game.id, prewarned: /* @__PURE__ */ new Set(), lastRemind: /* @__PURE__ */ new Map(), acted: /* @__PURE__ */ new Set(), devices: /* @__PURE__ */ new Map(), devicesAt: 0, members: [] };
    memory.set(group.id, mem);
    log(`Spiel in \u201E${group.name}\u201C l\xE4uft (${mode}).`);
  }
  const members = (await listDocs(`groups/${group.id}/members`)).map((d) => ({ ...d.data, uid: d.id }));
  const locations = {};
  for (const d of await listDocs(`groups/${group.id}/locations`)) locations[d.id] = { ...d.data, uid: d.id };
  mem.members = members;
  await refreshDevices(mem, members);
  if (game.endsAt && now >= game.endsAt) {
    const res = timeUpResult(mode, members, game.endsAt);
    try {
      await commit([updateWrite(`groups/${group.id}`, endFields(res, now), doc.updateTime ? { updateTime: doc.updateTime } : { exists: true })]);
      log(`  Zeit abgelaufen: ${res.winnerText}`);
      await systemMessage(group.id, "\u{1F3C1} " + res.winnerText);
      await sendPush(devicesFor(mem, members.map((m) => m.uid)), "\u{1F3C1} Spiel vorbei", res.winnerText, "fz-end");
      memory.delete(group.id);
    } catch (e) {
      if (!isConflict(e)) throw e;
    }
    return;
  }
  const phase = gamePhase(game, now);
  if (s.reminderPush && usesPings(s) && phase !== "lobby") {
    const { next, index } = pingTimes(game, s, now);
    if (next > now && next - now <= 65e3 && !mem.prewarned.has(index)) {
      mem.prewarned.add(index);
      const hunted = members.filter((m) => !m.bot && isHunted(mode, m, members));
      const n = await sendPush(
        devicesFor(mem, hunted.map((m) => m.uid)),
        "\u{1F4CD} Ping in 1 Minute",
        "\xD6ffne Fangzone und lass die App offen, bis der Ping vorbei ist.",
        "fz-ping"
      );
      log(`  Ping-Erinnerung an ${n} Ger\xE4t(e).`);
    }
  }
  for (const info of noLocationCheck(group, members, locations, now)) {
    const m = members.find((x) => x.uid === info.uid);
    if (!m || m.bot) continue;
    if (info.state === "remind" && s.reminderPush) {
      const last = mem.lastRemind.get(info.uid) ?? 0;
      if (now - last >= 6e4) {
        mem.lastRemind.set(info.uid, now);
        const rest = info.deadline != null ? info.deadline - now : null;
        const body = rest != null && s.noLocationAction === "caught" ? `\xD6ffne Fangzone jetzt. Sonst giltst du in ${minutesText(rest)} als gefangen.` : rest != null && s.noLocationAction === "out" ? `\xD6ffne Fangzone jetzt. Sonst wirst du in ${minutesText(rest)} disqualifiziert.` : "\xD6ffne Fangzone jetzt, damit dein Standort gesendet wird.";
        const n = await sendPush(devicesFor(mem, [info.uid]), usesPings(s) ? "\u{1F4CD} Ping l\xE4uft \u2013 dein Standort fehlt!" : "\u{1F4F5} Dein Standort fehlt!", body, "fz-standort");
        log(`  Erinnerung an ${m.name} (${n} Ger\xE4t(e)).`);
      }
    }
    if (info.state === "act" && !mem.acted.has(info.key)) {
      mem.acted.add(info.key);
      await applyNoLocation(group, members, locations, info, mem);
    }
  }
}
async function announceEnded(activeIds) {
  for (const [gid, mem] of [...memory.entries()]) {
    if (activeIds.has(gid)) continue;
    memory.delete(gid);
    const d = await getDoc(`groups/${gid}`).catch(() => null);
    if (d && d.data.game?.id === mem.gameId && d.data.game.status === "ended" && d.data.game.winnerText) {
      await sendPush(devicesFor(mem, mem.members.map((m) => m.uid)), "\u{1F3C1} Spiel vorbei", d.data.game.winnerText, "fz-end");
      log(`Spiel in \u201E${d.data.name}\u201C beendet: ${d.data.game.winnerText}`);
    }
  }
}
async function testPush() {
  const users = await listDocs("users");
  const devices = [];
  for (const u of users) devices.push(...await devicesOfUser(u.id));
  log(`${devices.length} Ger\xE4t(e) mit Push gefunden.`);
  const n = await sendPush(devices, "Fangzone", "Test: Push-Nachrichten funktionieren. \u{1F3AF}", "fz-test");
  log(`${n} Test-Nachricht(en) verschickt.`);
}
async function main() {
  log(`Fangzone-Erinnerungen gestartet (Projekt ${PID})${TEST ? ", Testlauf" : ""}. App: ${APP_URL || "unbekannt"}`);
  await accessToken();
  if (TEST) {
    await testPush();
    return;
  }
  const started = Date.now();
  let first = true;
  for (; ; ) {
    const groups = await runQuery({
      from: [{ collectionId: "groups" }],
      where: { fieldFilter: { field: { fieldPath: "game.status" }, op: "EQUAL", value: { stringValue: "active" } } }
    });
    await announceEnded(new Set(groups.map((g) => g.id)));
    if (groups.length === 0) {
      log(first ? "Gerade l\xE4uft kein Spiel." : "Kein Spiel mehr aktiv. Fertig.");
      break;
    }
    first = false;
    for (const g of groups) {
      try {
        await handleGroup(g);
      } catch (e) {
        log(`Fehler bei Gruppe ${g.id.slice(0, 4)}\u2026:`, e instanceof Error ? e.message : String(e));
      }
    }
    if ((Date.now() - started) / 6e4 > MAX_MINUTES) {
      log("Maximale Laufzeit erreicht, der n\xE4chste Lauf macht weiter.");
      break;
    }
    await sleep(TICK_MS);
  }
}
main().catch((e) => {
  console.error("Fehler:", e instanceof Error ? e.message : e);
  process.exit(1);
});
