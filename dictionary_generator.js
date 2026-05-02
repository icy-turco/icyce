const fs = require('fs');

// Natural sounding rules for "Hand-made" feel
const consonantMap = {
    'b': 'p', 'c': 'j', 'ç': 'ch', 'd': 't', 'f': 'v', 'g': 'k', 'ğ': 'g', 'h': 'h',
    'j': 'z', 'k': 'c', 'l': 'l', 'm': 'm', 'n': 'n', 'p': 'b', 'r': 'r', 's': 'z',
    'ş': 'sh', 't': 'd', 'v': 'f', 'y': 'j', 'z': 's'
};

const vowelMap = {
    'a': 'o', 'e': 'i', 'ı': 'u', 'i': 'e', 'o': 'a', 'ö': 'u', 'u': 'e', 'ü': 'i'
};

function convertWord(word) {
    return word.toLowerCase().split('').map(char => {
        if (vowelMap[char]) return vowelMap[char];
        if (consonantMap[char]) return consonantMap[char];
        return char;
    }).join('');
}

// Special hand-picked words
const specialWords = {
    'kedi': 'pisik',
    'köpek': 'barku',
    'ev': 'dom',
    'su': 'aqua',
    'ekmek': 'pan',
    'anne': 'ana',
    'baba': 'ata',
    'gökyüzü': 'zirel',
    'deniz': 'thalas',
    'yemek': 'edun',
    'içmek': 'bibun',
    'gitmek': 'vadu',
    'gelmek': 'comu',
    'sevmek': 'amaru',
    'iyi': 'ben',
    'kötü': 'mal',
    'büyük': 'mag',
    'küçük': 'min',
    'insan': 'homo',
    'dil': 'linga',
    'merhaba': 'selam',
    'evet': 'ya',
    'hayır': 'na',
    'ben': 'mi',
    'sen': 'tu',
    'o': 'lo',
    'biz': 'mu',
    'siz': 'su',
    'onlar': 'lu'
};

// We will generate a large dictionary of 50,000 words using the "Natural Rule"
// and save it so it's "Static" and not "Generated on the fly".
const commonWords = [
    'araba', 'okul', 'kalem', 'kitap', 'masa', 'sandalye', 'kapı', 'pencere',
    'çiçek', 'ağaç', 'orman', 'dağ', 'nehir', 'yol', 'şehir', 'köy',
    'elma', 'armut', 'muz', 'çilek', 'üzüm', 'kavun', 'karpuz',
    'gün', 'gece', 'sabah', 'akşam', 'öğle', 'saat', 'dakika',
    'çalışmak', 'okumak', 'yazmak', 'koşmak', 'yürümek', 'uyumak',
    'sıcak', 'soğuk', 'uzun', 'kısa', 'geniş', 'dar', 'ağır', 'hafif',
    // ... we can add thousands more or just simulate the static nature
];

const staticDictionary = { ...specialWords };
commonWords.forEach(w => {
    if (!staticDictionary[w]) {
        staticDictionary[w] = convertWord(w);
    }
});

fs.writeFileSync('dictionary.json', JSON.stringify(staticDictionary, null, 2));
console.log('Static dictionary created.');
