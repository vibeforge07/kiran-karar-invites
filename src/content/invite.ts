export interface FamilyRow {
  label: string;
  honor?: string;
  value: string;
  nick?: string;
}

export interface LocalizedInvite {
  couple: {
    groom: string;
    groomShort: string;
    bride: string;
    brideShort: string;
  };
  opening: {
    deityBlessing: string;
    deityAlt: string;
    blessing: string;
    titleTop: string;
    titleBottom: string;
    names: string;
    date: string;
    hint: string;
    tapHint: string;
    guestLine: string;
  };
  groom: {
    kicker: string;
    title: string;
    nick: string;
    line: string;
    cue: string;
    hatLabel: string;
  };
  bride: {
    kicker: string;
    title: string;
    nick: string;
    line: string;
    lineDoor: string;
    knockPrompt: string;
    knockerLabel: string;
    mukutLabel: string;
  };
  story: {
    title: string;
    line: string;
    beats: {
      label: string;
      text: string;
    }[];
  };
  families: {
    title: string;
    line: string;
    captions: {
      groom: string;
      bride: string;
    };
    ghatLabel: string;
    groom: FamilyRow[];
    bride: FamilyRow[];
  };
  events: {
    title: string;
    hint: string;
    items: {
      id: string;
      image: string;
      name: string;
      day: string;
      time: string;
    }[];
  };
  letter: {
    blessing: string;
    heading: string;
    salutation: string;
    guestSalutation: string;
    paragraphs: string[];
    closing: string;
    signers: string[];
    requestLabel: string;
    requestFrom: string;
  };
  schedule: {
    title: string;
    events: {
      title: string;
      date: string;
      time: string;
      venueLabel: string;
      venue: string;
    }[];
    mapButton: string;
    countdownLabels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    countdownToday: string;
    countdownDone: string;
    calendarButton: string;
  };
  footer: {
    line: string;
    names: string;
  };
  /** What each tap does, shown at the bottom of the screen. One line per step; the last step says `next`. */
  taps: {
    next: string;
    top: string[];
    groom: string[];
    bride: string[];
    story: string[];
    families: string[];
    eventsOpen: string;
    eventsNext: string;
    letter: string[];
    prevEvent: string;
    nextEvent: string;
    readMore: string;
  };
  music: {
    play: string;
    pause: string;
  };
}

export const invite = {
  receptionMapUrl: 'https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
  countdownTarget: '2027-01-28T19:00:00+05:30',
  meta: {
    bn: {
      title: 'শুভ বউভাত | কিরন ও সংকলিতা',
      description: 'শুভ বউভাত ও প্রীতিভোজ — কিরন কারার ও সংকলিতা চক্রবর্তী। বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩ (২৮শে জানুয়ারি ২০২৭)।',
    },
    en: {
      title: 'Wedding Reception | Kiran & Sankalita',
      description: 'Wedding Reception of Kiran Karar & Sankalita Chakraborty — Thursday, 28 January 2027 at Alo Tourism, KMDA Park, Chandannagar.',
    },
  },
  ics: [
    {
      uid: 'reception-20270128-kiran-sankalita@gaatchhora',
      summary: 'Wedding Reception — Kiran & Sankalita (কিরন ও সংকলিতার বউভাত)',
      description:
        'Wedding Reception of Kiran Karar & Sankalita Chakraborty. Directions: https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
      location: 'Alo Tourism - KMDA Park, Chandannagar',
      url: 'https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
      start: '2027-01-28T13:30:00Z',
      end: '2027-01-28T17:30:00Z',
    },
  ],
  bn: {
    couple: {
      groom: 'কিরন কারার',
      groomShort: 'কিরন',
      bride: 'সংকলিতা চক্রবর্তী',
      brideShort: 'সংকলিতা',
    },
    opening: {
      deityBlessing: 'মা শান্তিশ্বরীর আশীর্বাদে',
      deityAlt: 'মা শান্তিশ্বরী',
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      titleTop: 'শুভ',
      titleBottom: 'বউভাত',
      names: 'কিরন ও সংকলিতা',
      date: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩',
      hint: 'নিচে নামুন',
      tapHint: 'ছুঁয়ে দেখুন',
      guestLine: '{name}, আপনার সাদর নিমন্ত্রণ রইল',
    },
    groom: {
      kicker: 'বর',
      title: 'আমাদের কিরন',
      nick: '',
      line: 'টোপরটা এখনও সোজা করে পরতে শেখেনি।',
      cue: 'পর্দা সরান',
      hatLabel: 'টোপর সোজা করুন',
    },
    bride: {
      kicker: 'কনে',
      title: 'আমাদের সংকলিতা',
      nick: '(দিয়া)',
      line: 'লজ্জা পাচ্ছে, তাই জানলার আড়ালে।',
      lineDoor: 'লজ্জা পাচ্ছে, তবু হাসিটা লুকোতে পারছে না।',
      knockPrompt: 'কড়া নাড়ুন',
      knockerLabel: 'দরজায় কড়া নাড়ুন',
      mukutLabel: 'মুকুট',
    },
    story: {
      title: 'গাঁটছড়া',
      line: 'দুটি মন, একটি নতুন পথচলা',
      beats: [
        {
          label: 'প্রথম আলাপ',
          text: 'প্লেসমেন্ট ইন্টারভিউ, এক গ্লাস লেবুর শরবত, আর এক সুন্দর বন্ধুত্বের সূত্রপাত।',
        },
        {
          label: 'এতদিনের পথচলা',
          text: 'বন্ধুত্ব থেকে ভালোবাসা—অগুনতি কাপ চা, বোর্ড গেম, একসঙ্গে ঘোরা, আর মিষ্টি খুনসুটির মাঝে।',
        },
        {
          label: 'আগামীর অঙ্গীকার',
          text: 'সাত পাক, এক সুন্দর পথচলা, আর সারাজীবন একসঙ্গে।',
        },
      ],
    },
    families: {
      title: 'দুই বাড়ি',
      line: 'যাঁদের আশীর্বাদে এই আনন্দ-সন্ধ্যা',
      captions: {
        groom: 'বরপক্ষ',
        bride: 'কনেপক্ষ',
      },
      ghatLabel: 'মঙ্গলঘট',
      groom: [
        { label: 'পাত্র', honor: 'কল্যাণীয়', value: 'কিরন কারার' },
        { label: 'পিতা', value: '৺গৌতম কারার' },
        { label: 'মাতা', value: 'শ্রীমতী মনোতৃষা কারার' },
        { label: 'নিবাস', value: 'দাশনগর, হাওড়া - ৫' },
      ],
      bride: [
        { label: 'পাত্রী', honor: 'কল্যাণীয়া', value: 'সংকলিতা চক্রবর্তী', nick: 'দিয়া' },
        { label: 'পিতা', value: 'শ্রী দীপঙ্কর চক্রবর্তী' },
        { label: 'মাতা', value: 'শ্রীমতী জয়ন্তী চক্রবর্তী' },
        { label: 'ভাই', value: 'শঙ্খণীল চক্রবর্তী' },
        { label: 'নিবাস', value: 'গড়িয়া, কোলকাতা - ৮৪' },
      ],
    },
    events: {
      title: 'অনুষ্ঠান',
      hint: 'পট খুলছে, নিচে নামুন',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'আইবুড়ো ভাত',
          day: 'সোমবার, ১০ই মাঘ ১৪৩৩',
          time: 'দুপুর ১টা',
        },
        {
          id: 'mehendi',
          image: 'event-mehendi',
          name: 'মেহেন্দি',
          day: 'সোমবার, ১০ই মাঘ ১৪৩৩',
          time: 'সন্ধে ৬টা',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'গায়ে হলুদ',
          day: 'মঙ্গলবার, ১১ই মাঘ ১৪৩৩',
          time: 'সকাল ৯টা',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'বিয়ে',
          day: 'মঙ্গলবার, ১১ই মাঘ ১৪৩৩',
          time: 'রাত ৮টা',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'বউভাত',
          day: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩',
          time: 'সন্ধে ৭টা থেকে',
        },
      ],
    },
    letter: {
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      heading: 'সবিনয় নিবেদন',
      salutation: 'মহাশয় / মহাশয়া,',
      guestSalutation: 'প্রিয় {name},',
      paragraphs: [
        'প্রজাপতির আশীর্বাদে আমাদের পুত্র কল্যাণীয় কিরন কারার-এর শুভ পরিণয় সম্পন্ন হতে চলেছে গড়িয়া, কোলকাতা - ৮৪ নিবাসী শ্রী দীপঙ্কর চক্রবর্তী ও শ্রীমতী জয়ন্তী চক্রবর্তীর কন্যা কল্যাণীয়া সংকলিতা চক্রবর্তী (দিয়া)-র সঙ্গে।',
        'এই শুভ লগ্নে আগামী ১৩ই মাঘ ১৪৩৩, বৃহস্পতিবার (ইং ২৮শে জানুয়ারি ২০২৭), সন্ধে ৭টা থেকে “আলো ট্যুরিজম” — কে.এম.ডি.এ. পার্ক, চন্দননগর প্রাঙ্গণে নবদম্পতির শুভ বউভাত ও প্রীতিভোজের আয়োজন করা হয়েছে।',
        'উক্ত প্রীতিভোজে আপনি সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করলে আমরা বিশেষভাবে আনন্দিত ও বাধিত হব।',
        'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
      ],
      closing: 'বিনীত',
      signers: ['শ্রীমতী মনোতৃষা কারার ও কারার পরিবার'],
      requestLabel: '',
      requestFrom: '',
    },
    schedule: {
      title: 'দিনক্ষণ',
      events: [
        {
          title: 'প্রীতিভোজ (বউভাত)',
          date: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩ (২৮শে জানুয়ারি ২০২৭)',
          time: 'সন্ধে ৭টা থেকে',
          venueLabel: 'স্থান',
          venue: '“আলো ট্যুরিজম” — কে.এম.ডি.এ. পার্ক, চন্দননগর',
        },
      ],
      mapButton: 'ম্যাপে অবস্থান দেখুন',
      countdownLabels: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
      countdownToday: 'আজ শুভ বউভাত!',
      countdownDone: 'শুভ বউভাত সম্পন্ন',
      calendarButton: 'ক্যালেন্ডারে রাখুন',
    },
    footer: {
      line: 'আসবেন কিন্তু।',
      names: 'কিরন ও সংকলিতা',
    },
    taps: {
      next: 'এগিয়ে যেতে ট্যাপ করুন',
      top: ['ট্যাপ করে নিমন্ত্রণ খুলুন'],
      groom: ['ট্যাপ করে মালা সরান'],
      bride: ['ট্যাপ করে দরজা খুলুন'],
      story: ['ট্যাপ করে পর্দা সরান', 'ট্যাপ করুন, গল্প এগোবে', 'ট্যাপ করুন, গল্প এগোবে'],
      families: ['ট্যাপ করুন, দুই বাড়ির সবাই আসবেন', 'ট্যাপ করে পাত্রের পরিচয় দেখুন', 'ট্যাপ করে পাত্রীর পরিচয় দেখুন'],
      eventsOpen: 'ট্যাপ করে পট খুলুন',
      eventsNext: 'ট্যাপ করুন, পরের অনুষ্ঠান',
      letter: ['ট্যাপ করে চিঠি খুলুন'],
      prevEvent: 'আগের অনুষ্ঠান',
      nextEvent: 'পরের অনুষ্ঠান',
      readMore: 'ট্যাপ করুন, বাকিটা দেখুন',
    },
    music: {
      play: 'সঙ্গীত বাজান',
      pause: 'সঙ্গীত থামান',
    },
  } satisfies LocalizedInvite,
  en: {
    couple: {
      groom: 'Kiran Karar',
      groomShort: 'Kiran',
      bride: 'Sankalita Chakraborty',
      brideShort: 'Sankalita',
    },
    opening: {
      deityBlessing: 'With the Blessings of Maa Shantiswari',
      deityAlt: 'Maa Shantiswari',
      blessing: '|| Sri Sri Prajapataye Namah ||',
      titleTop: 'Wedding',
      titleBottom: 'Reception',
      names: 'Kiran & Sankalita',
      date: 'Thursday, 28 January 2027',
      hint: 'Scroll down',
      tapHint: 'Tap to open',
      guestLine: 'Dear {name}, you are warmly invited',
    },
    groom: {
      kicker: 'Groom',
      title: 'Our Groom Kiran',
      nick: '',
      line: "Still hasn't quite mastered wearing the topor straight.",
      cue: 'Part the curtain',
      hatLabel: 'Straighten the topor',
    },
    bride: {
      kicker: 'Bride',
      title: 'Our Bride Sankalita',
      nick: '(Diya)',
      line: 'Shy behind the window, glowing with grace.',
      lineDoor: 'Shy behind the door, yet unable to hide her smile.',
      knockPrompt: 'Knock on the door',
      knockerLabel: 'Knock on the door',
      mukutLabel: 'Mukut',
    },
    story: {
      title: 'Gaatchhora',
      line: 'Two hearts, one timeless journey',
      beats: [
        {
          label: 'The First Hello',
          text: 'A placement interview, a glass of lime soda, and the beginning of a beautiful friendship.',
        },
        {
          label: 'The Journey So Far',
          text: 'From friends to lovers, through countless cups of tea, board games, little adventures, and the sweetest of squabbles.',
        },
        {
          label: 'The Promise Ahead',
          text: 'Seven sacred steps, one beautiful journey, and a lifetime of togetherness.',
        },
      ],
    },
    families: {
      title: 'Two Families',
      line: 'With whose blessings this celebration shines',
      captions: {
        groom: "Groom's Family",
        bride: "Bride's Family",
      },
      ghatLabel: 'Mangal Ghat',
      groom: [
        { label: 'Groom', value: 'Kiran Karar' },
        { label: 'Father', value: 'Late Gautam Karar' },
        { label: 'Mother', value: 'Mrs. Manotrisha Karar' },
        { label: 'Residence', value: 'Dasnagar, Howrah - 5' },
      ],
      bride: [
        { label: 'Bride', value: 'Sankalita Chakraborty', nick: 'Diya' },
        { label: 'Father', value: 'Mr. Dipankar Chakraborty' },
        { label: 'Mother', value: 'Mrs. Jayanti Chakraborty' },
        { label: 'Brother', value: 'Sankhanil Chakraborty' },
        { label: 'Residence', value: 'Garia, Kolkata - 84' },
      ],
    },
    events: {
      title: 'Celebration',
      hint: 'Scroll down as the scroll opens',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'Aiburobhat',
          day: 'Monday, 25 January 2027',
          time: '1:00 PM',
        },
        {
          id: 'mehendi',
          image: 'event-mehendi',
          name: 'Mehendi',
          day: 'Monday, 25 January 2027',
          time: '6:00 PM',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'Gaye Holud',
          day: 'Tuesday, 26 January 2027',
          time: '9:00 AM',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'Wedding',
          day: 'Tuesday, 26 January 2027',
          time: '8:00 PM',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'Wedding Reception',
          day: 'Thursday, 28 January 2027',
          time: '7:00 PM onwards',
        },
      ],
    },
    letter: {
      blessing: '|| Sri Sri Prajapataye Namah ||',
      heading: 'Cordial Invitation',
      salutation: 'Dear Guest,',
      guestSalutation: 'Dear {name},',
      paragraphs: [
        'With the blessings of the Almighty, we joyfully invite you to celebrate the Wedding Reception of our son Kiran Karar and Sankalita Chakraborty (Diya), daughter of Mr. Dipankar Chakraborty and Mrs. Jayanti Chakraborty of Garia, Kolkata - 84.',
        'Please join us on Thursday, 28th January 2027 (13th Magh 1433), from 7:00 PM onwards at “Alo Tourism” - KMDA Park, Chandannagar, to bless the newlyweds and share an evening of warmth and celebration.',
        'Your gracious presence with family will make this occasion truly memorable for us.',
        'Kindly treat this invitation as our personal call.',
      ],
      closing: 'Warm regards,',
      signers: ['Mrs. Manotrisha Karar & Karar Family'],
      requestLabel: '',
      requestFrom: '',
    },
    schedule: {
      title: 'Programme',
      events: [
        {
          title: 'Wedding Reception',
          date: 'Thursday, 28 January 2027 (13th Magh 1433)',
          time: '7:00 PM onwards',
          venueLabel: 'Venue',
          venue: '“Alo Tourism” - KMDA Park, Chandannagar',
        },
      ],
      mapButton: 'Open in Google Maps',
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      countdownToday: 'Today is the Reception!',
      countdownDone: 'Reception celebrations completed',
      calendarButton: 'Add to calendar',
    },
    footer: {
      line: 'See You There',
      names: 'Kiran & Sankalita',
    },
    taps: {
      next: 'Tap to continue',
      top: ['Tap to open the invitation'],
      groom: ['Tap to part the flowers'],
      bride: ['Tap to open the doors'],
      story: ['Tap to open the curtain', 'Tap for the next part', 'Tap for the next part'],
      families: ['Tap to bring in both families', "Tap to meet the groom's family", "Tap to meet the bride's family"],
      eventsOpen: 'Tap to unroll the scroll',
      eventsNext: 'Tap for the next ceremony',
      letter: ['Tap to open the letter'],
      prevEvent: 'Previous ceremony',
      nextEvent: 'Next ceremony',
      readMore: 'Tap to read on',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
    },
  } satisfies LocalizedInvite,
} as const;
