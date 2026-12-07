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
      mapUrl: string;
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
  receptionMapUrl: 'https://www.google.com/maps/search/?api=1&query=Gopinath+Bari+Sobhabazar+Rajbari+Kolkata',
  weddingMapUrl: 'https://www.google.com/maps/search/?api=1&query=Ashirwaad+Banquet+Calcutta+Boating+and+Resorts+Kolkata',
  countdownTarget: '2027-01-31T19:00:00+05:30',
  meta: {
    bn: {
      title: 'শুভ বউভাত | কিরন ও সংকলিতা',
      description: 'শুভ বউভাত ও প্রীতিভোজ — কিরন কারার ও সংকলিতা চক্রবর্তী। রবিবার, ৩১শে জানুয়ারি ২০২৭, গোপীনাথ বাড়ি, শোভাবাজার রাজবাড়ি, কলকাতা।',
    },
    en: {
      title: 'Wedding Reception | Kiran & Sankalita',
      description: 'Wedding Reception of Kiran Karar & Sankalita Chakraborty — Sunday, 31 January 2027 at Gopinath Bari, Sobhabazar Rajbari, Kolkata.',
    },
  },
  ics: [
    {
      uid: 'wedding-20270129-kiran-sankalita@gaatchhora',
      summary: 'Wedding — Kiran & Sankalita (কিরন ও সংকলিতার বিয়ে)',
      description: 'Wedding of Kiran Karar & Sankalita Chakraborty. Directions: https://www.google.com/maps/search/?api=1&query=Ashirwaad+Banquet+Calcutta+Boating+and+Resorts+Kolkata',
      location: 'Ashirwaad Banquet, Calcutta Boating and Resorts, Kolkata',
      url: 'https://www.google.com/maps/search/?api=1&query=Ashirwaad+Banquet+Calcutta+Boating+and+Resorts+Kolkata',
      start: '2027-01-29T14:30:00Z',
      end: '2027-01-29T18:30:00Z',
    },
    {
      uid: 'reception-20270131-kiran-sankalita@gaatchhora',
      summary: 'Wedding Reception — Kiran & Sankalita (কিরন ও সংকলিতার বউভাত)',
      description: 'Wedding Reception of Kiran Karar & Sankalita Chakraborty. Directions: https://www.google.com/maps/search/?api=1&query=Gopinath+Bari+Sobhabazar+Rajbari+Kolkata',
      location: 'Gopinath Bari, Sobhabazar Rajbari, Kolkata',
      url: 'https://www.google.com/maps/search/?api=1&query=Gopinath+Bari+Sobhabazar+Rajbari+Kolkata',
      start: '2027-01-31T13:30:00Z',
      end: '2027-01-31T17:30:00Z',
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
      titleBottom: 'বিবাহ',
      names: 'কিরন ও সংকলিতা',
      date: 'রবিবার, ৩১শে জানুয়ারি ২০২৭',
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
        { label: 'ভাই', value: 'শঙ্খনীল চক্রবর্তী' },
        { label: 'নিবাস', value: 'গড়িয়া, কলকাতা - ৮৪' },
      ],
    },
    events: {
      title: 'অনুষ্ঠান',
      hint: 'পট খুলছে, নিচে নামুন',
      items: [
        {
          id: 'chheler-aiburobhat',
          image: 'event-aiburobor',
          name: 'ছেলের আইবুড়ো ভাত',
          day: 'বৃহস্পতিবার, ২৮শে জানুয়ারি ২০২৭',
          time: 'দুপুর ১২টা',
        },
        {
          id: 'meyer-aiburobhat',
          image: 'event-aiburokone',
          name: 'মেয়ের আইবুড়ো ভাত',
          day: 'বৃহস্পতিবার, ২৮শে জানুয়ারি ২০২৭',
          time: 'সন্ধ্যা ৭টা',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'গায়ে হলুদ',
          day: 'শুক্রবার, ২৯শে জানুয়ারি ২০২৭',
          time: 'সকাল ১০টা',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'বিয়ে',
          day: 'শুক্রবার, ২৯শে জানুয়ারি ২০২৭',
          time: 'রাত ৮টা',
        },
        {
          id: 'bouboron',
          image: 'event-bouboron',
          name: 'বউবরণ',
          day: 'শনিবার, ৩০শে জানুয়ারি ২০২৭',
          time: 'দুপুর ১২টা',
        },
        {
          id: 'jalsa',
          image: 'event-jalsa',
          name: 'জলসা',
          day: 'শনিবার, ৩০শে জানুয়ারি ২০২৭',
          time: 'সন্ধ্যা ৭টা',
        },
        {
          id: 'bhaatkapor',
          image: 'event-bhatkapor',
          name: 'ভাত-কাপড়',
          day: 'রবিবার, ৩১শে জানুয়ারি ২০২৭',
          time: 'দুপুর ১২টা',
        },
        {
          id: 'bouvat',
          image: 'event-boubhat',
          name: 'বউভাত',
          day: 'রবিবার, ৩১শে জানুয়ারি ২০২৭',
          time: 'সন্ধ্যা ৭টা থেকে',
        },
      ],
    },
    letter: {
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      heading: 'সবিনয় নিবেদন',
      salutation: 'মহাশয় / মহাশয়া,',
      guestSalutation: 'প্রিয় {name},',
      paragraphs: [
        'প্রজাপতির আশীর্বাদে আমাদের পুত্র কল্যাণীয় কিরন কারারের শুভ পরিণয় সম্পন্ন হতে চলেছে গড়িয়া, কলকাতা - ৮৪ নিবাসী শ্রী দীপঙ্কর চক্রবর্তী ও শ্রীমতী জয়ন্তী চক্রবর্তীর কন্যা কল্যাণীয়া সংকলিতা চক্রবর্তী (দিয়া)-র সঙ্গে।',
        'আগামী ২৯শে জানুয়ারি ২০২৭, শুক্রবার শুভ বিবাহ সম্পন্ন হবে। সেই উপলক্ষে ৩১শে জানুয়ারি ২০২৭, রবিবার, সন্ধ্যা ৭টা থেকে “গোপীনাথ বাড়ি” — শোভাবাজার রাজবাড়ি, কলকাতা প্রাঙ্গণে নবদম্পতির শুভ বউভাত ও প্রীতিভোজের আয়োজন করা হয়েছে।',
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
          title: 'শুভ বিবাহ',
          date: 'শুক্রবার, ২৯শে জানুয়ারি ২০২৭',
          time: 'রাত ৮টা থেকে',
          venueLabel: 'স্থান',
          venue: '“আশীর্বাদ ব্যাঙ্কোয়েট” — ক্যালকাটা বোটিং অ্যান্ড রিসর্টস, কলকাতা',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ashirwaad+Banquet+Calcutta+Boating+and+Resorts+Kolkata',
        },
        {
          title: 'প্রীতিভোজ (বউভাত)',
          date: 'রবিবার, ৩১শে জানুয়ারি ২০২৭',
          time: 'সন্ধ্যা ৭টা থেকে',
          venueLabel: 'স্থান',
          venue: '“গোপীনাথ বাড়ি” — শোভাবাজার রাজবাড়ি, কলকাতা',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gopinath+Bari+Sobhabazar+Rajbari+Kolkata',
        },
      ],
      mapButton: 'ম্যাপে দেখুন',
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
      bride: ['কড়া নেড়ে দরজা খুলুন'],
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
      play: 'সংগীত বাজান',
      pause: 'সংগীত থামান',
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
      titleBottom: 'Celebration',
      names: 'Kiran & Sankalita',
      date: 'Sunday, 31 January 2027',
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
          id: 'chheler-aiburobhat',
          image: 'event-aiburobor',
          name: 'Chheler Aiburobhat',
          day: 'Thursday, 28 January 2027',
          time: '12:00 PM',
        },
        {
          id: 'meyer-aiburobhat',
          image: 'event-aiburokone',
          name: 'Meyer Aiburobhat',
          day: 'Thursday, 28 January 2027',
          time: '7:00 PM',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'Gaye Holud',
          day: 'Friday, 29 January 2027',
          time: '10:00 AM',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'Biye (Wedding)',
          day: 'Friday, 29 January 2027',
          time: '8:00 PM',
        },
        {
          id: 'bouboron',
          image: 'event-bouboron',
          name: 'Bou Boron',
          day: 'Saturday, 30 January 2027',
          time: '12:00 PM',
        },
        {
          id: 'jalsa',
          image: 'event-jalsa',
          name: 'Jalsa',
          day: 'Saturday, 30 January 2027',
          time: '7:00 PM',
        },
        {
          id: 'bhaatkapor',
          image: 'event-bhatkapor',
          name: 'Bhaat Kapor',
          day: 'Sunday, 31 January 2027',
          time: '12:00 PM',
        },
        {
          id: 'bouvat',
          image: 'event-boubhat',
          name: 'Boubhat (Reception)',
          day: 'Sunday, 31 January 2027',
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
        'The wedding takes place on Friday, 29th January 2027. Please join us on Sunday, 31st January 2027, from 7:00 PM onwards at “Gopinath Bari” - Sobhabazar Rajbari, Kolkata, to bless the newlyweds and share an evening of warmth and celebration.',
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
          title: 'Wedding',
          date: 'Friday, 29 January 2027',
          time: '8:00 PM onwards',
          venueLabel: 'Venue',
          venue: '“Ashirwaad Banquet” - Calcutta Boating and Resorts, Kolkata',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ashirwaad+Banquet+Calcutta+Boating+and+Resorts+Kolkata',
        },
        {
          title: 'Wedding Reception',
          date: 'Sunday, 31 January 2027',
          time: '7:00 PM onwards',
          venueLabel: 'Venue',
          venue: '“Gopinath Bari” - Sobhabazar Rajbari, Kolkata',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gopinath+Bari+Sobhabazar+Rajbari+Kolkata',
        },
      ],
      mapButton: 'View on map',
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
      bride: ['Knock to open the doors'],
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
