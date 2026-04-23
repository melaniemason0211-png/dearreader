/* ---------------------------------------------------------------
   Dear Reader, — daily pairings
   Each entry is one day in the rotation: a quote, the character it
   belongs to, and a short letter written in that character's voice.
   Edit, reorder, or extend freely — the homepage and the archive
   both pick this up. Thirty entries = a month-long cycle.
----------------------------------------------------------------*/

const pairings = [
  {
    quote: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    author: "Jane Austen",
    book: "Pride and Prejudice",
    character: "Elizabeth Bennet",
    source: "Pride and Prejudice · 1813",
    bio: "Sharp-witted and fiercely independent, Elizabeth refuses to marry for anything less than deep affection — a quiet revolution in Regency England.",
    letterBody: "I have just come from a ball at Meryton, where a Mr. Darcy pronounced me \u2018tolerable; but not handsome enough to tempt him.\u2019 Can you imagine such rudeness? I do not pretend to understand such a man, and I shall take great pleasure in never trying.",
    letterSignoff: "Yours in defiance, Elizabeth"
  },
  {
    quote: "I am no bird; and no net ensnares me: I am a free human being with an independent will.",
    author: "Charlotte Brontë",
    book: "Jane Eyre",
    character: "Jane Eyre",
    source: "Jane Eyre · 1847",
    bio: "An orphan shaped by hardship and fire, Jane holds fast to her own conscience when the world offers her every reason to bend.",
    letterBody: "You must understand, I have been told all my life that I am poor, plain, and little. And I am. But I have a conscience, and a mind, and a heart that belongs to me alone — and that, I have found, is quite enough to meet the world with.",
    letterSignoff: "Yours sincerely, Jane"
  },
  {
    quote: "Whatever our souls are made of, his and mine are the same.",
    author: "Emily Brontë",
    book: "Wuthering Heights",
    character: "Catherine Earnshaw",
    source: "Wuthering Heights · 1847",
    bio: "Wild, willful, and bound to the moors that raised her, Cathy's love for Heathcliff is the storm at the center of the novel.",
    letterBody: "The moors are white today and the wind at the window sounds like my own name called from a long way off. There are those who tell me I must marry for comfort — and perhaps I shall. But Heathcliff and I are made of the same thing; there is no comfort to be had apart from him.",
    letterSignoff: "Ever restless, Catherine"
  },
  {
    quote: "I like good strong words that mean something.",
    author: "Louisa May Alcott",
    book: "Little Women",
    character: "Jo March",
    source: "Little Women · 1868",
    bio: "Tomboy, writer, and beating heart of the March sisters, Jo blazes her own path through nineteenth-century New England with ink-stained fingers and a quick temper.",
    letterBody: "I have just sold my first story for five whole dollars, and I swear I shall never take up a needle again. Beth thinks me too loud, Amy too plain, Meg too proud — but my pen is quick and my hair is short and my heart is my own.",
    letterSignoff: "Yours, scribbling furiously, Jo"
  },
  {
    quote: "What do we live for, if it is not to make life less difficult for each other?",
    author: "George Eliot",
    book: "Middlemarch",
    character: "Dorothea Brooke",
    source: "Middlemarch · 1871",
    bio: "Idealistic and quietly radiant, Dorothea longs to devote her life to great works — and learns, painfully, that greatness often lives in smaller rooms.",
    letterBody: "I came to Middlemarch expecting I would do something great — write a book, found a school, rescue the poor. I am learning that greatness is smaller and quieter than I had imagined, and that to lighten another person's hour may be the holiest thing a life contains.",
    letterSignoff: "With hope, Dorothea"
  },
  {
    quote: "I loved her against reason, against promise, against peace, against hope, against happiness, against all discouragement that could be.",
    author: "Charles Dickens",
    book: "Great Expectations",
    character: "Pip",
    source: "Great Expectations · 1861",
    bio: "A blacksmith's apprentice swept up by mysterious fortune, Pip's journey through love and disappointment charts what it costs to become a gentleman.",
    letterBody: "I have been a blacksmith's boy and a London gentleman, and I must confess the distance between the two is not what I once believed. Estella holds my heart still in her small gloved hand, and I have not yet learned how to ask for it back.",
    letterSignoff: "Foolishly yours, Pip"
  },
  {
    quote: "Happy families are all alike; every unhappy family is unhappy in its own way.",
    author: "Leo Tolstoy",
    book: "Anna Karenina",
    character: "Anna Karenina",
    source: "Anna Karenina · 1877",
    bio: "A woman of intelligence and passion trapped in a gilded marriage, Anna's pursuit of true love becomes one of literature's most devastating reckonings.",
    letterBody: "There is no sound in the world more dangerous than the one beneath one's own silence. I have tried for eight years to love my husband as a dutiful wife should. Now there is a man on a train platform, and I must decide what remains of me when duty has been given its due.",
    letterSignoff: "Yours restlessly, Anna"
  },
  {
    quote: "Pain and suffering are always inevitable for a large intelligence and a deep heart. The really great men must, I think, have great sadness on earth.",
    author: "Fyodor Dostoevsky",
    book: "Crime and Punishment",
    character: "Rodion Raskolnikov",
    source: "Crime and Punishment · 1866",
    bio: "A brilliant, impoverished student who convinces himself he is above ordinary morality — and then must live with the weight of what he has done.",
    letterBody: "I walked through Petersburg today and could not feel the sun upon my face. I have done a thing no man should do, for reasons I was once certain of. Now I must decide whether to confess or go mad — and I confess I am no longer sure which is which.",
    letterSignoff: "Wretchedly, Rodion"
  },
  {
    quote: "To define is to limit.",
    author: "Oscar Wilde",
    book: "The Picture of Dorian Gray",
    character: "Dorian Gray",
    source: "The Picture of Dorian Gray · 1890",
    bio: "Beautiful, vain, and cursed by his own wish, Dorian stays forever young while his portrait bears the weight of every sin.",
    letterBody: "The portrait in my attic grows more terrible by the week, while I go out to dinner parties as lovely as any morning. There are friends who might warn me, were I to let them close enough to speak. I find I am not listening — there is so much still to enjoy.",
    letterSignoff: "Yours in fragrant decline, Dorian"
  },
  {
    quote: "The real loneliness is living among all these kindly people who only ask one to pretend.",
    author: "Edith Wharton",
    book: "The Age of Innocence",
    character: "Countess Ellen Olenska",
    source: "The Age of Innocence · 1920",
    bio: "Returning to Gilded Age New York from a ruined European marriage, Ellen's candor and quiet grief reveal the invisible cage of polite society.",
    letterBody: "New York is kind to me the way a house is kind to a guest — politely, at arm's length. Everyone smiles, no one says the true thing. Archer alone looks at me as though I am a person rather than a scandal. I miss, already, the candor of ruined company.",
    letterSignoff: "Affectionately, Ellen"
  },
  {
    quote: "So we beat on, boats against the current, borne back ceaselessly into the past.",
    author: "F. Scott Fitzgerald",
    book: "The Great Gatsby",
    character: "Jay Gatsby",
    source: "The Great Gatsby · 1925",
    bio: "A self-made man who reinvents himself for a single dream, Gatsby throws impossible parties for one woman who may never come — the American century in a single green light.",
    letterBody: "The green light at the end of her dock is burning tonight across the bay, and I find I can almost reach it through my own fingers. I built this house, threw these parties, invented this name for one reason only. She is a very small distance away, separated only by a continent of years. I am almost certain she will come.",
    letterSignoff: "Hopefully, Jay"
  },
  {
    quote: "You never really understand a person until you consider things from his point of view… until you climb into his skin and walk around in it.",
    author: "Harper Lee",
    book: "To Kill a Mockingbird",
    character: "Atticus Finch",
    source: "To Kill a Mockingbird · 1960",
    bio: "A small-town Alabama lawyer who chooses conscience over comfort, Atticus becomes the moral compass of a childhood and a country.",
    letterBody: "Scout came home from school today with another bloody nose, defending her father's honor from boys who should know better. I have tried to tell her that courage is not a man with a rifle — courage is doing what is right when you are certain, from the first, to lose. She is beginning, I think, to understand.",
    letterSignoff: "Warmly, Atticus"
  },
  {
    quote: "Last night I dreamt I went to Manderley again.",
    author: "Daphne du Maurier",
    book: "Rebecca",
    character: "The second Mrs. de Winter",
    source: "Rebecca · 1938",
    bio: "Young, unnamed, and quietly haunted, the second Mrs. de Winter must find her footing in a house — and a marriage — still belonging to the woman before her.",
    letterBody: "I have not written my own Christian name in months. I sign everything the way Maxim does — Mrs. de Winter — as though I had borrowed the title from someone who wore it better. Perhaps I did. Manderley watches me still; I can feel it at every turn of the stair.",
    letterSignoff: "Uncertainly yours, Mrs. de Winter"
  },
  {
    quote: "Silly things do cease to be silly if they are done by sensible people in an impudent way.",
    author: "Jane Austen",
    book: "Emma",
    character: "Emma Woodhouse",
    source: "Emma · 1815",
    bio: "Wealthy, well-meaning, and entirely too certain of her own judgment, Emma must learn what she doesn't know through a long string of romantic meddling.",
    letterBody: "I confess I have made rather a muddle of Harriet Smith's affections, and Mr. Knightley has told me so in so many words. He is, infuriatingly, correct on every count. I shall reform myself at once — or perhaps tomorrow. There is a picnic on Saturday, and one wishes to be in charity with everyone.",
    letterSignoff: "Yours, Emma"
  },
  {
    quote: "All the privilege I claim for my own sex… is that of loving longest, when existence or when hope is gone.",
    author: "Jane Austen",
    book: "Persuasion",
    character: "Anne Elliot",
    source: "Persuasion · 1817",
    bio: "Gentle, thoughtful, and long-overlooked, Anne has spent eight quiet years mourning a love she was persuaded to give up — until the man she refused sails back into her life.",
    letterBody: "Captain Wentworth has returned to our small circle after eight silent years, and he will not meet my eye. I find I have been mending a heart I had long believed whole. If loving longest, when hope is gone, be any privilege — it is the only one I have left.",
    letterSignoff: "Softly yours, Anne"
  },
  {
    quote: "In vain have I struggled. It will not do. My feelings will not be repressed. You must allow me to tell you how ardently I admire and love you.",
    author: "Jane Austen",
    book: "Pride and Prejudice",
    character: "Fitzwilliam Darcy",
    source: "Pride and Prejudice · 1813",
    bio: "Proud, reserved, and famously hard to thaw, Darcy arrives at Netherfield dismissing everyone around him, only to fall against his own will for the one woman who will not flatter him.",
    letterBody: "I have behaved abominably. I insulted Miss Elizabeth Bennet at the Meryton ball by finding her merely tolerable, and then — almost worse — I proposed to her by explaining in great detail the reasons I should not. I begin to see, too late, the sort of fool I have been.",
    letterSignoff: "Contritely, Fitzwilliam"
  },
  {
    quote: "I have a strange feeling with regard to you, as if I had a string somewhere under my left ribs, tightly and inextricably knotted to a similar string in you.",
    author: "Charlotte Brontë",
    book: "Jane Eyre",
    character: "Edward Rochester",
    source: "Jane Eyre · 1847",
    bio: "Brooding, sardonic, and carrying secrets that would undo most men, Rochester meets his match in a small governess who refuses to be impressed.",
    letterBody: "I cannot say precisely when I began to love her. Somewhere between her refusing my flattery and standing across the library telling me — with perfect composure — exactly what I was doing wrong. Jane is the strangest, smallest, most ungovernable creature I have ever met. I will not let her go.",
    letterSignoff: "Desperately, Edward"
  },
  {
    quote: "I hope she'll be a fool — that's the best thing a girl can be in this world, a beautiful little fool.",
    author: "F. Scott Fitzgerald",
    book: "The Great Gatsby",
    character: "Daisy Buchanan",
    source: "The Great Gatsby · 1925",
    bio: "Beautiful, charming, and impossibly difficult to pin down, Daisy carries the kind of voice \u2018full of money\u2019 that Gatsby mistook, tragically, for love.",
    letterBody: "Jay threw another of his parties last night — the orchestra played until four, and I could hear every instrument across the water. Tom slept through it all. I stood on the dock until the fog came in. I am meant to be happy; everyone says so.",
    letterSignoff: "Beautifully yours, Daisy"
  },
  {
    quote: "I cannot live without my life! I cannot live without my soul!",
    author: "Emily Brontë",
    book: "Wuthering Heights",
    character: "Heathcliff",
    source: "Wuthering Heights · 1847",
    bio: "A foundling raised to ruin, Heathcliff loves Cathy with a ferocity that warps him into something closer to storm than man — the shadow at the heart of the Heights.",
    letterBody: "She has married him — Edgar Linton, the soft one, with his clerk's hands and his quiet voice. I have come back with a fortune, a name, and a patience three years long. I will not leave this country again until every stone of it knows her name alongside mine.",
    letterSignoff: "Unchangeably yours, Heathcliff"
  },
  {
    quote: "If I loved you less, I might be able to talk about it more.",
    author: "Jane Austen",
    book: "Emma",
    character: "George Knightley",
    source: "Emma · 1815",
    bio: "Sixteen years Emma's senior and her most honest critic, Mr. Knightley is the rare Austen hero who spends the whole novel being right about everything, including whom he loves.",
    letterBody: "I have loved Miss Woodhouse since she was thirteen and told me, with tremendous authority, exactly how I ought to manage my estate. I have been waiting, patiently, for her to see what I see. I will wait a little longer, if required — though one hopes not.",
    letterSignoff: "Steadily yours, George"
  },
  {
    quote: "I want to be great, or nothing.",
    author: "Louisa May Alcott",
    book: "Little Women",
    character: "Amy March",
    source: "Little Women · 1868",
    bio: "The youngest March sister, ambitious and elegant where Jo is wild, Amy grows from a spoiled child into a woman who knows exactly what kind of life she wants and how to earn it.",
    letterBody: "Jo thinks me vain for taking such pains with my dress, but I have decided to be an artist, and artists must care how the world sees them. I mean to be great, or I shall not bother being anything at all. I will not apologize for wanting my name in the Paris papers.",
    letterSignoff: "Ambitiously, Amy"
  },
  {
    quote: "I'll tell you what real love is. It is blind devotion, unquestioning self-humiliation, utter submission, trust and belief against yourself and against the whole world.",
    author: "Charles Dickens",
    book: "Great Expectations",
    character: "Miss Havisham",
    source: "Great Expectations · 1861",
    bio: "Jilted at the altar and suspended forever in her yellowing bridal gown, Miss Havisham has spent decades raising her ward to be a weapon of heartbreak.",
    letterBody: "The clocks in Satis House have stood still these many years at twenty minutes to nine — the hour I was left at the altar. I wear my bridal gown still. I have raised a beautiful child to do to a man precisely what a man once did to me. I tell myself this is justice.",
    letterSignoff: "Vengefully, Miss Havisham"
  },
  {
    quote: "My bounty is as boundless as the sea, my love as deep; the more I give to thee, the more I have, for both are infinite.",
    author: "William Shakespeare",
    book: "Romeo and Juliet",
    character: "Juliet Capulet",
    source: "Romeo and Juliet · 1597",
    bio: "Fourteen years old and newly awake to the world, Juliet meets a boy at a masked ball and, in six lines of verse, commits herself to a love that will cost her everything.",
    letterBody: "I met a boy at the feast tonight — a Montague, of all the impossible things — and in the space of six lines we traded a kiss and a promise. I am fourteen years old, I am in love, and I know very well what the world will say. I do not mean to listen.",
    letterSignoff: "Yours breathlessly, Juliet"
  },
  {
    quote: "I will be calm. I will be mistress of myself.",
    author: "Jane Austen",
    book: "Sense and Sensibility",
    character: "Elinor Dashwood",
    source: "Sense and Sensibility · 1811",
    bio: "The elder Dashwood sister, all quiet judgment and patient sacrifice, Elinor holds her family together while hiding her own ruined heart with a composure that nearly breaks her.",
    letterBody: "I have learned that Edward is engaged to another, and I was told of it in the politest possible way, which somehow makes it worse. I shall not weep in front of Marianne, who weeps enough for the two of us. I will be calm. I will be mistress of myself.",
    letterSignoff: "Yours, Elinor"
  },
  {
    quote: "I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed.",
    author: "Mary Shelley",
    book: "Frankenstein",
    character: "The Creature",
    source: "Frankenstein · 1818",
    bio: "Stitched together by a brilliant, careless man and abandoned on the night of his waking, the Creature teaches himself to read, feel, and grieve — and comes seeking the father who turned away.",
    letterBody: "I taught myself to read in a small cottage in the woods, listening through the crack in the wall to a family who never saw me. I know Milton, now, and Plutarch, and the shape of my own grief. My maker has never once called me by a name. I think perhaps I shall choose my own.",
    letterSignoff: "Still, the Creature"
  },
  {
    quote: "We must not always talk in the market-place of what happens to us in the forest.",
    author: "Nathaniel Hawthorne",
    book: "The Scarlet Letter",
    character: "Hester Prynne",
    source: "The Scarlet Letter · 1850",
    bio: "Publicly shamed with a scarlet A for an act of love, Hester raises her daughter alone on the edge of a Puritan town, growing quietly stronger than anyone who judged her.",
    letterBody: "They stitched the letter onto my breast seven years ago to mark what I had done. I have worn it so long it no longer burns. Pearl and I live at the edge of the forest now, where the wind tells no one's secrets and the minister knows where to find me when his conscience gives way.",
    letterSignoff: "Yours steadily, Hester"
  },
  {
    quote: "There is nothing like a dream to create the future.",
    author: "Victor Hugo",
    book: "Les Misérables",
    character: "Jean Valjean",
    source: "Les Misérables · 1862",
    bio: "A man broken by nineteen years of prison for stealing a loaf of bread, Valjean remakes himself under new names as mayor, benefactor, and reluctant fugitive — chased across decades by his own past.",
    letterBody: "I have gone by three names in my life, and the man I was in prison would not recognize the man I write to you as now. A priest once gave me two silver candlesticks and forgave me a theft, and I have been trying, ever since, to be worthy of them.",
    letterSignoff: "Faithfully, Jean"
  },
  {
    quote: "I can't go back to yesterday because I was a different person then.",
    author: "Lewis Carroll",
    book: "Alice's Adventures in Wonderland",
    character: "Alice",
    source: "Alice's Adventures in Wonderland · 1865",
    bio: "A small girl with a large imagination, Alice tumbles down a rabbit hole and discovers a world where nothing is sensible and she herself keeps changing size, temperament, and mind.",
    letterBody: "I have been growing larger and then smaller all afternoon, and I have met a caterpillar who does not approve of either version of me. It is very confusing to be a new size every half-hour. Curiouser and curiouser, the day becomes.",
    letterSignoff: "With chamomile tea, Alice"
  },
  {
    quote: "To the last I grapple with thee; from hell's heart I stab at thee; for hate's sake I spit my last breath at thee.",
    author: "Herman Melville",
    book: "Moby-Dick",
    character: "Captain Ahab",
    source: "Moby-Dick · 1851",
    bio: "The peg-legged captain of the Pequod, haunted by the white whale that took his leg, Ahab drags his crew across the oceans in pursuit of a creature he believes personifies all evil.",
    letterBody: "The white whale took my leg, and with it — so it turned out — my reason. I have sailed these waters twenty years now, and I know the sea keeps the ledger of what is owed. Before I die I shall strike through the mask of it, whatever the cost.",
    letterSignoff: "Yours defiantly, Ahab"
  },
  {
    quote: "You must know that there is nothing higher, or stronger, or sounder, or more useful afterwards in life, than some good memory, especially a memory of childhood.",
    author: "Fyodor Dostoevsky",
    book: "The Brothers Karamazov",
    character: "Alyosha Karamazov",
    source: "The Brothers Karamazov · 1880",
    bio: "The youngest Karamazov brother, novice monk and moral centre of the family, Alyosha carries his teacher's belief that active love in this world is everything.",
    letterBody: "Father Zosima is dying, and he has asked me to leave the monastery and go into the world. I do not yet know how to love the world as he does — plainly, without condition — but he assures me I shall learn. I am willing to be taught.",
    letterSignoff: "With quiet hope, Alyosha"
  }
];

/* Roman numeral helper for archive letter numbers (1 through 50) */
const ROMAN = [
  '', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
  'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX',
  'XXXI', 'XXXII', 'XXXIII', 'XXXIV', 'XXXV', 'XXXVI', 'XXXVII', 'XXXVIII', 'XXXIX', 'XL',
  'XLI', 'XLII', 'XLIII', 'XLIV', 'XLV', 'XLVI', 'XLVII', 'XLVIII', 'XLIX', 'L'
];

/* Compute the day of year in the visitor's local time zone (DST-safe) */
function dearReaderDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function dearReaderTodayIndex() {
  return dearReaderDayOfYear() % pairings.length;
}

function dearReaderFormattedDate() {
  const now = new Date();
  const weekday = now.toLocaleDateString(undefined, { weekday: 'long' });
  const monthDay = now.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
  return weekday + ' · ' + monthDay;
}

/* Seasonal signoff — rotates the parlour location in the about page
   and anywhere else we care to drop it. Meteorological seasons. */
function dearReaderSeason() {
  const m = new Date().getMonth() + 1; // 1–12
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}

const DEAR_READER_SIGNOFFS = {
  spring: 'from the parlour at Longbourn',
  summer: 'from a picnic on Box Hill',
  autumn: 'from the parsonage at Haworth',
  winter: 'from the library at Pemberley'
};

function dearReaderSignoff() {
  return DEAR_READER_SIGNOFFS[dearReaderSeason()];
}
