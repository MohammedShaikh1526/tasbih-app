import type { Tasbih } from '../types';
export const examples: Omit<Tasbih,'id'|'createdAt'>[] = [
 {title:'SubhanAllah',dhikrName:'SubhanAllah',arabic:'سُبْحَانَ اللّٰهِ',transliteration:'Subḥānallāh',meaningEn:'Glory be to Allah',meaningHi:'अल्लाह पाक है',dailyTarget:100,category:'Daily'},
 {title:'Alhamdulillah',dhikrName:'Alhamdulillah',arabic:'الْحَمْدُ لِلّٰهِ',transliteration:'Alḥamdulillāh',meaningEn:'All praise is for Allah',meaningHi:'सारी प्रशंसा अल्लाह के लिए है',dailyTarget:100,category:'Daily'},
 {title:'Allahu Akbar',dhikrName:'Allahu Akbar',arabic:'اللّٰهُ أَكْبَرُ',transliteration:'Allāhu Akbar',meaningEn:'Allah is the Greatest',meaningHi:'अल्लाह सबसे महान है',dailyTarget:100,category:'Daily'},
 {title:'Astaghfirullah',dhikrName:'Astaghfirullah',arabic:'أَسْتَغْفِرُ اللّٰهَ',transliteration:'Astaghfirullāh',meaningEn:'I seek forgiveness from Allah',meaningHi:'मैं अल्लाह से माफी मांगता हूं',dailyTarget:100,category:'Daily'},
 {title:'La ilaha illallah',dhikrName:'La ilaha illallah',arabic:'لَا إِلَٰهَ إِلَّا اللّٰهُ',transliteration:'Lā ilāha illallāh',meaningEn:'There is no deity except Allah',meaningHi:'अल्लाह के सिवा कोई पूज्य नहीं',dailyTarget:100,category:'Daily'},
 {title:'Durood Sharif',dhikrName:'Durood Sharif',arabic:'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',transliteration:'Allahumma salli ‘ala Muhammad',category:'Daily'}
];
