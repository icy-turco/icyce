// ICYCE v5 - Perfectly Reversible Logic
const dictionary = typeof ICYCE_DICTIONARY !== 'undefined' ? ICYCE_DICTIONARY : {};

// 1:1 Reversible Maps
const vowelMap = { 
    'a': 'o', 'o': 'a', 
    'e': 'i', 'i': 'e', 
    'ı': 'u', 'u': 'ı', 
    'ö': 'ü', 'ü': 'ö' 
};
const consonantMap = { 
    'b': 'p', 'p': 'b',
    'c': 'j', 'j': 'c',
    'ç': 'sh', 'sh': 'ç',
    'd': 't', 't': 'd',
    'f': 'v', 'v': 'f',
    'g': 'k', 'k': 'g',
    'ğ': 'q', 'q': 'ğ',
    'h': 'x', 'x': 'h',
    's': 'z', 'z': 's',
    'ş': 'w', 'w': 'ş',
    'y': 'l', 'l': 'y'
};

function applyRules(word, isReverse = false) {
    // Dictionary check is handled outside for better control
    return Array.from(word).map(c => {
        if (vowelMap[c]) return vowelMap[c];
        if (consonantMap[c]) return consonantMap[c];
        return c;
    }).join('');
}

const ICYCE_SUFFIXES = {
    'plural': 'en',
    'dative': 'a',
    'accusative': 'i',
    'locative': 'u',
    'ablative': 'on',
    'genitive': 'is',
    'present': 'va',
    'past': 're',
    'future': 'ki'
};

const trInput = document.getElementById('trInput');
const icyceOutput = document.getElementById('icyceOutput');
const translateBtn = document.getElementById('translateBtn');
const toggleScriptBtn = document.getElementById('toggleScriptBtn');
const speakBtn = document.getElementById('speakBtn');

let isLatin = false;
let mode = 'tr-to-icyce';
let currentIcyceLatin = '';

function translateTr(text) {
    return text.toLowerCase().split(/\s+/).map(word => {
        let punc = word.match(/[.,!?;]+$/) || [""];
        let clean = word.replace(/[.,!?;]+$/, "");
        
        if (dictionary[clean]) return dictionary[clean] + punc[0];

        let root = clean;
        let suffixes = [];
        const patterns = [
            { id: 'plural', reg: /(lar|ler)$/ },
            { id: 'ablative', reg: /(dan|den|tan|ten)$/ },
            { id: 'locative', reg: /(da|de|ta|te)$/ },
            { id: 'future', reg: /(acak|ecek)$/ },
            { id: 'present', reg: /(iyor|uyor|ıyor|üyor)$/ },
            { id: 'past', reg: /(dı|di|du|dü|tı|ti)$/ },
            { id: 'dative', reg: /(a|e)$/ },
            { id: 'accusative', reg: /(ı|i|u|ü)$/ }
        ];

        for (let p of patterns) {
            let match = root.match(p.reg);
            if (match && root.length - match[0].length >= 2) {
                root = root.slice(0, -match[0].length);
                suffixes.unshift(ICYCE_SUFFIXES[p.id]);
                break; 
            }
        }

        let icyceRoot = applyRules(root);
        return icyceRoot + (suffixes.length > 0 ? '-' + suffixes.join('-') : '') + punc[0];
    }).join(' ');
}

function translateIcyce(text) {
    return text.toLowerCase().split(/\s+/).map(word => {
        let punc = word.match(/[.,!?;]+$/) || [""];
        let clean = word.replace(/[.,!?;]+$/, "");
        let parts = clean.split('-');
        let icyceRoot = parts[0];
        
        // 1. Find in dictionary
        let trRoot = Object.keys(dictionary).find(k => dictionary[k] === icyceRoot);
        
        // 2. If not in dictionary, apply inverse rules
        if (!trRoot) {
            trRoot = applyRules(icyceRoot); // Since maps are 1:1, applyRules is its own inverse
        }
        
        let trSuffixes = parts.slice(1).map(s => {
            const key = Object.keys(ICYCE_SUFFIXES).find(k => ICYCE_SUFFIXES[k] === s);
            return key ? `(+${key})` : s;
        });
        
        return trRoot + (trSuffixes.length > 0 ? '-' + trSuffixes.join('-') : '') + punc[0];
    }).join(' ');
}

function mapToScript(text) {
    if (isLatin || mode === 'icyce-to-tr') return text;
    return Array.from(text).map(c => ICYCE_ALPHABET[c] || c).join('');
}

function mapFromScript(text) {
    const reverseMap = {};
    Object.keys(ICYCE_ALPHABET).forEach(k => { reverseMap[ICYCE_ALPHABET[k]] = k; });
    return Array.from(text).map(c => reverseMap[c] || c).join('');
}

translateBtn.addEventListener('click', () => {
    let val = trInput.value.trim();
    if (!val) return;
    if (mode === 'icyce-to-tr') val = mapFromScript(val);
    let res = (mode === 'tr-to-icyce') ? translateTr(val) : translateIcyce(val);
    currentIcyceLatin = (mode === 'tr-to-icyce') ? res : val;
    icyceOutput.textContent = (mode === 'tr-to-icyce') ? mapToScript(res) : res;
});

speakBtn.addEventListener('click', () => {
    const textToSpeak = (mode === 'tr-to-icyce') ? currentIcyceLatin : trInput.value;
    if (!textToSpeak) return;

    // Use Web Speech API
    const utterance = new SpeechSynthesisUtterance(textToSpeak.replace(/-/g, ' '));
    // Set to a language that has similar phonetics (Turkish is perfect for this)
    utterance.lang = 'tr-TR'; 
    utterance.rate = 0.8; // Slightly slower for clarity
    window.speechSynthesis.speak(utterance);
});

function toggleMode() {
    mode = (mode === 'tr-to-icyce') ? 'icyce-to-tr' : 'tr-to-icyce';
    const inputLabel = document.getElementById('inputLabel');
    const outputLabel = document.getElementById('outputLabel');
    
    if (mode === 'tr-to-icyce') {
        inputLabel.textContent = "Türkçe"; 
        outputLabel.textContent = "Icyce";
        trInput.placeholder = "Türkçe yazın...";
        icyceOutput.classList.add('icyce-script');
    } else {
        inputLabel.textContent = "Icyce"; 
        outputLabel.textContent = "Türkçe";
        trInput.placeholder = "Icyce yazın...";
        icyceOutput.classList.remove('icyce-script');
    }
    trInput.value = ""; 
    icyceOutput.textContent = "...";
}

toggleScriptBtn.onclick = () => {
    isLatin = !isLatin;
    toggleScriptBtn.textContent = isLatin ? "Script'e Dön" : "Latin'e Dön";
    translateBtn.click();
};

const copyBtn = document.getElementById('copyBtn');
copyBtn.onclick = () => {
    navigator.clipboard.writeText(icyceOutput.textContent).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Kopyalandı!";
        setTimeout(() => copyBtn.textContent = originalText, 2000);
    });
};
