// songs.js - Separate file for song data
const ALL_SONGS = [
    // Sad Songs
    {
        id: 'sad1',
        title: 'Tum Hi Ho',
        artist: 'Arijit Singh',
        audioUrl: 'https://files.catbox.moe/t6ompz.mp3',
        coverUrl: 'https://files.catbox.moe/u8wx1g.png',
        playlist: 'Sad'
    },
    {
        id: 'sad2',
        title: 'Channa Mereya',
        artist: 'Arijit Singh',
        audioUrl: 'https://files.catbox.moe/wm939b.mp3',
        coverUrl: 'https://files.catbox.moe/anra9t.jpg',
        playlist: 'Sad'
    },

    // Love Songs
    {
        id: 'love1',
        title: 'Tera Ban Jaunga',
        artist: 'Akhil Sachdeva',
        audioUrl: 'https://files.catbox.moe/12j1s6.mp3',
        coverUrl: 'https://files.catbox.moe/jr0ami.jpg',
        playlist: 'Love'
    },
    {
        id: 'love2',
        title: 'Jaane Na Tu',
        artist: 'Bhoomi',
        audioUrl: 'https://files.catbox.moe/05xn0l.mp3',
        coverUrl: 'https://files.catbox.moe/41av3f.jpg',
        playlist: 'Love'
    },
 {
        id: 'love3',
        title: 'Manwa Laage',
        artist: 'Shah Rukh Khan | Arijit Singh',
        audioUrl: 'https://files.catbox.moe/9ocedk.mp3',
        coverUrl: 'https://files.catbox.moe/4uqg3f.jpeg',
        playlist: 'Love'
    },
    // Hindi Songs
    {
        id: 'hindi1',
        title: 'Kiska Hai Ye Tumko Intezar Main Hoon Na',
        artist: 'Shahrukh Khan | Sonu Nigam',
        audioUrl: 'https://files.catbox.moe/c6b766.mp3',
        coverUrl: 'https://files.catbox.moe/i7xkg8.webp',
        playlist: 'Hindi'
    },
    {
        id: 'hindi2',
        title: 'Ghungroo',
        artist: 'Arijit Singh',
        audioUrl: 'https://files.catbox.moe/hindi2.mp3',
        coverUrl: 'https://files.catbox.moe/hindi2.png',
        playlist: 'Hindi'
    },

    // Punjabi Songs
    {
        id: 'punjabi1',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi2',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi3',
        title: 'Mere Dabb 32 Bore Thale Kali Car Aa',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/hbohkl.mp3',
        coverUrl: 'https://files.catbox.moe/d95edr.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi4',
        title: 'Lagdi Tu Ambra Tu Aayi Soniye',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/764hwy.mp3',
        coverUrl: 'https://files.catbox.moe/nlms5f.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi5',
        title: 'Guddi Sikhra Tah Jatt De',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/bbv3d7.mp3',
        coverUrl: 'https://files.catbox.moe/2rgeqj.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi6',
        title: 'Baller',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/s8rzdj.mp3',
        coverUrl: 'https://files.catbox.moe/q53781.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi7',
        title: 'Dior',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/vc69aw.mp3',
        coverUrl: 'https://files.catbox.moe/fu3agh.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi8',
        title: 'Mitran De Case Bade Bolde',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/quteys.mp3',
        coverUrl: 'https://files.catbox.moe/8a401v.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi9',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi10',
        title: '(Supreme) Jawani Fire Peak Te, Paisa Dhela Raj K Te Kamm Kaar Theek Ne',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/pl29hm.mp3',
        coverUrl: 'https://files.catbox.moe/m4z3bb.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi11',
        title: '(Aura) Sarkari Jina Rob Jatt Da',
        artist: 'SHUBH',
        audioUrl: 'https://files.catbox.moe/5etayr.mp3',
        coverUrl: 'https://files.catbox.moe/dxerfu.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi12',
        title: '(Aura) Sarkari Jina Rob Jatt Da',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi13',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi14',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi15',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi16',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi17',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi18',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi19',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi20',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi21',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi22',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi23',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi24',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi25',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi26',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi27',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi28',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi29',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi30',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi31',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi32',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi33',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi34',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi35',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi36',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi37',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi38',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi39',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi40',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
    id: 'punjabi41',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi42',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi43',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi44',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi45',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi46',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi47',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi48',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi49',
        title: 'Surmedani',
        artist: 'Bajre Da Sitta | Ammy Virk | Tania | Jyotica Tangri| Noor Chahal |Avvy Sra| Jass Grewal',
        audioUrl: 'https://files.catbox.moe/1br4sk.mp3',
        coverUrl: 'https://files.catbox.moe/ub2iq0.jpg',
        playlist: 'Punjabi'
    },
    {
        id: 'punjabi50',
        title: 'Khaab',
        artist: ' AKHIL | PARMISH VERMA',
        audioUrl: 'https://files.catbox.moe/gf1k1d.mp3',
        coverUrl: 'https://files.catbox.moe/mr4svi.webp',
        playlist: 'Punjabi'
    },

    // Rajasthani Songs
    {
        id: 'rajasthani1',
        title: 'Kesariya Balam',
        artist: 'Rajasthani Folk',
        audioUrl: 'https://files.catbox.moe/rajasthani1.mp3',
        coverUrl: 'https://files.catbox.moe/rajasthani1.png',
        playlist: 'Rajasthani'
    },

    // Haryanvi Songs
    {
        id: 'haryanvi1',
        title: 'Dheere Dheere',
        artist: 'VP Dhaka',
        audioUrl: 'https://files.catbox.moe/haryanvi1.mp3',
        coverUrl: 'https://files.catbox.moe/haryanvi1.png',
        playlist: 'Haryanvi'
    },

    // Funny Songs
    {
        id: 'funny1',
        title: 'Baby Shark',
        artist: 'Pinkfong',
        audioUrl: 'https://files.catbox.moe/funny1.mp3',
        coverUrl: 'https://files.catbox.moe/funny1.png',
        playlist: 'Funny'
    },

    // English Songs
    {
        id: 'english1',
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        audioUrl: 'https://files.catbox.moe/english1.mp3',
        coverUrl: 'https://files.catbox.moe/english1.png',
        playlist: 'English'
    },
    {
        id: 'english2',
        title: 'Dance Monkey',
        artist: 'Tones and I',
        audioUrl: 'https://files.catbox.moe/english2.mp3',
        coverUrl: 'https://files.catbox.moe/english2.png',
        playlist: 'English'
    }
];

const CONFIG = {
    defaultCover: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSJ1cmwoI2dyYWRpZW50KSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJncmFkaWVudCIgeDE9IjAiIHkxPSIwIiB4Mj0iMjAwIiB5Mj0iMjAwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzJhMmE0YSIvPgo8c3RvcCBvZmZzZXQ9IjAuNSIgc3RvcC1jb2xvcj0iIzNhM2E2YSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMyYTJhNGEiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4K'
};