-- Sample library matching the public pages. Run after supabase/migrations/0001_init.sql.
-- The migration already inserts the hero row.

insert into public.authors (name, slug, role, bio) values ($q$Imam Yusuf Rahman$q$, $q$imam-yusuf-rahman$q$, $q$Imam$q$, $q$Imam of the masjid. Writes on prayer, character, and community life.$q$);
insert into public.authors (name, slug, role, bio) values ($q$Ustadh Ahmad Ali$q$, $q$ustadh-ahmad-ali$q$, $q$Teacher$q$, $q$Teaches aqeedah and Islamic history.$q$);
insert into public.authors (name, slug, role, bio) values ($q$Sister Amina Hassan$q$, $q$sister-amina-hassan$q$, $q$Quran teacher$q$, $q$Helps students connect with the Quran.$q$);
insert into public.authors (name, slug, role, bio) values ($q$Sheikh Omar Farooq$q$, $q$sheikh-omar-farooq$q$, $q$Scholar$q$, $q$Specialist in Islamic law and comparative religion.$q$);
insert into public.authors (name, slug, role, bio) values ($q$Ustadhah Maryam Noor$q$, $q$ustadhah-maryam-noor$q$, $q$Family counsellor$q$, $q$Supports families with Islamic counselling.$q$);
insert into public.authors (name, slug, role, bio) values ($q$Brother Khalid Saeed$q$, $q$brother-khalid-saeed$q$, $q$Youth mentor$q$, $q$Guides young minds in faith and character.$q$);

insert into public.topics (author_id, title, slug, description)
select id, $q$Prayer$q$, $q$prayer$q$, $q$The daily rhythm of Salah.$q$
from public.authors where slug = $q$imam-yusuf-rahman$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Quran$q$, $q$quran$q$, $q$Reading and living the Book.$q$
from public.authors where slug = $q$imam-yusuf-rahman$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Community$q$, $q$community$q$, $q$Masjid news and gatherings.$q$
from public.authors where slug = $q$imam-yusuf-rahman$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Character$q$, $q$character$q$, $q$Akhlaq in everyday life.$q$
from public.authors where slug = $q$imam-yusuf-rahman$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Community$q$, $q$community$q$, $q$Iftar, visits, and life around the masjid.$q$
from public.authors where slug = $q$ustadh-ahmad-ali$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Seerah$q$, $q$seerah$q$, $q$Lessons from the life of the Prophet.$q$
from public.authors where slug = $q$ustadh-ahmad-ali$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Youth$q$, $q$youth$q$, $q$A place for young people to belong.$q$
from public.authors where slug = $q$ustadh-ahmad-ali$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Quran$q$, $q$quran$q$, $q$Helping children love the Book.$q$
from public.authors where slug = $q$sister-amina-hassan$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Children$q$, $q$children$q$, $q$Raising a calm and kind household.$q$
from public.authors where slug = $q$sister-amina-hassan$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Tajweed$q$, $q$tajweed$q$, $q$The first steps of a clear recitation.$q$
from public.authors where slug = $q$sister-amina-hassan$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Fiqh$q$, $q$fiqh$q$, $q$How a ruling is approached with care.$q$
from public.authors where slug = $q$sheikh-omar-farooq$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Hadith$q$, $q$hadith$q$, $q$Reading a report with its context.$q$
from public.authors where slug = $q$sheikh-omar-farooq$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$History$q$, $q$history$q$, $q$The early community and its masjids.$q$
from public.authors where slug = $q$sheikh-omar-farooq$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Ethics$q$, $q$ethics$q$, $q$Rights we owe to the people beside us.$q$
from public.authors where slug = $q$sheikh-omar-farooq$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Comparative religion$q$, $q$comparative-religion$q$, $q$Speaking about others with respect.$q$
from public.authors where slug = $q$sheikh-omar-farooq$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Family$q$, $q$family$q$, $q$Peace in the rooms of the house.$q$
from public.authors where slug = $q$ustadhah-maryam-noor$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Marriage$q$, $q$marriage$q$, $q$Mercy between spouses.$q$
from public.authors where slug = $q$ustadhah-maryam-noor$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Youth$q$, $q$youth$q$, $q$Friendship, time, and good company.$q$
from public.authors where slug = $q$brother-khalid-saeed$q$;
insert into public.topics (author_id, title, slug, description)
select id, $q$Character$q$, $q$character$q$, $q$Promises, honesty, and self-command.$q$
from public.authors where slug = $q$brother-khalid-saeed$q$;

insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$The Importance of Prayer in Daily Life$q$, $q$the-importance-of-prayer-in-daily-life$q$, $q$Understanding the deep spiritual and practical benefits of Salah and how it anchors our everyday lives.$q$, $q$Discover the importance of Salah and how it shapes our daily lives. In a world full of distractions and constant movement, prayer gives us a moment to pause, reconnect with our Creator, and realign our hearts with what truly matters.

> Prayer is the quiet center of the day. From the moment we make wudu, we step into a state of mindfulness and purity. Standing in congregation or praying alone, Salah brings discipline, gratitude, and tranquility into our routine. When done with consistency and presence, prayer becomes a source of strength, comfort, and guidance, nourishing our faith and grounding us through every challenge.

The masjid keeps the hours of the day visible. Fajr asks us to begin before the street is busy. Dhuhr cuts the work in half. Asr is a reminder that the afternoon is not only for errands. Maghrib gathers the family. Isha closes the door on the noise. A person who keeps these meetings soon notices that the day has a shape, and that the shape is kinder than a day left to itself.

Prayer also teaches the body a form of honesty. We wash, we stand, we bow, and we put the forehead on the ground. None of this is for show. It is a repeated confession that we are not the center of the room. Children who grow up seeing this done calmly learn more from the sight than from a lecture.

If the prayer has felt heavy, begin with one prayer on time for a week. Lay the mat out before the time enters. Ask Allah for presence, then recite what you know with care. The aim is not a perfect performance. The aim is to return.$q$, $q$Islamic knowledge$q$, $q$2026-12-18T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$How to Keep Focus in Salah$q$, $q$how-to-keep-focus-in-salah$q$, $q$Practical tips to overcome distractions and pray with presence, khushu, and sincerity.$q$, $q$A wandering mind in prayer is a common ache, not a private failure. The remedy begins before the takbir. Silence the phone, face the qiblah a minute early, and recall that you are about to speak to Allah.

> Leave the list of errands outside the prayer. Presence grows when the body is still and the first verses are recited slowly enough to be heard by your own heart.

Choose one phrase of Al-Fatiha each day and linger on its meaning. If the mind leaves, bring it back without anger. Khushu is a practice of returning, and every return is accepted.$q$, $q$Practical guidance$q$, $q$2026-12-02T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Teaching Children to Pray$q$, $q$teaching-children-to-pray$q$, $q$Simple ways to nurture a love for Salah in children and build a lasting habit.$q$, $q$Children learn prayer first as a picture. They see who stands, how gently the words are said, and whether the adults are at peace when they finish.

Invite them onto the mat beside you before you insist on a full prayer. Let a small child copy the bow. Praise the effort. A habit built with warmth lasts longer than a habit built with fear. The masjid is glad to make room for families at the back of the hall, where a little noise is understood.$q$, $q$Family and community$q$, $q$2026-11-20T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Friday Prayer at the Masjid$q$, $q$friday-prayer-at-the-masjid$q$, $q$The beauty and blessings of Jumuah prayer and its role in our weekly lives.$q$, $q$Jumuah is the weekly gathering that keeps a neighbourhood from becoming a set of locked doors. The khutbah is short on purpose. It leaves time to pray, to greet, and to ask after the person you did not see all week.

Come early enough to sit without rushing. Greet the people nearest you. If you can stay for ten minutes after the prayer, a newcomer will not be left standing alone in the courtyard.$q$, $q$Community$q$, $q$2026-11-08T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Wudu as a Quiet Reset$q$, $q$wudu-as-a-quiet-reset$q$, $q$How the washing before prayer steadies the mind as well as the body.$q$, $q$How the washing before prayer steadies the mind as well as the body.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Spiritual growth$q$, $q$2026-10-22T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Praying on Time$q$, $q$praying-on-time$q$, $q$A simple way to protect the five prayers when the day is already full.$q$, $q$A simple way to protect the five prayers when the day is already full.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Discipline$q$, $q$2026-10-04T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$prayer$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$A Verse for the Morning$q$, $q$a-verse-for-the-morning$q$, $q$Carry one ayah into the day and let it shape a single choice.$q$, $q$Carry one ayah into the day and let it shape a single choice.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Quran$q$, $q$2026-09-28T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$quran$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$The Etiquette of Recitation$q$, $q$the-etiquette-of-recitation$q$, $q$A calm voice, a clean place, and the patience to repeat a line.$q$, $q$A calm voice, a clean place, and the patience to repeat a line.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Quran$q$, $q$2026-09-18T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$quran$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Memorising with Patience$q$, $q$memorising-with-patience$q$, $q$Small daily portions keep the Quran close without exhausting a family.$q$, $q$Small daily portions keep the Quran close without exhausting a family.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Quran$q$, $q$2026-09-08T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$quran$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Living with the Quran$q$, $q$living-with-the-quran$q$, $q$Reading is the start. The next step is to let a verse correct one habit.$q$, $q$Reading is the start. The next step is to let a verse correct one habit.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Quran$q$, $q$2026-08-28T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$quran$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$The Masjid Door is Open$q$, $q$the-masjid-door-is-open$q$, $q$What a neighbourhood gains when the prayer hall stays welcoming.$q$, $q$What a neighbourhood gains when the prayer hall stays welcoming.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Community$q$, $q$2026-09-22T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Sharing a Meal$q$, $q$sharing-a-meal$q$, $q$Food after prayer is one of the easiest ways to know a new face.$q$, $q$Food after prayer is one of the easiest ways to know a new face.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Community$q$, $q$2026-09-12T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Visiting the Sick$q$, $q$visiting-the-sick$q$, $q$A short visit from the community is a mercy that does not need a speech.$q$, $q$A short visit from the community is a mercy that does not need a speech.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Community$q$, $q$2026-09-02T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Neighbours First$q$, $q$neighbours-first$q$, $q$The people who live beside the masjid have a claim on our kindness.$q$, $q$The people who live beside the masjid have a claim on our kindness.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Community$q$, $q$2026-08-20T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$A Clean Prayer Hall$q$, $q$a-clean-prayer-hall$q$, $q$Looking after the room we pray in is itself an act of care.$q$, $q$Looking after the room we pray in is itself an act of care.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Community$q$, $q$2026-08-10T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Honesty in Small Things$q$, $q$honesty-in-small-things$q$, $q$Character is built in the sentences nobody is watching.$q$, $q$Character is built in the sentences nobody is watching.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Character$q$, $q$2026-09-15T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$character$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Guarding the Tongue$q$, $q$guarding-the-tongue$q$, $q$A softer word at home does more good than a long lecture.$q$, $q$A softer word at home does more good than a long lecture.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Character$q$, $q$2026-08-30T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$character$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Patience at Home$q$, $q$patience-at-home$q$, $q$The first place akhlaq is tested is the kitchen, not the podium.$q$, $q$The first place akhlaq is tested is the kitchen, not the podium.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Character$q$, $q$2026-08-15T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$imam-yusuf-rahman$q$ and t.slug = $q$character$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Community Iftar This Ramadan$q$, $q$community-iftar-this-ramadan$q$, $q$Join us for a night of breaking fast, prayer, and building bonds within our community.$q$, $q$The masjid will open its doors for a shared iftar. Dates and water are set out as the adhan is called, and a simple meal follows the maghrib prayer.

Come whether you are fasting or supporting someone who is. Bring a dish if you can, and bring nothing if you cannot. There is a place either way. Families, students, and anyone new to the street are especially welcome. The evening closes with isha and a short reminder, then the hall is yours for conversation.

If you would like to help with serving or setting tables, leave your name at the office during the week. The work is light, and it is how many of us first learned each other's names.$q$, $q$Community$q$, $q$2026-12-12T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$ustadh-ahmad-ali$q$ and t.slug = $q$community$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$A Mercy to the Worlds$q$, $q$a-mercy-to-the-worlds$q$, $q$One quality from the Seerah we can practise before the week is over.$q$, $q$One quality from the Seerah we can practise before the week is over.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Seerah$q$, $q$2026-09-05T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$ustadh-ahmad-ali$q$ and t.slug = $q$seerah$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Youth Night at the Masjid$q$, $q$youth-night-at-the-masjid$q$, $q$An evening of circles, sport, and a reminder that the hall belongs to them too.$q$, $q$An evening of circles, sport, and a reminder that the hall belongs to them too.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Youth$q$, $q$2026-08-25T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$ustadh-ahmad-ali$q$ and t.slug = $q$youth$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Teaching Children the Quran$q$, $q$teaching-children-the-quran$q$, $q$Practical guidance for parents on nurturing love for the Quran in our children.$q$, $q$A child does not fall in love with the Quran because a timetable says so. They fall in love when they hear it recited in a house that is not tense, and when the person teaching them is glad to repeat a line.

Begin with a short surah and a story of its meaning in plain words. Sit on the floor together. Stop while the child is still willing. Five gentle minutes every day will do more than a long session that ends in tears.

The weekend class at the masjid is there to support the home, not to replace it. Parents who stay for the last ten minutes often find that the lesson continues in the car, which is exactly what we hope for.$q$, $q$Quran$q$, $q$2026-12-08T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sister-amina-hassan$q$ and t.slug = $q$quran$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Raising Kind Children$q$, $q$raising-kind-children$q$, $q$Small household customs that teach mercy before they teach manners.$q$, $q$Small household customs that teach mercy before they teach manners.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Children$q$, $q$2026-09-01T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sister-amina-hassan$q$ and t.slug = $q$children$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$The First Rules of Tajweed$q$, $q$the-first-rules-of-tajweed$q$, $q$Where a new reciter should begin, and what can wait until later.$q$, $q$Where a new reciter should begin, and what can wait until later.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Tajweed$q$, $q$2026-08-18T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sister-amina-hassan$q$ and t.slug = $q$tajweed$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$How a Ruling is Built$q$, $q$how-a-ruling-is-built$q$, $q$A plain account of why scholars ask for the full question before they answer.$q$, $q$A plain account of why scholars ask for the full question before they answer.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Fiqh$q$, $q$2026-09-20T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sheikh-omar-farooq$q$ and t.slug = $q$fiqh$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Reading a Hadith with Care$q$, $q$reading-a-hadith-with-care$q$, $q$Context, wording, and the danger of a report pulled out of a thread.$q$, $q$Context, wording, and the danger of a report pulled out of a thread.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Hadith$q$, $q$2026-09-10T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sheikh-omar-farooq$q$ and t.slug = $q$hadith$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$The First Masjid$q$, $q$the-first-masjid$q$, $q$What the earliest prayer halls were for, besides the prayer itself.$q$, $q$What the earliest prayer halls were for, besides the prayer itself.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$History$q$, $q$2026-08-22T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sheikh-omar-farooq$q$ and t.slug = $q$history$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Rights of the Neighbour$q$, $q$rights-of-the-neighbour$q$, $q$A reminder that the person next door is part of our religious duty.$q$, $q$A reminder that the person next door is part of our religious duty.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Ethics$q$, $q$2026-08-12T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sheikh-omar-farooq$q$ and t.slug = $q$ethics$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Speaking about Others with Respect$q$, $q$speaking-about-others-with-respect$q$, $q$How to describe a difference of belief without contempt.$q$, $q$How to describe a difference of belief without contempt.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Comparative religion$q$, $q$2026-08-02T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$sheikh-omar-farooq$q$ and t.slug = $q$comparative-religion$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Peace at the Dinner Table$q$, $q$peace-at-the-dinner-table$q$, $q$A family counsellor's notes on meals, phones, and unhurried talk.$q$, $q$A family counsellor's notes on meals, phones, and unhurried talk.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Family$q$, $q$2026-09-06T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$ustadhah-maryam-noor$q$ and t.slug = $q$family$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Mercy between Spouses$q$, $q$mercy-between-spouses$q$, $q$Repair begins with a softer tone, long before it needs a perfect speech.$q$, $q$Repair begins with a softer tone, long before it needs a perfect speech.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Marriage$q$, $q$2026-08-16T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$ustadhah-maryam-noor$q$ and t.slug = $q$marriage$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$A Good Friend$q$, $q$a-good-friend$q$, $q$Choosing company that makes the next good deed easier.$q$, $q$Choosing company that makes the next good deed easier.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Youth$q$, $q$2026-09-09T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$brother-khalid-saeed$q$ and t.slug = $q$youth$q$;
insert into public.blogs (topic_id, title, slug, excerpt, content, category_label, published_at)
select t.id, $q$Keeping a Promise$q$, $q$keeping-a-promise$q$, $q$Why a small promise kept is a large part of a young person's honour.$q$, $q$Why a small promise kept is a large part of a young person's honour.

This reading is part of the masjid library. It offers one clear reminder and one practice a household can try before the next prayer. Read it slowly, then speak about it with someone you trust.$q$, $q$Character$q$, $q$2026-08-19T08:00:00.000Z$q$::timestamptz
from public.topics t
join public.authors a on a.id = t.author_id
where a.slug = $q$brother-khalid-saeed$q$ and t.slug = $q$character$q$;
