/**
 * =========================================================================
 *  A LITTLE UNIVERSE FOR MEGHALI — EDITABLE CARD CONTENT
 * =========================================================================
 *  Personalise every greeting, note, wish, promise, photo, and letter line
 *  right here.
 *
 *  To swap in your own photographs:
 *  1. Add your image files inside `/public/photos/` (e.g. `meghali-1.jpg`).
 *  2. Replace the `image` path below with `"/photos/meghali-1.jpg"`.
 *  3. Set `imageScale: 1` if your photo has no border.
 */

export interface PolaroidMemory {
  id: string;
  image: string;
  imageScale?: number;
  objectPosition?: string;
  title: string;
  caption: string;
  quote: string;
  rotation: number;
}

export interface RocketWish {
  id: string;
  label: string;
  subtext: string;
  variant: 'crimson' | 'indigo' | 'coral';
  tilt: number;
}

export const CARD_META = {
  fromLabel: 'FROM YOUR DHUNU',
  herName: 'Baby',
  herNickname: 'Shona',
  myName: 'Dhunu',
  year: '2027',
};

export const INTRO_SCENE_CONTENT = {
  kicker: 'FROM YOUR DHUNU',
  heading: 'Happy New Year,',
  nameScript: 'Baby',
  subtitle: 'I wanted to be the first to wish you this year, because my 2027 starts with you.',
  buttonLabel: 'Open your card',
};

export const LANTERN_SCENE_CONTENT = {
  heading: 'I wrote you something',
  hint: 'Tap the lantern to release it',
};

export const NOTE_SCENE_CONTENT = {
  heading: 'A note for you',
  paragraphs: [
    'Kolijaaa, thank you for making 2026 so happy. Loving you is my favourite thing in the world.',
    'In 2027, I just want more of us: same love, more laughter, and me right next to you.',
  ],
  signature: '– Your Dhunu',
  psLine: 'P.S. I sent these more wishes up with it, just for you.',
  buttonLabel: 'Read my wishes',
  fullLetterLink: 'Read my full letter',
};

export const ROCKETS_CONTENT = {
  heading: 'Tap each rocket for a 2027 wish',
  allLaunchedHeading: 'Every wish is now in the sky for you',
  nextButtonLabel: 'My promises for 2027',
  rockets: [
    {
      id: 'wish-1',
      label: 'beautiful beginnings',
      subtext: 'More happiness & peaceful mornings',
      variant: 'crimson',
      tilt: -28,
    },
    {
      id: 'wish-2',
      label: 'keep shining',
      subtext: 'More reasons to smile every single day',
      variant: 'indigo',
      tilt: 0,
    },
    {
      id: 'wish-3',
      label: 'dreamy days ahead',
      subtext: 'More adventures, love & moments with you',
      variant: 'coral',
      tilt: 28,
    },
  ] as RocketWish[],
};

export const PROMISES_CONTENT = {
  heading: 'What I promise you\nin 2027',
  hint: 'Tap the card or rocket to reveal each promise',
  promises: [
    'Always my first person',
    'Always choosing each other',
    'More random midnight talks',
    'My favourite smile',
    'Always my home',
    'Love you more',
  ],
  nextButtonLabel: 'Raise a toast',
};

export const TOAST_CONTENT = {
  heading: 'My first toast of 2027\nis to you, Dhunu Maaaa.',
  subtitle: 'And to every dream I have for us in 2027.',
  clinkHint: 'Tap the glasses to clink',
  clinkedLine: 'Cheers to another year of us ❤️',
  nextButtonLabel: "What I'm manifesting",
};

export const MANIFESTING_CONTENT = {
  kicker: "WHAT I'M MANIFESTING",
  heading: 'More of these, in 2027',
  hint: 'Tap the lantern to reveal the next memory',
  nextButtonLabel: 'One last thing',
};

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'mem-1',
    image: '/assets/aistudio/image_a3900fb5.png',
    imageScale: 1,
    objectPosition: '50% 44%',
    title: 'Pretty little view',
    caption: 'How do you outshine the whole river?',
    quote: '“Even a giant red flag couldn’t stop me from falling for you.”',
    rotation: -5,
  },
  {
    id: 'mem-2',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_13.19.00_47ff0c5f.jpeg',
    imageScale: 1,
    objectPosition: '50% 38%',
    title: 'Stole my heart again',
    caption: 'Stop smiling like that, I’m weak',
    quote: '“Proof that my favourite road trip destination is just you.”',
    rotation: 4,
  },
  {
    id: 'mem-3',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_13.20.44_71f74889.jpeg',
    imageScale: 1,
    objectPosition: '50% 36%',
    title: 'That killer smile',
    caption: 'Pretty eyes, dangerous smile',
    quote: '“Careful, Kolijaaa — looking this cute should be illegal.”',
    rotation: -4,
  },
  {
    id: 'mem-4',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_13.21.27_22d351fd.jpeg',
    imageScale: 1,
    objectPosition: '50% 32%',
    title: 'Seat next to you',
    caption: 'Best seat in the whole world',
    quote: '“No matter how bumpy the ride, I’m only looking at you.”',
    rotation: 5,
  },
  {
    id: 'mem-5',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_13.21.47_402c9a87.jpeg',
    imageScale: 1,
    objectPosition: '68% 42%',
    title: 'My answered prayer',
    caption: 'Came to pray, found my blessing',
    quote: '“I stopped asking for wishes the day I got you, Baby.”',
    rotation: -4,
  },
  {
    id: 'mem-6',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-31_at_13.22.12_863c065e.jpeg',
    imageScale: 1,
    objectPosition: '50% 46%',
    title: 'Right where I belong',
    caption: 'My favourite place to stay close',
    quote: '“My heart’s safest habit is falling for you every day.”',
    rotation: 3,
  },
];

export const FINALE_SCENE_CONTENT = {
  leadLines: ['Every wish,', 'every promise,', 'every dream,', 'every moment...'],
  bridgeLine: '...and they all lead back to you.',
  mainLine1: 'You are my 2027.',
  mainLine2: 'You are my love.',
  subLine: 'Walking into 2027 by your side is the best thing of my life.',
  greeting: 'Happy New Year, my Shona ❤️',
  signature: '– Your Dhunu',
  replayLabel: 'Play again',
  letterLabel: 'Read my full letter',
  tapHint: 'Tap anywhere in the sky for fireworks',
};

export const FULL_LETTER_CONTENT = {
  salutation: 'Dear Kolijaaa,',
  paragraphs: [
    'Another year has passed, and somehow you still manage to make ordinary moments feel special.',
    'Thank you for being part of my life, for your smiles, your little tantrums, your love and even those silly arguments.',
    "I know I'm not always perfect. Sometimes I make mistakes, sometimes I fail to understand what you need, but one thing I never want you to doubt is how much you mean to me.",
    "I don't know what every day of 2027 will bring, but I hope we get to experience it together.",
    'I want more random conversations, more laughter, more memories, more photographs and more beautiful moments with you.',
    'No matter how many years pass, I hope we never stop choosing each other.',
    'Happy New Year, my Shona.',
  ],
  closing: 'With all my love,',
  signature: 'Your Dhunu ❤️',
};
