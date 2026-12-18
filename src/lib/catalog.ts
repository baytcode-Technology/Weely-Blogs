import { fridayEdition288 } from "@/lib/friday-288";
import type { Author, Blog, Bundle, Settings, Topic } from "@/lib/types";

const at = (day: string) => `${day}T08:00:00.000Z`;

const settings: Settings = {
  id: 1,
  hero_eyebrow: "LATEST UPDATES",
  hero_title: "Knowledge. Faith. Community.",
  hero_subtitle: "Latest Islamic articles, announcements and community news.",
  hero_image_url: null,
  updated_at: at("2026-12-18"),
};

const authors: Author[] = [
  ["Imam Yusuf Rahman", "imam-yusuf-rahman", "Imam", "Imam of the masjid. Writes on prayer, character, and community life."],
  ["Ustadh Ahmad Ali", "ustadh-ahmad-ali", "Teacher", "Teaches aqeedah and Islamic history."],
  ["Sister Amina Hassan", "sister-amina-hassan", "Quran teacher", "Helps students connect with the Quran."],
  ["Sheikh Omar Farooq", "sheikh-omar-farooq", "Scholar", "Specialist in Islamic law and comparative religion."],
  ["Ustadhah Maryam Noor", "ustadhah-maryam-noor", "Family counsellor", "Supports families with Islamic counselling."],
  ["Brother Khalid Saeed", "brother-khalid-saeed", "Youth mentor", "Guides young minds in faith and character."],
  [
    "സയ്യിദ് ഹസനി അക്കാദമി",
    "sayyid-hasani-academy",
    "പ്രസിദ്ധീകരണം",
    "വെള്ളിയാഴ്ച്ച പതിപ്പ് പ്രസിദ്ധീകരിക്കുന്നു.",
  ],
].map(([name, slug, role, bio], index) => ({
  id: index + 1,
  name,
  slug,
  role,
  bio,
  avatar_url: null,
  created_at: at("2026-01-0" + (index + 1)),
}));

const topicRows: Array<[number, string, string, string]> = [
  [1, "Prayer", "prayer", "The daily rhythm of Salah."],
  [1, "Quran", "quran", "Reading and living the Book."],
  [1, "Community", "community", "Masjid news and gatherings."],
  [1, "Character", "character", "Akhlaq in everyday life."],
  [2, "Community", "community", "Iftar, visits, and life around the masjid."],
  [2, "Seerah", "seerah", "Lessons from the life of the Prophet."],
  [2, "Youth", "youth", "A place for young people to belong."],
  [3, "Quran", "quran", "Helping children love the Book."],
  [3, "Children", "children", "Raising a calm and kind household."],
  [3, "Tajweed", "tajweed", "The first steps of a clear recitation."],
  [4, "Fiqh", "fiqh", "How a ruling is approached with care."],
  [4, "Hadith", "hadith", "Reading a report with its context."],
  [4, "History", "history", "The early community and its masjids."],
  [4, "Ethics", "ethics", "Rights we owe to the people beside us."],
  [4, "Comparative religion", "comparative-religion", "Speaking about others with respect."],
  [5, "Family", "family", "Peace in the rooms of the house."],
  [5, "Marriage", "marriage", "Mercy between spouses."],
  [6, "Youth", "youth", "Friendship, time, and good company."],
  [6, "Character", "character", "Promises, honesty, and self-command."],
  [7, "വെള്ളിയാഴ്ച്ച പതിപ്പ്", "friday-edition", "എല്ലാ വെള്ളിയാഴ്ചയും ഇറങ്ങുന്ന സന്ദേശം."],
];

const topics: Topic[] = topicRows.map(([author_id, title, slug, description], index) => ({
  id: index + 1,
  author_id,
  title,
  slug,
  description,
  created_at: at("2026-02-01"),
}));

const prayerArticle = `Discover the importance of Salah and how it shapes our daily lives. In a world full of distractions and constant movement, prayer gives us a moment to pause, reconnect with our Creator, and realign our hearts with what truly matters.

> Prayer is the quiet center of the day. From the moment we make wudu, we step into a state of mindfulness and purity. Standing in congregation or praying alone, Salah brings discipline, gratitude, and tranquility into our routine. When done with consistency and presence, prayer becomes a source of strength, comfort, and guidance, nourishing our faith and grounding us through every challenge.

The masjid keeps the hours of the day visible. Fajr asks us to begin before the street is busy. Dhuhr cuts the work in half. Asr is a reminder that the afternoon is not only for errands. Maghrib gathers the family. Isha closes the door on the noise. A person who keeps these meetings soon notices that the day has a shape, and that the shape is kinder than a day left to itself.

Prayer also teaches the body a form of honesty. We wash, we stand, we bow, and we put the forehead on the ground. None of this is for show. It is a repeated confession that we are not the center of the room. Children who grow up seeing this done calmly learn more from the sight than from a lecture.

If the prayer has felt heavy, begin with one prayer on time for a week. Lay the mat out before the time enters. Ask Allah for presence, then recite what you know with care. The aim is not a perfect performance. The aim is to return.`;

type Seed = {
  topic: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  day: string;
  content?: string;
};

const seeds: Seed[] = [
  {
    topic: 1,
    title: "The Importance of Prayer in Daily Life",
    slug: "the-importance-of-prayer-in-daily-life",
    excerpt: "Understanding the deep spiritual and practical benefits of Salah and how it anchors our everyday lives.",
    category: "Islamic knowledge",
    day: "2026-12-18",
    content: prayerArticle,
  },
  {
    topic: 1,
    title: "How to Keep Focus in Salah",
    slug: "how-to-keep-focus-in-salah",
    excerpt: "Practical tips to overcome distractions and pray with presence, khushu, and sincerity.",
    category: "Practical guidance",
    day: "2026-12-02",
    content: `A wandering mind in prayer is a common ache, not a private failure. The remedy begins before the takbir. Silence the phone, face the qiblah a minute early, and recall that you are about to speak to Allah.

> Leave the list of errands outside the prayer. Presence grows when the body is still and the first verses are recited slowly enough to be heard by your own heart.

Choose one phrase of Al-Fatiha each day and linger on its meaning. If the mind leaves, bring it back without anger. Khushu is a practice of returning, and every return is accepted.`,
  },
  {
    topic: 1,
    title: "Teaching Children to Pray",
    slug: "teaching-children-to-pray",
    excerpt: "Simple ways to nurture a love for Salah in children and build a lasting habit.",
    category: "Family and community",
    day: "2026-11-20",
    content: `Children learn prayer first as a picture. They see who stands, how gently the words are said, and whether the adults are at peace when they finish.

Invite them onto the mat beside you before you insist on a full prayer. Let a small child copy the bow. Praise the effort. A habit built with warmth lasts longer than a habit built with fear. The masjid is glad to make room for families at the back of the hall, where a little noise is understood.`,
  },
  {
    topic: 1,
    title: "Friday Prayer at the Masjid",
    slug: "friday-prayer-at-the-masjid",
    excerpt: "The beauty and blessings of Jumuah prayer and its role in our weekly lives.",
    category: "Community",
    day: "2026-11-08",
    content: `Jumuah is the weekly gathering that keeps a neighbourhood from becoming a set of locked doors. The khutbah is short on purpose. It leaves time to pray, to greet, and to ask after the person you did not see all week.

Come early enough to sit without rushing. Greet the people nearest you. If you can stay for ten minutes after the prayer, a newcomer will not be left standing alone in the courtyard.`,
  },
  {
    topic: 1,
    title: "Wudu as a Quiet Reset",
    slug: "wudu-as-a-quiet-reset",
    excerpt: "How the washing before prayer steadies the mind as well as the body.",
    category: "Spiritual growth",
    day: "2026-10-22",
  },
  {
    topic: 1,
    title: "Praying on Time",
    slug: "praying-on-time",
    excerpt: "A simple way to protect the five prayers when the day is already full.",
    category: "Discipline",
    day: "2026-10-04",
  },
  {
    topic: 2,
    title: "A Verse for the Morning",
    slug: "a-verse-for-the-morning",
    excerpt: "Carry one ayah into the day and let it shape a single choice.",
    category: "Quran",
    day: "2026-09-28",
  },
  {
    topic: 2,
    title: "The Etiquette of Recitation",
    slug: "the-etiquette-of-recitation",
    excerpt: "A calm voice, a clean place, and the patience to repeat a line.",
    category: "Quran",
    day: "2026-09-18",
  },
  {
    topic: 2,
    title: "Memorising with Patience",
    slug: "memorising-with-patience",
    excerpt: "Small daily portions keep the Quran close without exhausting a family.",
    category: "Quran",
    day: "2026-09-08",
  },
  {
    topic: 2,
    title: "Living with the Quran",
    slug: "living-with-the-quran",
    excerpt: "Reading is the start. The next step is to let a verse correct one habit.",
    category: "Quran",
    day: "2026-08-28",
  },
  {
    topic: 3,
    title: "The Masjid Door is Open",
    slug: "the-masjid-door-is-open",
    excerpt: "What a neighbourhood gains when the prayer hall stays welcoming.",
    category: "Community",
    day: "2026-09-22",
  },
  {
    topic: 3,
    title: "Sharing a Meal",
    slug: "sharing-a-meal",
    excerpt: "Food after prayer is one of the easiest ways to know a new face.",
    category: "Community",
    day: "2026-09-12",
  },
  {
    topic: 3,
    title: "Visiting the Sick",
    slug: "visiting-the-sick",
    excerpt: "A short visit from the community is a mercy that does not need a speech.",
    category: "Community",
    day: "2026-09-02",
  },
  {
    topic: 3,
    title: "Neighbours First",
    slug: "neighbours-first",
    excerpt: "The people who live beside the masjid have a claim on our kindness.",
    category: "Community",
    day: "2026-08-20",
  },
  {
    topic: 3,
    title: "A Clean Prayer Hall",
    slug: "a-clean-prayer-hall",
    excerpt: "Looking after the room we pray in is itself an act of care.",
    category: "Community",
    day: "2026-08-10",
  },
  {
    topic: 4,
    title: "Honesty in Small Things",
    slug: "honesty-in-small-things",
    excerpt: "Character is built in the sentences nobody is watching.",
    category: "Character",
    day: "2026-09-15",
  },
  {
    topic: 4,
    title: "Guarding the Tongue",
    slug: "guarding-the-tongue",
    excerpt: "A softer word at home does more good than a long lecture.",
    category: "Character",
    day: "2026-08-30",
  },
  {
    topic: 4,
    title: "Patience at Home",
    slug: "patience-at-home",
    excerpt: "The first place akhlaq is tested is the kitchen, not the podium.",
    category: "Character",
    day: "2026-08-15",
  },
  {
    topic: 5,
    title: "Community Iftar This Ramadan",
    slug: "community-iftar-this-ramadan",
    excerpt: "Join us for a night of breaking fast, prayer, and building bonds within our community.",
    category: "Community",
    day: "2026-12-12",
    content: `The masjid will open its doors for a shared iftar. Dates and water are set out as the adhan is called, and a simple meal follows the maghrib prayer.

Come whether you are fasting or supporting someone who is. Bring a dish if you can, and bring nothing if you cannot. There is a place either way. Families, students, and anyone new to the street are especially welcome. The evening closes with isha and a short reminder, then the hall is yours for conversation.

If you would like to help with serving or setting tables, leave your name at the office during the week. The work is light, and it is how many of us first learned each other's names.`,
  },
  {
    topic: 6,
    title: "A Mercy to the Worlds",
    slug: "a-mercy-to-the-worlds",
    excerpt: "One quality from the Seerah we can practise before the week is over.",
    category: "Seerah",
    day: "2026-09-05",
  },
  {
    topic: 7,
    title: "Youth Night at the Masjid",
    slug: "youth-night-at-the-masjid",
    excerpt: "An evening of circles, sport, and a reminder that the hall belongs to them too.",
    category: "Youth",
    day: "2026-08-25",
  },
  {
    topic: 8,
    title: "Teaching Children the Quran",
    slug: "teaching-children-the-quran",
    excerpt: "Practical guidance for parents on nurturing love for the Quran in our children.",
    category: "Quran",
    day: "2026-12-08",
    content: `A child does not fall in love with the Quran because a timetable says so. They fall in love when they hear it recited in a house that is not tense, and when the person teaching them is glad to repeat a line.

Begin with a short surah and a story of its meaning in plain words. Sit on the floor together. Stop while the child is still willing. Five gentle minutes every day will do more than a long session that ends in tears.

The weekend class at the masjid is there to support the home, not to replace it. Parents who stay for the last ten minutes often find that the lesson continues in the car, which is exactly what we hope for.`,
  },
  {
    topic: 9,
    title: "Raising Kind Children",
    slug: "raising-kind-children",
    excerpt: "Small household customs that teach mercy before they teach manners.",
    category: "Children",
    day: "2026-09-01",
  },
  {
    topic: 10,
    title: "The First Rules of Tajweed",
    slug: "the-first-rules-of-tajweed",
    excerpt: "Where a new reciter should begin, and what can wait until later.",
    category: "Tajweed",
    day: "2026-08-18",
  },
  {
    topic: 11,
    title: "How a Ruling is Built",
    slug: "how-a-ruling-is-built",
    excerpt: "A plain account of why scholars ask for the full question before they answer.",
    category: "Fiqh",
    day: "2026-09-20",
  },
  {
    topic: 12,
    title: "Reading a Hadith with Care",
    slug: "reading-a-hadith-with-care",
    excerpt: "Context, wording, and the danger of a report pulled out of a thread.",
    category: "Hadith",
    day: "2026-09-10",
  },
  {
    topic: 13,
    title: "The First Masjid",
    slug: "the-first-masjid",
    excerpt: "What the earliest prayer halls were for, besides the prayer itself.",
    category: "History",
    day: "2026-08-22",
  },
  {
    topic: 14,
    title: "Rights of the Neighbour",
    slug: "rights-of-the-neighbour",
    excerpt: "A reminder that the person next door is part of our religious duty.",
    category: "Ethics",
    day: "2026-08-12",
  },
  {
    topic: 15,
    title: "Speaking about Others with Respect",
    slug: "speaking-about-others-with-respect",
    excerpt: "How to describe a difference of belief without contempt.",
    category: "Comparative religion",
    day: "2026-08-02",
  },
  {
    topic: 16,
    title: "Peace at the Dinner Table",
    slug: "peace-at-the-dinner-table",
    excerpt: "A family counsellor's notes on meals, phones, and unhurried talk.",
    category: "Family",
    day: "2026-09-06",
  },
  {
    topic: 17,
    title: "Mercy between Spouses",
    slug: "mercy-between-spouses",
    excerpt: "Repair begins with a softer tone, long before it needs a perfect speech.",
    category: "Marriage",
    day: "2026-08-16",
  },
  {
    topic: 18,
    title: "A Good Friend",
    slug: "a-good-friend",
    excerpt: "Choosing company that makes the next good deed easier.",
    category: "Youth",
    day: "2026-09-09",
  },
  {
    topic: 19,
    title: "Keeping a Promise",
    slug: "keeping-a-promise",
    excerpt: "Why a small promise kept is a large part of a young person's honour.",
    category: "Character",
    day: "2026-08-19",
  },
];

const blogs: Blog[] = seeds.map((seed, index) => ({
  id: index + 1,
  topic_id: seed.topic,
  title: seed.title,
  slug: seed.slug,
  excerpt: seed.excerpt,
  content:
    seed.content ??
    `${seed.excerpt}\n\nThis reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.`,
  cover_url: null,
  category_label: seed.category,
  published_at: at(seed.day),
  created_at: at(seed.day),
}));

blogs.unshift({
  id: blogs.length + 1,
  topic_id: topics.length,
  title: "വെള്ളിയാഴ്ച്ച പതിപ്പ് 288",
  slug: "friday-edition-288",
  excerpt: "മുഖലിഖിതം, ജുമുഅ സന്ദേശം, ഖുർആൻ പ്രകാശം, വാർത്ത, ഫിഖ്ഹ് തീരുമാനങ്ങൾ.",
  content: fridayEdition288,
  cover_url: null,
  category_label: "പതിപ്പ് 288",
  published_at: "2026-12-18T16:00:00.000Z",
  created_at: "2026-12-18T16:00:00.000Z",
});

export const catalog: Bundle = { authors, topics, blogs, settings };

export function cloneCatalog(): Bundle {
  return structuredClone(catalog);
}
