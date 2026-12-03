/* ==========================================================================
   THE WHOLE LIFE LIST
   Vanilla JS. No build step. Progress lives in localStorage.
   ========================================================================== */

const TIERS = [
  {
    id: 0, price: "$0", name: "Free", hex: "#2f6b4f",
    tagline: "Costs nothing but attention.",
    note: "No ticket, no reservation, no permission. These cost time and nerve instead of money, which is why most people never do them."
  },
  {
    id: 1, price: "$", name: "Under $25", hex: "#96521d",
    tagline: "A small yes.",
    note: "The price of a takeout dinner, spent on something you will remember instead."
  },
  {
    id: 2, price: "$$", name: "$25 - $100", hex: "#1f6f9e",
    tagline: "A proper day out.",
    note: "A class, a ticket, a tank of gas, one good meal. This is the tier where hobbies actually start."
  },
  {
    id: 3, price: "$$$", name: "$100 - $500", hex: "#6d4ca3",
    tagline: "A season, not an afternoon.",
    note: "Real gear, a real trip, a real commitment. Buy the thing that makes the next ten outings possible."
  },
  {
    id: 4, price: "$$$$", name: "$500 - $2,500", hex: "#a63b58",
    tagline: "Something to save for.",
    note: "The trips and purchases you plan a year around. Do fewer of these, and do them properly."
  },
  {
    id: 5, price: "$$$$$", name: "$2,500+", hex: "#7a5b12",
    tagline: "The once-in-a-lifetime.",
    note: "The long table, the far north, the month away. These are not rewards for a life well lived. They are how you live one."
  }
];

const CATS = {
  alone: "Alone",
  together: "Together",
  outside: "Outside",
  move: "Move",
  make: "Make",
  taste: "Taste",
  learn: "Learn",
  witness: "Witness",
  give: "Give",
  rest: "Rest"
};

/* Item shape: [title, description, category, time] */
const ITEMS = {
  0: [
    ["Watch the sun come up from somewhere high", "Get there while it is still dark. Stay until the light has color in it.", "outside", "1 hour"],
    ["Ride an empty road before the town wakes", "No destination. Just you, cold air, and the sound of the tires.", "move", "1 hour"],
    ["Read a whole book in one sitting", "Pick something short and turn the phone off.", "learn", "4 hours"],
    ["Make stock from scraps you almost threw away", "Onion skins, carrot peels, a chicken carcass, time.", "taste", "4 hours"],
    ["Write a letter by hand to someone who changed your life", "Mail it. Do not text them a photo of it.", "together", "1 hour"],
    ["Walk your own city at five in the morning", "You have never actually seen it.", "alone", "1 hour"],
    ["Memorize a poem", "One you can say when you have nothing else.", "learn", "1 week"],
    ["Cook dinner from whatever is already in the kitchen", "No shopping. Make it good anyway.", "taste", "1 hour"],
    ["Swim in open water", "A lake, the sea, a river. Cold is part of it.", "move", "2 hours"],
    ["Sit somewhere beautiful and do nothing for an hour", "No book, no music, no camera.", "alone", "1 hour"],
    ["Fix one thing you own instead of replacing it", "YouTube, a screwdriver, and patience.", "make", "2 hours"],
    ["Ask an older relative about their childhood", "Record it. You will want the voice later.", "together", "1 hour"],
    ["Go a whole day without spending money", "Notice what you reach for.", "learn", "1 day"],
    ["Give away something you love", "Not the thing you do not want. The thing you do.", "give", "1 day"],
    ["Read the book you were assigned and skipped", "You are older now. It will land differently.", "learn", "1 week"],
    ["Watch a meteor shower away from city lights", "A blanket, a thermos, and no expectation.", "outside", "4 hours"],
    ["Stay in a library until it closes", "Wander the stacks you have no reason to be in.", "alone", "3 hours"],
    ["Learn twenty words in a language nobody expects you to speak", "Enough to be kind in it.", "learn", "1 week"],
    ["Write down the story of your family's hardest year", "Ask three people. Compare the versions.", "learn", "1 month"],
    ["Apologize first", "For the thing you have been right about for years.", "together", "1 day"],
    ["Run a mile as fast as you can, just to know the number", "Then never mention it unless someone asks.", "move", "15 min"],
    ["Cook a meal from the cheapest table at the market at closing time", "Let the leftovers choose the dish.", "taste", "2 hours"],
    ["Bike somewhere you would normally drive", "Groceries, a friend's house, work.", "move", "1 day"],
    ["Sit with someone who is grieving and say almost nothing", "Presence is the whole job.", "give", "1 hour"],
    ["Learn the names of the trees on your street", "Then you cannot unsee them.", "outside", "1 week"],
    ["Read out loud to someone", "A kid, a parent, a friend in a hospital bed.", "together", "1 hour"],
    ["Dance in your kitchen until you are out of breath", "Curtains open or closed, your call.", "move", "20 min"],
    ["Take the long way home on purpose", "The scenic route is a decision.", "outside", "30 min"],
    ["Write a list of a hundred things you are grateful for", "Actually finish the list.", "alone", "1 hour"],
    ["Watch one window from sunrise to sunset", "Notice how rarely you stay in one place.", "alone", "1 day"],
    ["Forgive someone you decided never to forgive", "For your sake, not theirs.", "together", "1 year"],
    ["Sit with someone who is dying", "Hold the hand. Stay past the discomfort.", "give", "1 day"],
    ["Be in the room for a birth", "However you get invited, go.", "witness", "1 day"],
    ["Teach someone the thing you are good at", "Free, and the only way it survives.", "give", "1 month"],
    ["Make amends with someone from your past", "A call is enough.", "together", "1 day"],
    ["Go to a service of a faith that is not yours", "Sit at the back. Listen.", "learn", "2 hours"],
    ["Ask for the raise", "The worst answer is the one you already have.", "learn", "1 week"],
    ["Quit the thing that is quietly killing you", "A job, a habit, a friendship.", "rest", "1 month"]
  ],
  1: [
    ["Buy a used book with someone else's notes in the margins", "Read their arguments with the text.", "learn", "1 week"],
    ["Go ice skating and stay until your ankles hurt", "Hold the wall at first. Let go.", "move", "2 hours"],
    ["Shoot a roll of film and get it developed", "Twenty-four deliberate photographs.", "make", "1 week"],
    ["Get a library card and wear it out", "The best deal in your town.", "learn", "1 year"],
    ["Buy a chef's knife from a restaurant supply store", "Sharp, cheap, and it will outlive you.", "taste", "1 hour"],
    ["Have a picnic built from three different cheap places", "Dumplings, bread, fruit, one good cheese.", "taste", "2 hours"],
    ["See a movie alone on a weekday afternoon", "An empty theater is a kind of church.", "alone", "3 hours"],
    ["Buy a plant and keep it alive for a year", "Learn what it wants.", "outside", "1 year"],
    ["Go to a museum on a pay-what-you-wish day", "Stay until your feet hurt.", "witness", "3 hours"],
    ["Grow something you can eat", "A window box counts.", "outside", "1 season"],
    ["Take a friend to a diner at two in the morning", "Order pie. Talk until the staff start stacking chairs.", "together", "2 hours"],
    ["Learn to push a skateboard without falling", "Then learn to turn.", "move", "1 month"],
    ["Buy a disposable camera and give it to a kid", "See what they think is worth remembering.", "give", "1 day"],
    ["Learn to make one perfect omelette", "Low heat, butter, patience.", "taste", "1 week"],
    ["Go to a high school or college game", "Pick a team you have no stake in.", "witness", "2 hours"],
    ["Buy a ten-dollar bouquet and give it to a stranger", "Hand it over and walk away.", "give", "15 min"],
    ["Ride a ferry just for the crossing", "Stand outside.", "outside", "1 hour"],
    ["Buy a used record and play it loud", "Whole side, no skipping.", "witness", "45 min"],
    ["Paint your own kitchen with cheap watercolors", "It will be bad. Keep it.", "make", "2 hours"],
    ["Join a pickup game of anything", "You will be the worst one. Go anyway.", "move", "2 hours"],
    ["Go to a bookstore reading and buy the book", "Ask the author one real question.", "witness", "2 hours"],
    ["Buy rain boots and walk in a storm on purpose", "Come home soaked and warm.", "outside", "1 hour"],
    ["Make a big batch of something and freeze half", "For the week that goes badly.", "taste", "3 hours"],
    ["Write three pages every morning for a month", "Nothing has to be good.", "alone", "1 month"],
    ["Take a bus to the end of the line and back", "Watch who gets on.", "alone", "2 hours"],
    ["Get a haircut from the oldest barber in town", "Ask them what the town used to look like.", "together", "1 hour"],
    ["Ride home after dark with a good light", "The streets belong to you.", "move", "1 hour"],
    ["Order the thing on the menu you cannot pronounce", "That is the point of the menu.", "taste", "1 hour"],
    ["Fly a cheap kite until the wind quits", "Bring a kid if you can borrow one.", "outside", "2 hours"],
    ["Learn to swim well enough to save yourself", "Not laps. Real water.", "move", "1 month"],
    ["Get a tattoo that will still mean something at seventy", "Draw it yourself first.", "make", "1 day"],
    ["Write a will, even though you are young", "It is a love letter with paperwork.", "learn", "1 week"],
    ["Plant a tree you will never sit under", "Somebody did that for you.", "outside", "1 hour"]
  ],
  2: [
    ["Take a cooking class where you touch the food", "Not a demonstration. A knife and a stove.", "taste", "3 hours"],
    ["Buy real running shoes and run a 5K", "Train for it. Cross the line.", "move", "2 months"],
    ["Rent a kayak for an afternoon", "Go somewhere you cannot walk to.", "outside", "4 hours"],
    ["See a band in a room with a hundred people", "Close enough to see their hands.", "witness", "3 hours"],
    ["Take a day trip to a town you have only seen on a map", "No research. Get lost on purpose.", "outside", "1 day"],
    ["Camp one night, even badly", "Borrow the tent. Forget the pillow.", "outside", "1 day"],
    ["Buy a cheap telescope and find Saturn", "The rings are real. You will gasp.", "witness", "1 night"],
    ["Take someone to dinner that costs more than you would spend", "Let them order what they want.", "together", "2 hours"],
    ["Take an intro class in pottery, woodworking, or welding", "Make an object with your hands.", "make", "1 month"],
    ["Buy a helmet that actually fits and wear it", "The people who love you will be glad.", "move", "1 hour"],
    ["Get a state park pass and use it four times", "The fourth time is the habit.", "outside", "1 year"],
    ["Take a salsa, swing, or ballroom class", "Learn to follow and to lead.", "move", "1 month"],
    ["Sit up front at a comedy show", "Risk being part of it.", "witness", "2 hours"],
    ["Spend a day at a bathhouse or spa with no phone", "Heat, cold, silence, repeat.", "alone", "1 day"],
    ["Buy a grill and cook outside all summer", "Even in the rain.", "taste", "1 season"],
    ["Pick your own fruit at a farm", "Eat more than you carry home.", "outside", "2 hours"],
    ["Take a train somewhere for the sake of the train", "Window seat, no laptop.", "outside", "1 day"],
    ["Buy sheets you look forward to", "Sleep is a third of your life.", "rest", "1 day"],
    ["Get a passport photo taken and start the paperwork", "Even if the trip is not booked.", "learn", "1 day"],
    ["Go to a drive-in movie", "Bring blankets and someone.", "witness", "3 hours"],
    ["Take a friend who has never seen the ocean", "Watch their face, not the water.", "give", "1 day"],
    ["Buy a used guitar and learn four chords", "Most songs are four chords.", "make", "1 month"],
    ["Go birdwatching with someone who knows birds", "Bring binoculars and shut up.", "outside", "3 hours"],
    ["Host your first dinner for six", "A folding table and mismatched plates count.", "give", "4 hours"],
    ["Take a long lunch with someone you only email", "No agenda.", "together", "2 hours"],
    ["Spend a Saturday cooking everything you bought at the market", "Invite whoever is around.", "taste", "6 hours"],
    ["Go to a local theater production", "The people on stage probably live near you.", "witness", "3 hours"],
    ["Buy a good lock and stop treating your bike as disposable", "It is a vehicle.", "move", "1 hour"],
    ["Learn to drive a stick shift", "Stall it in a parking lot until you do not.", "move", "2 hours"],
    ["Go to therapy for a year", "The most expensive cheap thing you will ever do.", "learn", "1 year"]
  ],
  3: [
    ["Take a weekend trip three hours away", "Leave Friday after work. Be back Sunday night.", "outside", "2 days"],
    ["Go to a music festival and stay for the headliner", "Sunburn, sore feet, one song that fixes everything.", "witness", "3 days"],
    ["Buy a good used road bike and ride fifty miles", "Learn what your legs can actually do.", "move", "1 season"],
    ["Take a real cooking class series, not a one-off", "Six weeks of the same cuisine.", "taste", "6 weeks"],
    ["Rent a cabin with friends and plan nothing", "Board games, a fire, the same six people for two days.", "together", "3 days"],
    ["Learn to ski or snowboard", "Fall a hundred times. The hundred-and-first is worth it.", "move", "1 season"],
    ["Buy a winter coat you are not cold in", "Then take a walk in the worst week of January.", "rest", "1 winter"],
    ["Take your parents to dinner somewhere they would never pick", "Order for them.", "give", "2 hours"],
    ["Get a bike fit and learn why your knees hurt", "Then ride farther than before.", "move", "1 month"],
    ["See a play or concert you would normally call 'not for me'", "Sit through the whole thing.", "witness", "3 hours"],
    ["Spend a night in a city alone with no plan", "Walk until you find dinner.", "alone", "1 day"],
    ["Take a photography or writing workshop", "Make something you would show someone.", "make", "1 month"],
    ["Host a dinner party where everyone brings one dish", "You make the table and the room.", "give", "4 hours"],
    ["Buy a used sewing machine and repair your own clothes", "A hem is a superpower.", "make", "1 month"],
    ["Take a guided night hike or stargazing trip", "Stay after the group leaves.", "outside", "4 hours"],
    ["Get the full old-fashioned shave or the long haircut", "Sit in the chair and let time pass.", "rest", "1 hour"],
    ["Take a friend who is having a hard year somewhere they love", "Do not talk about the hard year unless they do.", "give", "1 day"],
    ["Buy season tickets to something local", "Go even when you do not feel like it.", "witness", "1 season"],
    ["Take a twenty-four-hour train or bus and read the whole way", "A whole book, in transit, undisturbed.", "alone", "1 day"],
    ["Go to a wedding where you know no one and be a good guest", "Dance. Help clean up.", "together", "1 day"],
    ["Buy a used canoe or paddleboard and keep it", "A lake within an hour makes it worth it.", "outside", "1 season"],
    ["Spend a day volunteering somewhere physical", "Sorting, building, hauling. Sweat is the point.", "give", "1 day"],
    ["Take a language class at a community college", "Twelve weeks with people who are also bad at it.", "learn", "3 months"],
    ["Go to a nice restaurant for lunch instead of dinner", "Same kitchen, half the price.", "taste", "2 hours"],
    ["Run a race longer than you think you can", "A half marathon is a conversation with yourself.", "move", "3 months"],
    ["Take a course in something with no career value", "Bread, wine, astronomy, welding.", "learn", "1 month"]
  ],
  4: [
    ["Take a real vacation, a week, not a long weekend", "Leave the laptop.", "rest", "1 week"],
    ["Drive somewhere with no reservations", "Decide the next town at breakfast.", "outside", "1 week"],
    ["See a band you love in another city", "Make the trip part of the show.", "witness", "3 days"],
    ["Travel alone somewhere you do not speak the language", "Get lost, be helped, help someone.", "alone", "1 week"],
    ["Fly someone you love to visit you", "Pay for the ticket and clear the week.", "give", "1 week"],
    ["Buy a bike that makes you want to ride every day", "The one you keep looking at.", "move", "1 year"],
    ["Take a multi-day bike tour", "Bag on the frame, town to town.", "move", "4 days"],
    ["Visit a national park you have only seen in photos", "Stay for sunrise.", "outside", "3 days"],
    ["Take a cooking holiday and learn the cuisine where it lives", "Market in the morning, kitchen in the afternoon.", "taste", "1 week"],
    ["Host a holiday dinner for everyone with nowhere to go", "The first version of the long table.", "give", "2 days"],
    ["Buy a used car and drive it somewhere far", "Boring cars make good stories.", "outside", "1 week"],
    ["Take a class that scares you", "Improv, public speaking, open-water diving.", "learn", "2 months"],
    ["Go to the reunion or wedding you have been avoiding", "Show up anyway.", "together", "1 day"],
    ["Buy a real piece of art from a living artist", "Meet them. Hang it where you see it every day.", "witness", "1 day"],
    ["Take a week off and do nothing but read", "Six books and a chair.", "alone", "1 week"],
    ["Learn to sail, dive, or fly a small plane", "One intro lesson is enough to change your idea of the world.", "learn", "1 month"],
    ["Throw a party with a live band in your backyard", "Even a three-piece.", "together", "1 day"],
    ["Take someone who has never flown on a plane somewhere new", "Watch the window, not the movie.", "give", "1 week"]
  ],
  5: [
    ["Host the Thanksgiving dinner you wish existed", "A long table, real plates, and the people who would otherwise eat alone.", "give", "2 days"],
    ["Do it again at Christmas", "A tree, a fire, and nobody leaves hungry.", "give", "2 days"],
    ["See the northern lights", "Somewhere dark, cold, and far enough north.", "witness", "1 week"],
    ["Walk a long trail end to end", "A month of walking, at least.", "move", "1 month"],
    ["Take a month off and go somewhere that changes your mind", "Not a vacation. A reset.", "rest", "1 month"],
    ["See your favorite artist from the front row", "Pay for the seat.", "witness", "1 night"],
    ["Take your whole family somewhere none of you have been", "You plan it. They just show up.", "together", "1 week"],
    ["Buy the table that seats twelve", "Then fill it, again and again.", "together", "1 life"],
    ["Learn to fly, dive, or sail well enough to go alone", "The license is the beginning.", "move", "1 year"],
    ["Live in another country for a season", "Ordinary life, different postal code.", "outside", "3 months"],
    ["Fund someone else's first big thing", "Money, a room, a reference, whatever they lack.", "give", "1 year"],
    ["Build the room in your house where everyone ends up", "The kitchen, the porch, the basement. Make it warm.", "make", "1 year"],
    ["Give a speech at someone's wedding", "Short, specific, and about them.", "together", "1 day"],
    ["Take a year and do the thing you keep saying you will do someday", "Someday is a date you choose.", "learn", "1 year"],
    ["Start a tradition people will still keep after you are gone", "A meal, a trip, a rule.", "give", "1 life"],
    ["Buy land, or a little house, and put a chair where the light is good", "The place everyone comes back to.", "rest", "1 life"]
  ]
};

/* ==========================================================================
   State
   ========================================================================== */

const STORAGE_KEY = "whole-life-list-v1";
const state = { tier: "all", cat: "all", q: "", hideDone: false };
const done = new Set(loadDone());

function loadDone() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveDone() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch (err) {
    /* private mode, storage full, whatever. The list still works. */
  }
}

/* ==========================================================================
   Build
   ========================================================================== */

const listEl = document.getElementById("list");
const total = TIERS.reduce((sum, t) => sum + ITEMS[t.id].length, 0);
const rendered = [];

function buildList() {
  const frag = document.createDocumentFragment();

  TIERS.forEach((tier) => {
    const items = ITEMS[tier.id];
    const section = document.createElement("section");
    section.className = "tier";
    section.dataset.tier = String(tier.id);
    section.id = "tier-" + tier.id;

    const entries = document.createElement("div");
    entries.className = "entries";

    items.forEach((item, index) => {
      const [title, desc, cat, time] = item;
      const id = "t" + tier.id + "-" + String(index + 1).padStart(2, "0");
      const num = String(index + 1).padStart(2, "0");

      const article = document.createElement("article");
      article.className = "entry" + (done.has(id) ? " done" : "");
      article.dataset.id = id;
      article.dataset.tier = String(tier.id);
      article.dataset.cat = cat;
      article.innerHTML =
        '<label class="mark">' +
          '<input type="checkbox" id="chk-' + id + '"' + (done.has(id) ? " checked" : "") + '>' +
          '<span class="box"><span class="box-num">' + num + "</span></span>" +
        "</label>" +
        '<div class="entry-body">' +
          '<h3 class="entry-title">' + title + "</h3>" +
          '<p class="entry-desc">' + desc + "</p>" +
          '<p class="entry-meta"><span class="cat">' + CATS[cat] + "</span>" +
            '<span class="sep">/</span><span>' + time + "</span></p>" +
        "</div>";

      entries.appendChild(article);
      rendered.push({
        id,
        el: article,
        tier: tier.id,
        cat,
        search: (title + " " + desc + " " + CATS[cat] + " " + time).toLowerCase()
      });
    });

    section.innerHTML =
      '<header class="tier-head">' +
        '<div class="tier-price">' + tier.price + "</div>" +
        '<div class="tier-titles">' +
          '<p class="tier-name">' + tier.name + "</p>" +
          '<h2 class="tier-tagline">' + tier.tagline + "</h2>" +
        "</div>" +
        '<span class="tier-count">' + items.length + " entries</span>" +
      "</header>" +
      '<p class="tier-note">' + tier.note + "</p>";

    section.appendChild(entries);
    frag.appendChild(section);
  });

  listEl.appendChild(frag);
}

/* ==========================================================================
   Filters, progress, search
   ========================================================================== */

const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const filterStatus = document.getElementById("filterStatus");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");

function matches(entry) {
  if (state.tier !== "all" && entry.tier !== Number(state.tier)) return false;
  if (state.cat !== "all" && entry.cat !== state.cat) return false;
  if (state.q && !entry.search.includes(state.q)) return false;
  if (state.hideDone && done.has(entry.id)) return false;
  return true;
}

function applyFilters() {
  let shown = 0;

  rendered.forEach((entry) => {
    const show = matches(entry);
    entry.el.classList.toggle("hidden", !show);
    if (show) shown += 1;
  });

  document.querySelectorAll(".tier").forEach((section) => {
    const any = section.querySelector(".entry:not(.hidden)");
    section.classList.toggle("hidden", !any);
  });

  const filtering = state.tier !== "all" || state.cat !== "all" || state.q || state.hideDone;
  emptyState.hidden = !(filtering && shown === 0);

  if (filtering) {
    const bits = [];
    if (state.tier !== "all") bits.push(TIERS[Number(state.tier)].price + " " + TIERS[Number(state.tier)].name);
    if (state.cat !== "all") bits.push(CATS[state.cat]);
    if (state.q) bits.push('"' + state.q + '"');
    if (state.hideDone) bits.push("hiding done");
    filterStatus.textContent = "Showing " + shown + " of " + total + " \u00b7 " + bits.join(" \u00b7 ");
  } else {
    filterStatus.textContent = "";
  }
}

function updateProgress() {
  progressFill.style.width = (done.size / total) * 100 + "%";
  progressLabel.textContent = done.size + " / " + total + " lived";
}

/* ==========================================================================
   Events
   ========================================================================== */

listEl.addEventListener("change", (event) => {
  const input = event.target;
  if (!input.matches('input[type="checkbox"]')) return;

  const entryEl = input.closest(".entry");
  const id = entryEl.dataset.id;

  if (input.checked) {
    done.add(id);
    entryEl.classList.add("done");
  } else {
    done.delete(id);
    entryEl.classList.remove("done");
  }

  saveDone();
  updateProgress();
  if (state.hideDone) applyFilters();
});

document.querySelectorAll(".chip[data-tier]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip[data-tier]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.tier = btn.dataset.tier;
    applyFilters();
  });
});

document.querySelectorAll(".cat-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.cat = btn.dataset.cat;
    applyFilters();
  });
});

searchInput.addEventListener("input", () => {
  state.q = searchInput.value.trim().toLowerCase();
  applyFilters();
});

document.getElementById("hideDone").addEventListener("change", (event) => {
  state.hideDone = event.target.checked;
  applyFilters();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  state.tier = "all";
  state.cat = "all";
  state.q = "";
  state.hideDone = false;
  searchInput.value = "";
  document.getElementById("hideDone").checked = false;
  document.querySelectorAll(".chip[data-tier]").forEach((b) => b.classList.toggle("is-active", b.dataset.tier === "all"));
  document.querySelectorAll(".cat-chip").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === "all"));
  applyFilters();
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

/* ==========================================================================
   Draw one
   ========================================================================== */

const drawDialog = document.getElementById("drawDialog");
const drawTier = document.getElementById("drawTier");
const drawKicker = document.getElementById("drawKicker");
const drawTitle = document.getElementById("drawTitle");
const drawDesc = document.getElementById("drawDesc");
const drawMeta = document.getElementById("drawMeta");
const drawDoneBtn = document.getElementById("drawDone");
let currentDraw = null;

function drawOne() {
  let pool = rendered.filter((entry) => !done.has(entry.id) && !entry.el.classList.contains("hidden"));
  if (pool.length === 0) pool = rendered.filter((entry) => !done.has(entry.id));

  if (pool.length === 0) {
    currentDraw = null;
    drawTier.textContent = "ALL OF IT";
    drawTier.style.background = "#182231";
    drawKicker.textContent = "NOTHING LEFT TO DRAW";
    drawTitle.textContent = "You did everything.";
    drawDesc.textContent = "For now. Go live a little, then come back and add a few more to the margins.";
    drawMeta.textContent = "The list is a living document";
    drawDoneBtn.textContent = "Close";
    drawDoneBtn.dataset.mode = "close";
    return;
  }

  const entry = pool[Math.floor(Math.random() * pool.length)];
  currentDraw = entry;
  const tier = TIERS[entry.tier];
  const item = entry.el;
  const title = item.querySelector(".entry-title").textContent;
  const desc = item.querySelector(".entry-desc").textContent;
  const cat = item.querySelector(".entry-meta .cat").textContent;
  const time = item.querySelector(".entry-meta span:last-child").textContent;

  drawTier.textContent = tier.price + " \u00b7 " + tier.name;
  drawTier.style.background = tier.hex;
  drawKicker.textContent = "DRAW ONE \u00b7 " + cat.toUpperCase();
  drawTitle.textContent = title;
  drawDesc.textContent = desc;
  drawMeta.textContent = cat + " \u00b7 " + time;
  drawDoneBtn.textContent = "I did this";
  drawDoneBtn.dataset.mode = "done";
}

function openDraw() {
  drawOne();
  if (typeof drawDialog.showModal === "function") {
    drawDialog.showModal();
  } else {
    drawDialog.setAttribute("open", "");
  }
}

document.getElementById("drawBtn").addEventListener("click", openDraw);
document.getElementById("drawAgain").addEventListener("click", drawOne);

drawDoneBtn.addEventListener("click", () => {
  if (drawDoneBtn.dataset.mode === "close") {
    drawDialog.close();
    return;
  }
  if (!currentDraw) return;

  const input = currentDraw.el.querySelector('input[type="checkbox"]');
  if (input && !input.checked) {
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  drawOne();
});

document.getElementById("drawClose").addEventListener("click", () => drawDialog.close());

drawDialog.addEventListener("click", (event) => {
  const rect = drawDialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right ||
                  event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) drawDialog.close();
});

/* ==========================================================================
   Boot
   ========================================================================== */

buildList();
document.querySelectorAll("[data-total]").forEach((el) => {
  el.textContent = String(total);
});
searchInput.placeholder = "Search " + total + " things\u2026";
updateProgress();
applyFilters();
