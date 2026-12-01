/**
 * ═══════════════════════════════════════════════════════════════════
 *  SINGLE SOURCE OF TRUTH
 * ═══════════════════════════════════════════════════════════════════
 *  Everything you'll want to change before launch lives in this file.
 *  The name is used in ~20 places across the page — change it here
 *  once and it updates everywhere.
 *
 *  LANGUAGE RULES APPLIED TO EVERY STRING BELOW
 *  ────────────────────────────────────────────
 *  Copy follows ASD-STE100 (Simplified Technical English) writing rules,
 *  adapted for marketing prose:
 *    • Active voice, simple present tense.
 *    • One topic per sentence. 20 words or fewer.
 *    • One word, one meaning. The product vocabulary is fixed:
 *        card / deck / round / swipe / match / yes / no / count / filter.
 *      Never substitute "option", "suggestion", "pick" or "choice" for
 *      "card" — a reader who meets four words for one object has to
 *      stop and map them.
 *    • No idiom, no metaphor, no humour that depends on a shared joke.
 *    • Noun clusters of three words at most.
 *    • Say what is true in the positive. Negations only where they
 *      correct a measured misreading (see `hero.clarifier`).
 *  Deviations are deliberate and marked where they occur.
 * ═══════════════════════════════════════════════════════════════════
 */

export const site = {
  /** Product name. Swap this when you lock in the final name. */
  name: "YouChoose",

  /* The tagline is the second half of the <title>, so it's often the first
     thing anyone sees — in a tab, a search result, a shared link. It has to
     say what the app IS, not be clever. */
  tagline: "The decision app for couples and friend groups",

  /** Meta description — keep under ~155 characters for search results. */
  description:
    "Couples and friend groups swipe the same cards on their own phones. YouChoose shows every card the group likes, and how many people said yes.",

  /** Absolute URL of the deployed site, used for canonical + OG tags. */
  url: "https://JackEstes06.github.io/YouChoose_LandingPage",

  /** Shown in the footer. */
  contactEmail: "hello@youchoose.app",
  copyrightYear: new Date().getFullYear(),
} as const;

/**
 * ───────────────────────────────────────────────────────────────────
 *  EMAIL SIGNUP
 * ───────────────────────────────────────────────────────────────────
 *  Two modes are supported:
 *
 *  ══ EASIEST WAY — paste ONE link ═══════════════════════════════════
 *
 *  In your Google Form: the ⋮ menu (top right) → "Get pre-filled link"
 *  → type anything into the email question (e.g. a@b.com) → "Get link"
 *  → "COPY LINK". Paste that whole URL into PREFILLED_LINK below.
 *
 *  That single URL contains both things this needs — the form ID and
 *  the `entry.XXXXXXXXX` name of the email question — so they're pulled
 *  out automatically.
 *
 *  ══ OR set the two values by hand ═══════════════════════════════════
 *
 *    actionUrl    Your form's /viewform URL with `viewform` swapped for
 *                 `formResponse`.
 *    emailFieldId The email input's `name` attribute. Looks like
 *                 `entry.1234567890`.
 *
 *  ══ Either way, check these two Form settings ═══════════════════════
 *
 *    • "Limit to 1 response" must be OFF (it requires Google sign-in)
 *    • The form must not be restricted to your organization
 * ───────────────────────────────────────────────────────────────────
 */

/** Your live form. Taken from the embed code — this one is done. */
const FORM_ID = "1FAIpQLScFvN5X1tFs6lfWBkptA28j1fqmccFGFgmUwDz-xTz3WmJB3Q";

/** The email question's field name, read off a pre-filled link. */
const EMAIL_FIELD_ID = "entry.1825157573";
const PREFILLED_LINK = "";

/**
 * Pulls the POST endpoint and the email field name out of a Google Forms
 * pre-filled link. Returns null if the link is empty or isn't one.
 */
function parsePrefilledLink(
  link: string,
): { actionUrl: string; emailFieldId: string } | null {
  if (!link.trim()) return null;
  try {
    const url = new URL(link.trim());
    const field = [...url.searchParams.keys()].find((key) =>
      key.startsWith("entry."),
    );
    if (!field || !url.pathname.includes("/forms/")) return null;
    return {
      actionUrl: `${url.origin}${url.pathname.replace(/\/viewform\/?$/, "/formResponse")}`,
      emailFieldId: field,
    };
  } catch {
    return null;
  }
}

const derived = parsePrefilledLink(PREFILLED_LINK);
const fieldId = derived?.emailFieldId ?? EMAIL_FIELD_ID.trim();

export const signup = {
  mode: "post" as "post" | "link",

  /** Google Form POST endpoint. */
  actionUrl:
    derived?.actionUrl ??
    `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`,

  /** Public link to the form itself, used by `mode: 'link'`. */
  viewUrl: `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`,

  /** The `entry.XXXXXXXXX` name of the email question. */
  emailFieldId: fieldId,

  /** True once responses will actually reach the form. */
  configured: /^entry\.\d+$/.test(fieldId),

  /** Microcopy around the form. */
  heading: "Get an invite to the closed test",
  subheading:
    "The closed test starts in February 2027 and takes 15 people. Add your email and we tell you when a place opens. You also get a vote on the deck we build next.",
  buttonLabel: "Join the waitlist",
  buttonLabelBusy: "Adding you…",

  /** The thank-you block that replaces the form in place after a signup. */
  successTitle: "You are on the list",
  successBody:
    "We send one email when the test opens. You also get a vote on the deck we build next.",

  /** Validation messages. Each says what is wrong and what to do about it. */
  errorEmpty: "Type your email address to join the waitlist.",
  errorNoAt: "An email address needs an @ sign. Add one and try again.",
  errorMalformed: "That address looks incomplete. Please check it.",
  errorNetwork: "The form did not send. Please try again in a moment.",

  privacyNote:
    "One email when the test opens. We do not sell your address. Unsubscribe with one click.",
};

/**
 * ───────────────────────────────────────────────────────────────────
 *  APP STORE LINKS
 * ───────────────────────────────────────────────────────────────────
 *  Both listings go in at the end of Sprint 4 (target 2027-03-30), so
 *  these render as visible "Coming soon" placeholders until then.
 *  Paste the URL into `url` and flip `live` to true when they are up.
 * ───────────────────────────────────────────────────────────────────
 */
export const stores = [
  {
    id: "apple",
    name: "App Store",
    preLabel: "Coming soon to the",
    live: false,
    url: "", // e.g. https://apps.apple.com/us/app/youchoose/id0000000000
  },
  {
    id: "google",
    name: "Google Play",
    preLabel: "Coming soon to",
    live: false,
    url: "", // e.g. https://play.google.com/store/apps/details?id=app.youchoose
  },
] as const;

/**
 * ───────────────────────────────────────────────────────────────────
 *  PAGE CONTENT
 * ───────────────────────────────────────────────────────────────────
 */

/** Above-the-fold pitch board. The whole product story fits on one
 *  screen, because this page runs behind a live two-minute pitch and
 *  nobody scrolls a slide.
 *
 *  The headline carries the positioning that survived Validated Learning
 *  cycle 2 (2026-10-31). The old headline sold relief from the standoff
 *  over who decides. The survey killed that premise: frustration did not
 *  move with how a group decided (3.50 one person picked / 3.56 talked it
 *  out / 3.85 group chat), and only 20.8% said one person picked. What
 *  people actually wanted was a new idea and a fast answer. So the
 *  headline now sells discovery and speed, in that order.
 *
 *  `clarifier` stays. Swipe cards plus the word "couples" reads as a
 *  dating app to cold visitors — the single most common misread in user
 *  testing. This is a correction of a measured misreading, which is why
 *  it is the one negation on the board. */
export const hero = {
  eyebrow: "A BYU Marriott School capstone · Provo, Utah",
  headline: "Find something new to do.",
  headlineAccent: "Agree on it in three minutes.",
  subhead:
    "YouChoose is for couples, roommates and friend groups. Everyone swipes the same cards on their own phone. The app shows every card the group likes, and how many people said yes.",
  clarifier:
    "YouChoose is a decision app, not a dating app. You connect with people you already know.",
  proofPoints: [
    "Five decks, 186 cards",
    "One round, about three minutes",
    "Counts shown, names private",
    "Free, with no subscription",
  ],
} as const;

/** The three-step flow. `title` alone has to carry the step on the
 *  pitch board, where there is no room for the body text. */
export const steps = [
  {
    number: "01",
    title: "Invite your group",
    body: "Send one invite to your partner, your roommate, or the whole group. Each person swipes on their own phone, at their own speed.",
  },
  {
    number: "02",
    title: "Swipe one round",
    body: "A round holds 12 cards. The app ranks them from the tastes you set when you joined. Swipe right for yes and left for no.",
  },
  {
    number: "03",
    title: "See who agreed",
    body: "The app shows every card the group likes and the count of yes votes. When nobody agrees on one card, it shows the closest cards instead.",
  },
] as const;

/** Differentiator cards. The section they sit in answers the competitor
 *  the survey actually named: for groups of three or more, 39% said the
 *  thing they use today is the group chat.
 *
 *  `body` renders as HTML so the two mode names can be set as accent
 *  terms — keep the markup to <em>. */
export const features = [
  {
    icon: "sparkle",
    title: "The app learns from every swipe",
    body: "Your swipes rank the next round. After a few rounds the app stops dealing the restaurant that one of you turns down every time.",
  },
  {
    icon: "users",
    title: "You see how many people said yes",
    body: "Each card carries a count, for example 2 of 3. The app never shows who said no, so nobody has to defend a vote.",
  },
  {
    icon: "filter",
    title: "Filters for distance and price",
    body: "Set a distance limit and a price limit. Filter further by cuisine, genre, streaming service, indoor or outdoor, and energy level.",
  },
  {
    icon: "dice",
    title: "Two modes on one button",
    body: "<em>Sure Thing</em> deals the card your group is most likely to accept. <em>Wildcard</em> deals one from outside your usual range.",
  },
  {
    icon: "clock",
    title: "A two-minute round",
    body: "Start the timer when the group is short of time. At zero the app offers the card with the most yes votes, and the round ends with a plan.",
  },
  {
    icon: "shield",
    title: "Five decks, two of them city-free",
    body: "Restaurants, movies, shows, date ideas and activities. The date idea and activity cards name no venue, so they work in any city.",
  },
] as const;

/** The band directly under the hero: who it is for, then what it covers. */
export const strip = {
  audience:
    "Built for the couple, the roommates and the group chat that want a new idea tonight, and want it fast.",
  label: "Five decks and 186 cards today. These are the cards and the filters you swipe through:",
} as const;

/** Marquee chips. Deck names first, then real filter values — the row
 *  shows breadth and the filter system in one pass. Every chip below
 *  exists in the catalog or the facet list; nothing here is aspirational. */
export const categories = [
  "Restaurants",
  "Movies",
  "Shows",
  "Date ideas",
  "Activities",
  "Italian",
  "Comedy",
  "Netflix",
  "Outdoor",
  "Low-key",
  "Under $20",
  "Within 10 miles",
] as const;

/** Side-by-side comparison. This is the clearest statement of the value
 *  proposition on the page, so it sits above the research and below the
 *  feature cards. Rows are ordered by what the survey said people care
 *  about: a new idea first, then speed, then the social cost. */
export const comparison = {
  heading: "Three ways a group decides tonight",
  lead: "The group chat is the real competitor. 39% of respondents in groups of three or more named it as the way they decide today.",
  columns: ["The group chat", "A random picker", "YouChoose"],
  rows: [
    {
      label: "Where the ideas come from",
      values: [
        "Whoever speaks first",
        "A list someone typed once",
        "Five decks, ranked by your tastes",
      ],
    },
    {
      label: "Time to an answer",
      values: ["Minutes to hours", "One second", "About three minutes"],
    },
    {
      label: "Does everyone get a say",
      values: ["The loudest voice wins", "Nobody votes", "Every person swipes every card"],
    },
    {
      label: "Cost of saying no",
      values: ["You say it to the group", "Not applicable", "The app shows counts, not names"],
    },
    {
      label: "Does it improve",
      values: ["No record is kept", "No record is kept", "Every swipe ranks the next round"],
    },
  ],
} as const;

/** Research section. The professor asked for more content and a clearer
 *  value proposition; this is the evidence under both. Every number here
 *  traces to VL#1 (Oct 2–3), the n=48 survey (Oct 23–27) or the 8-person
 *  group study. The significance caveat in item 3 is deliberate — the
 *  segment split is directional at this sample size (Fisher exact
 *  p = 0.12 and p = 0.22) and the page should not claim more. */
export const evidence = {
  heading: "What 48 people told us",
  lead: "We ran two rounds of research in October 2026. The second round changed the product.",
  stats: [
    { value: "48", label: "survey responses" },
    { value: "3", label: "recorded interviews" },
    { value: "8", label: "people in the group study" },
    { value: "186", label: "cards built since" },
  ],
  items: [
    {
      title: "Our first idea was wrong",
      body: "We thought the problem was the standoff over who decides. Frustration did not change with how a group decided. So we rebuilt the app around discovery and speed.",
    },
    {
      title: "Couples and groups want different things",
      body: "Couples asked for distance and price filters. Groups asked to see how many people liked each card. The app now does both. At 48 responses this split is a direction to test, not a proven result.",
    },
    {
      title: "The group chat is the competitor",
      body: "39% of groups named the group chat as the way they decide today, against 16% of couples. Two separate studies found the same thing.",
    },
    {
      title: "Nobody wants a subscription",
      body: "Four people out of 48 would pay $20 a year. The app stays free. We are testing discounts from Provo restaurants instead.",
    },
  ],
} as const;

/** Dated roadmap. Sprint dates come from the Winter 2027 project plan.
 *  Dates are stated plainly and are easy to check later, which is the
 *  point: a roadmap nobody can audit is decoration. */
export const roadmap = {
  heading: "What happens next",
  lead: "Four sprints run from January to March 2027. Each one ends with a report.",
  phases: [
    {
      when: "January 2027",
      title: "Join with one tap",
      body: "The second person opens a link and starts to swipe. No account and no install. 25% of the survey asked for this.",
      state: "next",
    },
    {
      when: "February 2027",
      title: "Closed test with 15 people",
      body: "The closed test runs the speed and return-rate gates, and starts the Google Play review clock.",
      state: "planned",
    },
    {
      when: "March 2027",
      title: "Research round three",
      body: "We recruit couples and groups in equal numbers, with the pass marks written down before the round starts.",
      state: "planned",
    },
    {
      when: "End of March 2027",
      title: "Both stores",
      body: "We submit to the App Store and Google Play, and close the business case.",
      state: "planned",
    },
  ],
} as const;

/** Objection-handling FAQ. Short answers.
 *  The dating-app question is first on purpose: it was the single most
 *  common misread in testing, and the first item renders open. */
export const faqs = [
  {
    q: "Is this a dating app?",
    a: "No. YouChoose is for people who are already together: partners, roommates and friend groups. You connect with a person you know. The app has no public profiles and no strangers.",
  },
  {
    q: "What does it cost?",
    a: "The app is free. We tested a paid plan twice and people turned it down both times, so there is no subscription. We are testing discounts from local restaurants instead, and we will say so plainly if that changes.",
  },
  {
    q: "When can I use it?",
    a: "A closed test with 15 people starts in February 2027. We submit to the App Store and Google Play at the end of March 2027. The waitlist is how you get a place in the closed test.",
  },
  {
    q: "Does the other person need to install the app?",
    a: "Today, yes. A one-tap join with no install is the first job of the January sprint, because a quarter of the people we surveyed asked for it.",
  },
  {
    q: "How is this different from a wheel that picks at random?",
    a: "A random pick ignores what you like, so somebody turns it down. YouChoose shows a card only after each person has swiped on it. The app also keeps your swipes, so the next round ranks closer to your taste.",
  },
  {
    q: "Which cities does it work in?",
    a: "The restaurant deck uses a Provo, Utah catalog today, and the show deck follows the streaming services we track. The date idea and activity decks name no venue, so those work in any city.",
  },
] as const;
