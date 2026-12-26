export interface WeddingEvent {
  id: string;
  name: string;
  subTitle: string;
  date: string;
  dateISO: string;
  islamicDate: string;
  time: string;
  lunchDetail?: string;
  venue: string;
  address: string;
  city: string;
  state: string;
  country: string;
  mapsSearchUrl: string;
  badge: string;
}

export interface FamilySide {
  side: "bride" | "groom";
  title: string;
  candidateName: string;
  qualifications: string;
  relationshipTitle: string;
  fatherInfo: string | string[];
  brothers?: string[];
  additionalInfo: string;
  issuedBy?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  tag: string;
}

export interface WeddingData {
  bismillahArabic: string;
  bismillahEnglish: string;
  bride: {
    fullName: string;
    qualifications: string;
    shortName: string;
  };
  groom: {
    fullName: string;
    qualifications: string;
    shortName: string;
  };
  monogram: string;
  dateSummary: string;
  islamicDateSummary: string;
  locationSummary: string;
  targetDateTimeISO: string; // Walima target in IST: 2027-01-31T19:00:00+05:30
  mainInvitationMessage: {
    heading: string;
    invitationBy: string;
    body: string;
    eventInvite: string;
  };
  events: WeddingEvent[];
  families: {
    bride: FamilySide;
    groom: FamilySide;
  };
  closing: {
    title: string;
    duaArabic: string;
    duaTranslation: string;
    message: string;
    compliments: string;
    sbtFamilyCompliments: string;
  };
  shareDetails: {
    title: string;
    messageText: string;
  };
  qrCode: {
    imageSrc: string;
    title: string;
    caption: string;
  };
}
const latitude = 19.440690607377405;
const longitude = 72.81555488675669;
export const weddingData: WeddingData = {
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahEnglish:
    "In the name of Allah, the Most Beneficent, the Most Merciful",
  bride: {
    fullName: "Aiyesha Siddiqua",
    qualifications: "",
    shortName: "Aiyesha Siddiqua",
  },
  groom: {
    fullName: "Shoeb Khan",
    qualifications: "",
    shortName: "Shoeb Khan",
  },
  monogram: "S & A",
  dateSummary: "31 January 2027",
  islamicDateSummary: "23rd Sha'ban 1448 Hijri",
  locationSummary: "Jivdani Shaadi Ground",
  targetDateTimeISO: "2027-01-31T19:00:00+05:30",
  mainInvitationMessage: {
    heading: "Walima Invitation",
    invitationBy: "Mr. Shamsheer Khan & Family",
    body: "cordially solicit your gracious presence and blessings on the auspicious occasion of the marriage of their beloved son, Shoeb Khan with Aiyesha Siddiqua.",
    eventInvite:
      "With the blessings of Allah and our families, we invite you to join us for the Dawat-e-Walima.",
  },

  events: [
    {
      id: "walima",
      name: "Dawat-e-Walima",
      subTitle: "The Joyful Reception",
      date: "Sunday, 31 January 2027",
      dateISO: "2027-01-31",
      islamicDate: "23rd Sha'ban 1448 Hijri (Inshallah)",
      time: "7:00 PM - 11:00 PM",
      venue: "Jivdani Shaadi Ground",
      address: "D-Mart, opposite SBS Global School, Ekvira Darshan, Virar East",
      city: "Vasai-Virar",
      state: "Maharashtra 401305",
      country: "India",
      mapsSearchUrl:
        "https://www.google.com/maps/place/Jivdani+Shaadi+Ground/@19.4405545,72.8129643,17z/data=!3m1!4b1!4m12!1m5!3m4!2zMTnCsDI2JzI2LjUiTiA3MsKwNDgnNTUuOSJF!8m2!3d19.4406805!4d72.8155281!3m5!1s0x3be7a953d40c5a87:0x8fc096c054eea3dd!8m2!3d19.4405545!4d72.8155392!16s%2Fg%2F11yzt87_0y?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D",
      badge: "Walima Reception",
    },
  ],
  families: {
    bride: {
      side: "bride",
      title: "Bride's Family",
      candidateName: "Aiyesha Siddiqua",
      qualifications: "",
      relationshipTitle: "",
      fatherInfo: "Haji Shamsul haque Choudhary",
      additionalInfo: "",
    },
    groom: {
      side: "groom",
      title: "Groom's Family",
      candidateName: "Shoeb Khan",
      qualifications: "",
      relationshipTitle: "Son of Shamsheer Khan",
      fatherInfo: ["Khurshid Qasmi", "Tabraiz Khan", "Tauheed Khan"],
      brothers: ["Wasim Khan", "Imran Khan", "Aamir Khan", "Asif Khan"],
      additionalInfo: "",
      issuedBy: "Cordially Invited by Shamsheer Khan & Family",
    },
  },
  closing: {
    title: "With Heartfelt Gratitude & Duas",
    duaArabic:
      "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”",
    message:
      "Thank you for being part of our celebration. Your presence and duas mean so much to our families. May Allah bless this union with love, mercy, peace, and barakah.",
    compliments: "With best compliments from Relatives & Friends",
    sbtFamilyCompliments: "With Best Compliments: Khan Family",
  },
  shareDetails: {
    title: "Walima Invitation — Shoeb Khan & Aiyesha Siddiqua",
    messageText:
      "Walima Invitation — Shoeb Khan & Aiyesha Siddiqua\n\nDawat-e-Walima: Sunday, 31 January 2027 (23rd Sha'ban 1448 Hijri) from 7:00 PM to 11:00 PM, Jivdani Shaadi Ground, Virar East.\n\nWe warmly invite you to join us and bless the couple.",
  },
  qrCode: {
    imageSrc: "/images/wedding-qr.png",
    title: "Digital Invitation QR Code",
    caption:
      "Supplied wedding invitation QR code. Scan with your camera or QR reader to view.",
  },
};

export const galleryItems: GalleryItem[] = [
  {
    id: "wedding-artwork",
    title: "Wedding Floral Artwork",
    caption:
      "Commemorative illustrated wedding artwork of Shoeb Khan  & Aiyesha Siddiqua with pink floral wreath and royal crest.",
    src: "/images/wedding-qr.png",
    alt: "Shoeb Khan weds Aiyesha Siddiqua illustrated wedding artwork",
    tag: "Artwork",
  },
  {
    id: "printed-invitation",
    title: "Official Printed Invitation",
    caption:
      "The physical wedding invitation card featuring laser-cut Khan Family filigree cover and royal ivory insert.",
    src: "/images/wedding-qr.png",
    alt: "Photograph of physical printed wedding invitation card",
    tag: "Physical Card",
  },
];
