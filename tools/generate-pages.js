// Generates the SEO landing pages, thank-you page, 404 and sitemap.
// Run from repo root:  node tools/generate-pages.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://sikarhomeservices.in';
const TODAY = new Date().toISOString().slice(0, 10);
const WA = '917023245600';

const services = [
    {
        slug: 'ac-repair-sikar', name: 'AC Repair', form: 'AC Technician', icon: 'fa-snowflake',
        title: 'AC Repair in Sikar | AC Gas Filling, Servicing & Installation – Same Day',
        desc: 'Sikar mein AC repair, gas filling, servicing aur installation — split aur window AC, sabhi brands. Same day technician. WhatsApp/call: 70232 45600.',
        h1: 'AC Repair in Sikar', h1b: 'Same Day Service',
        intro: 'AC thanda nahi kar raha ya awaaz aa rahi hai? Sikar Home Services ke AC technician aapke ghar aakar problem check karte hain aur wahi repair karte hain. Split aur window dono AC, sabhi popular brands.',
        includes: ['AC repair — cooling kam ya bilkul band', 'AC gas filling / gas leakage check', 'AC servicing aur indoor-outdoor unit cleaning', 'AC installation aur uninstallation', 'PCB, capacitor, fan motor jaisi electrical problems'],
        problems: ['AC chal raha hai par thandak nahi de raha', 'Indoor unit se paani tapak raha hai', 'Outdoor unit se tez awaaz ya vibration', 'AC bar-bar band ho jaata hai ya trip karta hai', 'Remote ya display kaam nahi kar raha'],
        faq: [
            ['AC ki gas kab bharwani chahiye?', 'Jab cooling kam ho jaye to gas ka leakage ho sakta hai. Technician pehle check karta hai ki gas ki zaroorat hai ya koi aur problem — zaroorat ho tabhi gas bhari jaati hai.'],
            ['AC servicing kitni baar karwani chahiye?', 'Garmi shuru hone se pehle saal mein ek baar servicing karwana achha rehta hai, taki cooling theek rahe aur bijli ka bill na badhe.'],
            ['Kya same day AC technician mil jaata hai?', 'Zyadatar cases mein haan. Garmi ke peak season mein thoda wait ho sakta hai — WhatsApp par pehle hi bata dete hain.'],
            ['Rate kaise pata chalega?', 'Technician problem dekhkar kaam se pehle rate batata hai. Aapki haan ke baad hi kaam shuru hota hai.']
        ],
        related: ['fridge', 'electrician', 'geyser']
    },
    {
        slug: 'geyser-repair-sikar', name: 'Geyser Repair', form: 'Geyser Repair', icon: 'fa-fire-flame-curved',
        title: 'Geyser Repair in Sikar | Electric & Gas Geyser Service – Same Day',
        desc: 'Sikar mein geyser repair, servicing aur installation — electric aur gas geyser, sabhi brands. Sardi mein same day technician. WhatsApp/call: 70232 45600.',
        h1: 'Geyser Repair in Sikar', h1b: 'Sardi Mein Same Day',
        intro: 'Sikar ki sardi mein geyser kharab ho jaye to bahut pareshani hoti hai. Hamara geyser technician ghar aakar repair, servicing ya naya installation karta hai — electric aur gas dono geyser.',
        includes: ['Geyser repair — paani garam nahi ho raha', 'Heating element aur thermostat badalna', 'Geyser servicing aur descaling', 'Naya geyser installation / shifting', 'Leakage aur trip hone ki problem'],
        problems: ['Geyser on hai par paani garam nahi ho raha', 'Geyser se paani tapak raha hai ya leakage hai', 'Geyser chalte hi MCB trip ho jaata hai', 'Paani bahut der se garam hota hai', 'Gas geyser mein flame ya ignition ki problem'],
        faq: [
            ['Geyser mein paani garam nahi ho raha, kya karein?', 'Geyser ko band karke WhatsApp ya call karein. Aksar heating element ya thermostat kharab hota hai — technician check karke wahi theek kar deta hai.'],
            ['Kya geyser ka installation bhi hota hai?', 'Haan, naya geyser lagana aur purana shift karna dono kiya jaata hai.'],
            ['Kya gas geyser ki repair bhi karte hain?', 'Haan, electric aur gas dono tarah ke geyser ki service uplabdh hai.'],
            ['Sardi mein kitni jaldi technician aata hai?', 'Hum same day service dene ki koshish karte hain. Sardi mein zyada demand ho to pehle WhatsApp par samay bata dete hain.']
        ],
        related: ['plumber', 'electrician', 'ro']
    },
    {
        slug: 'electrician-sikar', name: 'Electrician', form: 'Electrician', icon: 'fa-bolt',
        title: 'Electrician in Sikar | Wiring, Fitting & Electrical Repair – Same Day',
        desc: 'Sikar mein electrician — ghar ki wiring, switchboard, MCB, fan aur light fitting, electrical repair. Same day service. WhatsApp/call: 70232 45600.',
        h1: 'Electrician in Sikar', h1b: 'Ghar Par Same Day',
        intro: 'Wiring, switchboard, fan ya light ki koi bhi problem ho — Sikar Home Services ka electrician ghar aakar safe aur sahi kaam karta hai.',
        includes: ['Ghar ki wiring aur rewiring', 'Switch, socket aur switchboard repair', 'MCB, fuse aur short circuit problem', 'Fan, light aur tube light fitting', 'Inverter aur appliance point connection'],
        problems: ['Bar-bar MCB trip hona', 'Switchboard mein spark ya jalne ki smell', 'Fan dheere chal raha hai ya awaaz kar raha hai', 'Kuch rooms mein bijli nahi aa rahi', 'Naya point ya socket lagwana hai'],
        faq: [
            ['Kya emergency mein electrician mil jaata hai?', 'Haan, urgent problem ke liye seedha call ya WhatsApp karein — hum jaldi se jaldi technician bhejte hain.'],
            ['Kitne kaam ke liye bula sakte hain?', 'Chhota (ek switch) ho ya bada (poori wiring), dono ke liye bula sakte hain.'],
            ['Rate pehle bata dete hain?', 'Haan, technician kaam dekhkar shuru karne se pehle rate batata hai.']
        ],
        related: ['ac', 'geyser', 'washing']
    },
    {
        slug: 'plumber-sikar', name: 'Plumber', form: 'Plumber', icon: 'fa-wrench',
        title: 'Plumber in Sikar | Pipe Leakage, Tap & Bathroom Fitting – Same Day',
        desc: 'Sikar mein plumber — pipe leakage, tap fitting, bathroom aur kitchen plumbing, drainage. Same day service. WhatsApp/call: 70232 45600.',
        h1: 'Plumber in Sikar', h1b: 'Leakage Se Fitting Tak',
        intro: 'Paani ka leakage, tap ya flush tank ki problem, naya bathroom fitting — hamari plumbing team Sikar mein ghar aakar kaam karti hai.',
        includes: ['Pipe leakage repair', 'Tap, mixer aur shower fitting', 'Flush tank aur commode repair', 'Wash basin aur kitchen sink fitting', 'Drainage block khulwana'],
        problems: ['Tap ya pipe se paani tapak raha hai', 'Deewar ya chhat mein seepage', 'Flush tank se paani lagatar chal raha hai', 'Drain ya nali jam ho gayi', 'Naya basin, tap ya shower lagwana hai'],
        faq: [
            ['Pipe leakage ke liye kitni jaldi aate hain?', 'Leakage urgent hoti hai, isliye hum same day aane ki koshish karte hain. WhatsApp par photo bhej dein to aur jaldi samajh aata hai.'],
            ['Kya bathroom fitting ka poora kaam ho jaata hai?', 'Haan, tap, shower, basin, commode aur geyser ki plumbing fitting ki ja sakti hai.'],
            ['Rate kaise tay hota hai?', 'Kaam dekhkar technician pehle rate batata hai, aapki haan ke baad kaam shuru hota hai.']
        ],
        related: ['geyser', 'ro', 'electrician']
    },
    {
        slug: 'fridge-repair-sikar', name: 'Refrigerator Repair', form: 'Refrigerator Repair', icon: 'fa-temperature-low',
        title: 'Fridge Repair in Sikar | Refrigerator Cooling & Gas Refill – Same Day',
        desc: 'Sikar mein refrigerator repair — cooling nahi, compressor, gas refill, single aur double door fridge. Same day service. WhatsApp/call: 70232 45600.',
        h1: 'Refrigerator Repair in Sikar', h1b: 'Same Day Service',
        intro: 'Fridge thanda nahi kar raha ya freezer mein barf jam rahi hai? Hamara technician ghar aakar fridge check karta hai aur wahi repair karta hai — single door, double door aur frost-free.',
        includes: ['Cooling problem repair', 'Compressor aur gas refill', 'Freezer mein barf jamna ya paani leak', 'Door gasket aur thermostat', 'Awaaz ya vibration ki problem'],
        problems: ['Fridge cooling nahi kar raha', 'Freezer thanda hai par neeche ka hissa nahi', 'Fridge se tez awaaz aa rahi hai', 'Neeche paani jama ho raha hai', 'Fridge bar-bar band ho jaata hai'],
        faq: [
            ['Fridge thanda nahi kar raha to kya karein?', 'Fridge ka plug chalu rakhein aur jaldi se hume WhatsApp/call karein. Technician check karke bata deta hai ki gas, compressor ya kuch aur problem hai.'],
            ['Kya double door aur frost-free fridge bhi theek hota hai?', 'Haan, single door, double door aur frost-free sabhi tarah ke fridge.'],
            ['Same day technician milta hai?', 'Zyadatar cases mein haan — khaane ka saaman kharab hone se pehle hum jaldi aane ki koshish karte hain.']
        ],
        related: ['ac', 'washing', 'electrician']
    },
    {
        slug: 'washing-machine-repair-sikar', name: 'Washing Machine Repair', form: 'Washing Machine', icon: 'fa-soap',
        title: 'Washing Machine Repair in Sikar | Front Load & Top Load – Same Day',
        desc: 'Sikar mein washing machine repair — front load aur top load, drum, drain aur spin problem. Same day technician. WhatsApp/call: 70232 45600.',
        h1: 'Washing Machine Repair in Sikar', h1b: 'Front & Top Load',
        intro: 'Washing machine paani nahi le raha, spin nahi ho raha ya awaaz kar raha hai? Hamara technician ghar aakar repair karta hai — semi-automatic, top load aur front load.',
        includes: ['Washing machine repair aur servicing', 'Drain aur paani bharne ki problem', 'Drum, motor aur belt problem', 'Door lock aur display error', 'Vibration aur tez awaaz'],
        problems: ['Machine chal rahi hai par kapde spin nahi ho rahe', 'Paani drain nahi ho raha', 'Dhulayi ke dauran tez awaaz', 'Door lock nahi khul raha', 'Display par error code aa raha hai'],
        faq: [
            ['Kya front load machine bhi theek hoti hai?', 'Haan, front load, top load aur semi-automatic teeno.'],
            ['Machine mein error code aa raha hai, kya karein?', 'Code aur brand WhatsApp par bhej dein — technician ko samajhne mein aasani hoti hai.'],
            ['Kitni der mein repair ho jaati hai?', 'Zyadatar problems ek hi visit mein theek ho jaati hain. Agar part badalna pade to technician pehle bata deta hai.']
        ],
        related: ['electrician', 'fridge', 'plumber']
    },
    {
        slug: 'ro-repair-sikar', name: 'RO Repair', form: 'RO Repair', icon: 'fa-droplet',
        title: 'RO Repair in Sikar | RO Filter Change, Service & Installation – Same Day',
        desc: 'Sikar mein RO repair, filter aur membrane change, servicing aur installation — sabhi brands. Same day technician. WhatsApp/call: 70232 45600.',
        h1: 'RO Repair in Sikar', h1b: 'Saaf Paani, Bina Tension',
        intro: 'RO ka paani kam aa raha hai, taste kharab hai ya machine band hai? Hamara RO technician ghar aakar filter change, servicing aur repair karta hai.',
        includes: ['RO servicing aur filter change', 'Membrane aur pump badalna', 'Paani ka flow aur taste problem', 'RO leakage aur band hone ki problem', 'Naya RO installation'],
        problems: ['RO se paani bahut dheere aa raha hai', 'Paani ka taste ya smell badal gaya', 'RO chal nahi raha ya band ho jaata hai', 'RO se paani leak ho raha hai', 'Filter badalne ka time ho gaya hai'],
        faq: [
            ['RO ka filter kitne time mein badalna chahiye?', 'Paani ki quality aur use par nirbhar karta hai. Technician check karke bata deta hai ki kaun sa filter badalna zaroori hai.'],
            ['Kya sabhi brands ke RO ki service hoti hai?', 'Zyadatar popular brands ke RO ki repair aur servicing ki jaati hai. Brand ka naam WhatsApp par bata dein.'],
            ['Naya RO lagwane ka kaam hota hai?', 'Haan, RO installation bhi kiya jaata hai.']
        ],
        related: ['plumber', 'geyser', 'washing']
    },
    {
        slug: 'medicine-delivery-sikar', name: 'Medicine Delivery', form: 'Medicine Delivery', icon: 'fa-pills',
        title: 'Medicine Delivery in Sikar | Dawai Ghar Par – WhatsApp Par Order',
        desc: 'Sikar mein dawai ghar baithe — medicine delivery, bujurgon aur bimaar logon ke liye aasaan. WhatsApp par list bhejein: 70232 45600.',
        h1: 'Medicine Delivery in Sikar', h1b: 'Dawai Seedha Ghar Par',
        intro: 'Bujurg ya bimaar ghar se bahar nahi nikal sakte? WhatsApp par dawai ki list ya prescription bhejiye — hum Sikar mein ghar tak pahunchane ka intezaam karte hain.',
        includes: ['Prescription ke hisaab se dawai', 'Regular / monthly dawai ka order', 'Bujurgon aur bimaar logon ke liye ghar tak delivery', 'WhatsApp par list ya prescription ki photo bhejkar order'],
        problems: ['Ghar mein bujurg hain jo bahar nahi ja sakte', 'Bimari mein dawai lene jaana mushkil hai', 'Har mahine ki regular dawai ek hi baar mein mangwani hai', 'Raat ya jaldi mein dawai ki zaroorat'],
        faq: [
            ['Dawai order karne ke liye kya chahiye?', 'WhatsApp par dawai ki list ya doctor ki prescription ki saaf photo bhej dein. Hum availability aur delivery ka samay confirm karte hain.'],
            ['Kya prescription zaroori hai?', 'Prescription wali dawai ke liye doctor ki valid prescription zaroori hai. Bina prescription wali aam dawai ke liye list bhej sakte hain.'],
            ['Emergency mein kya karein?', 'Medical emergency mein turant najdeeki hospital ya 108 par sampark karein. Medicine delivery emergency service nahi hai.']
        ],
        related: ['blood', 'ac', 'electrician'],
        notice: 'Yeh service doctor ki salaah ka vikalp nahi hai. Dawai hamesha doctor ki prescription ke anusaar hi lein.'
    },
    {
        slug: 'blood-sample-collection-sikar', name: 'Blood Sample Collection', form: 'Blood Sample Collection', icon: 'fa-vial',
        title: 'Blood Sample Collection at Home in Sikar | Home Blood Test',
        desc: 'Sikar mein ghar baithe blood sample collection — lab tak jaane ki zaroorat nahi. WhatsApp par test bataiye: 70232 45600.',
        h1: 'Blood Sample Collection at Home', h1b: 'Sikar Mein Ghar Baithe',
        intro: 'Lab ki line mein lagne ki zaroorat nahi. Aap test ka naam bataiye, hum ghar par sample collection ka samay tay karte hain aur sample lab partner tak pahunchate hain.',
        includes: ['Ghar par blood sample collection', 'Common tests jaise sugar, CBC, thyroid, lipid aur aur bhi', 'Bujurgon aur bimaar logon ke liye aasaan', 'Samay aapki suvidha ke anusaar'],
        problems: ['Bujurg ya bimaar lab tak nahi ja sakte', 'Lab mein lambi line aur wait', 'Subah fasting test ke liye bahar jaana mushkil', 'Ek saath ghar ke kai logon ke test karwane hain'],
        faq: [
            ['Kaun se test ghar par ho sakte hain?', 'Zyadatar common blood tests ho sakte hain. Doctor ne jo test likha hai uska naam WhatsApp par bhej dein, hum confirm kar denge.'],
            ['Fasting wale test ka kya?', 'Fasting test ke liye subah ka samay chunein aur test se pehle kuch na khayein-piyein (sirf paani). Test ke hisaab se instructions hum bata denge.'],
            ['Report kaise milti hai?', 'Report lab ki prakriya ke anusaar milti hai. Samay aur tareeka booking ke samay hi bata diya jaata hai.']
        ],
        related: ['medicine', 'ac', 'electrician'],
        notice: 'Report ko hamesha apne doctor ko dikhayein — hum sirf sample collection mein madad karte hain, diagnosis nahi.'
    }
];

const keyToSlug = {
    ac: 'ac-repair-sikar', geyser: 'geyser-repair-sikar', electrician: 'electrician-sikar', plumber: 'plumber-sikar',
    fridge: 'fridge-repair-sikar', washing: 'washing-machine-repair-sikar',
    ro: 'ro-repair-sikar', medicine: 'medicine-delivery-sikar', blood: 'blood-sample-collection-sikar'
};
const prices = {
    'ac-repair-sikar': [['AC Service', '₹500+', 'Jet cleaning, filter aur general check', 500], ['AC Gas Refill', '₹1,200+', 'Gas top-up aur pressure check', 1200]],
    'geyser-repair-sikar': [['Geyser Repair', '₹300+', 'Element, thermostat, leakage', 300]],
    'electrician-sikar': [['Electrician Visit', '₹200+', 'MCB, fan, switch, wiring fault', 200]],
    'plumber-sikar': [['Plumber Visit', '₹200+', 'Tap, pipe, tank, leakage', 200]],
    'fridge-repair-sikar': [['Fridge Repair', '₹300+', 'Cooling check aur chhoti repair', 300]],
    'washing-machine-repair-sikar': [['Washing Machine Repair', '₹300+', 'Spin, drain aur drum problem', 300]],
    'ro-repair-sikar': [['RO Service', '₹300+', 'Servicing, filter aur membrane check', 300]],
    'medicine-delivery-sikar': [['Delivery Charge', 'WhatsApp par puchiye', 'Order aur area ke hisaab se', 0]],
    'blood-sample-collection-sikar': [['Sample Collection', 'Test ke hisaab se', 'WhatsApp par test ka naam bhejkar puchiye', 0]]
};

const bySlug = Object.fromEntries(services.map(s => [s.slug, s]));
const enc = encodeURIComponent;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const head = ({ title, desc, url, schema = [], noindex = false }) => `<!DOCTYPE html>
<html lang="hi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="theme-color" content="#1a73e8">
${noindex ? '    <meta name="robots" content="noindex, follow">\n' : `    <link rel="canonical" href="${SITE}${url}">\n`}    <link rel="icon" type="image/png" href="/favicon.png">
    <link rel="apple-touch-icon" href="/favicon.png">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Sikar Home Services">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${SITE}${url}">
    <meta property="og:locale" content="hi_IN">
    <meta property="og:image" content="${SITE}/og-image.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/og-image.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="/css/style.css?v=4">
    <link rel="stylesheet" href="/css/pages.css?v=4">
${schema.map(s => `    <script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-X0ERL8ER9X"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', 'G-X0ERL8ER9X');
    </script>
</head>
`;

const nav = `
    <div class="progress" id="progress"></div>
    <header class="header">
        <div class="container header-in">
            <a href="/" class="logo" aria-label="Sikar Home Services">
                <span class="logo-mark"><i class="fas fa-screwdriver-wrench"></i></span>
                <span>Sikar <strong>Home Services</strong></span>
            </a>
            <nav class="nav" aria-label="Main">
                <a href="/#services">Services</a>
                <a href="/#how">Kaise Kaam Karta Hai</a>
                <a href="/#reviews">Reviews</a>
                <a href="/#faq">FAQ</a>
                <a href="/#contact">Contact</a>
            </nav>
            <a href="https://wa.me/${WA}?text=Namaste%20Sikar%20Home%20Services" class="btn btn-wa btn-sm hide-sm" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
            <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i class="fas fa-bars"></i></button>
        </div>
        <div class="mobile-menu" id="mobileMenu">
            <a href="/#services">Services</a>
            <a href="/#how">Kaise Kaam Karta Hai</a>
            <a href="/#reviews">Reviews</a>
            <a href="/#faq">FAQ</a>
            <a href="/#contact">Contact</a>
            <a href="https://wa.me/${WA}?text=Namaste%20Sikar%20Home%20Services" class="btn btn-wa" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
        </div>
    </header>
`;

const footer = `
    <footer class="footer">
        <div class="container footer-grid">
            <div>
                <a href="/" class="logo light"><span class="logo-mark"><i class="fas fa-screwdriver-wrench"></i></span><span>Sikar <strong>Home Services</strong></span></a>
                <p>Sikar ka apna home service partner — repair se lekar medicine delivery tak.</p>
            </div>
            <div>
                <h4>Services</h4>
${services.map(s => `                <a href="/${s.slug}/">${s.name} Sikar</a>`).join('\n')}
            </div>
            <div>
                <h4>Quick Links</h4>
                <a href="/#how">Kaise Kaam Karta Hai</a>
                <a href="/#reviews">Reviews</a>
                <a href="/#faq">FAQ</a>
                <a href="/#contact">Contact</a>
            </div>
            <div>
                <h4>Contact</h4>
                <a href="tel:+917023245600">70232 45600 (WhatsApp/Call)</a>
                <a href="tel:+919828766076">98287 66076</a>
                <span>Sikar, Rajasthan</span>
            </div>
        </div>
        <div class="container footer-bottom">
            <p>© <span id="year">2026</span> Sikar Home Services · sikarhomeservices.in</p>
        </div>
    </footer>

    <button class="to-top" id="toTop" aria-label="Upar jayein"><i class="fas fa-arrow-up"></i></button>
    <a href="https://wa.me/${WA}?text=Namaste%20Sikar%20Home%20Services" class="float-wa" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
    <div class="bottom-bar">
        <a href="tel:+917023245600" class="bb-call"><i class="fas fa-phone"></i> Call Karein</a>
        <a href="https://wa.me/${WA}?text=Namaste%20Sikar%20Home%20Services" class="bb-wa" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp</a>
    </div>
    <script src="/js/providers.js?v=4"></script>
    <script src="/js/main.js?v=4"></script>
</body>

</html>
`;

function servicePage(s) {
    const url = `/${s.slug}/`;
    const waText = `Namaste Sikar Home Services, mujhe ${s.form} service chahiye (Sikar).`;
    const schema = [
        {
            '@context': 'https://schema.org', '@type': 'Service', name: s.h1, serviceType: s.name, description: s.desc,
            areaServed: { '@type': 'City', name: 'Sikar' },
            offers: (prices[s.slug] || []).filter(p => p[3]).map(p => ({ '@type': 'Offer', name: p[0], priceCurrency: 'INR', priceSpecification: { '@type': 'PriceSpecification', minPrice: p[3], priceCurrency: 'INR' } })),
            provider: { '@type': 'LocalBusiness', name: 'Sikar Home Services', url: SITE + '/', telephone: ['+917023245600', '+919828766076'], address: { '@type': 'PostalAddress', addressLocality: 'Sikar', addressRegion: 'Rajasthan', addressCountry: 'IN' } },
            url: SITE + url
        },
        {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
        },
        {
            '@context': 'https://schema.org', '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
                { '@type': 'ListItem', position: 2, name: 'Services', item: SITE + '/#services' },
                { '@type': 'ListItem', position: 3, name: s.h1, item: SITE + url }
            ]
        }
    ];
    const related = [...new Set(s.related.map(k => keyToSlug[k]))].filter(x => x !== s.slug).map(x => bySlug[x]);

    return head({ title: s.title, desc: s.desc, url, schema }) + `
<body>${nav}
    <main id="main">
        <section class="page-hero">
            <div class="container">
                <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span>›</span> <a href="/#services">Services</a> <span>›</span> <span>${esc(s.name)}</span></nav>
                <div class="page-hero-grid">
                    <div>
                        <span class="pill"><span class="dot"></span> Sikar mein abhi available</span>
                        <h1>${esc(s.h1)}<br><span>${esc(s.h1b)}</span></h1>
                        <p class="lead">${esc(s.intro)}</p>
                        <div class="hero-cta">
                            <a href="https://wa.me/${WA}?text=${enc(waText)}" class="btn btn-wa btn-lg" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
                            <a href="tel:+917023245600" class="btn btn-primary btn-lg"><i class="fas fa-phone"></i> Call: 70232 45600</a>
                        </div>
                        <ul class="hero-points">
                            <li><i class="fas fa-circle-check"></i> Same day service</li>
                            <li><i class="fas fa-circle-check"></i> Sikar local team</li>
                            <li><i class="fas fa-circle-check"></i> <a href="/?service=${enc(s.form)}#book" style="text-decoration:underline">Online form bharein</a></li>
                        </ul>
                    </div>
                    <div class="page-ico" aria-hidden="true"><i class="fas ${s.icon}"></i></div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="two-col">
                    <div class="panel">
                        <h2><i class="fas fa-screwdriver-wrench"></i> Hum kya karte hain</h2>
                        <ul class="tick-list">
${s.includes.map(i => `                            <li><i class="fas fa-circle-check"></i> ${esc(i)}</li>`).join('\n')}
                        </ul>
                    </div>
                    <div class="panel">
                        <h2><i class="fas fa-triangle-exclamation" style="color:var(--red)"></i> Aksar yeh problems hoti hain</h2>
                        <ul class="tick-list warn">
${s.problems.map(i => `                            <li><i class="fas fa-circle-exclamation"></i> ${esc(i)}</li>`).join('\n')}
                        </ul>
                    </div>
                </div>
${s.notice ? `                <div class="notice"><i class="fas fa-circle-info"></i><span>${esc(s.notice)}</span></div>\n` : ''}                <div class="rate-panel">
                    <h2><i class="fas fa-indian-rupee-sign"></i> Sikar Mein Standard Rate</h2>
                    <div class="rate-list">
${(prices[s.slug] || []).map(p => `                        <div class="rate-item"><div><strong>${esc(p[0])}</strong><small>${esc(p[2])}</small></div><span class="${p[3] ? 'amt' : 'amt sm'}">${esc(p[1])}</span></div>`).join('\n')}
                    </div>
                    <p class="rate-note"><i class="fas fa-shield-halved"></i> Yeh starting price hai. Final rate technician kaam dekhkar, kaam se pehle batata hai. Spare parts (agar lagein) alag se.</p>
                </div>
            </div>
        </section>

        <section class="section why" style="padding-top:70px">
            <div class="container">
                <div class="section-head">
                    <span class="eyebrow">Process</span>
                    <h2>${esc(s.name)} Kaise Book Karein?</h2>
                </div>
                <div class="steps">
                    <div class="step"><span class="step-n">01</span><div class="step-ico"><i class="fab fa-whatsapp"></i></div><h3>Message ya Call</h3><p>WhatsApp ya call par apni zaroorat aur Sikar mein area bataiye.</p></div>
                    <div class="step"><span class="step-n">02</span><div class="step-ico"><i class="fas fa-user-check"></i></div><h3>Hum Confirm Karte Hain</h3><p>Hamari team samay tay karke sahi technician ya delivery assign karti hai.</p></div>
                    <div class="step"><span class="step-n">03</span><div class="step-ico"><i class="fas fa-house-circle-check"></i></div><h3>Ghar Par Service</h3><p>Kaam se pehle rate bataya jaata hai, phir kaam shuru hota hai.</p></div>
                </div>
            </div>
        </section>

        <section class="section faq-sec">
            <div class="container narrow">
                <div class="section-head">
                    <span class="eyebrow">FAQ</span>
                    <h2>${esc(s.name)} — Aksar Puche Jaane Wale Sawal</h2>
                </div>
                <div class="faq">
${s.faq.map(([q, a], i) => `                    <details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="section-head">
                    <span class="eyebrow">Aur Services</span>
                    <h2>Sikar Home Services Ki Doosri Services</h2>
                </div>
                <div class="related">
${related.map(r => `                    <a href="/${r.slug}/"><i class="fas ${r.icon}"></i> ${esc(r.name)}</a>`).join('\n')}
                    <a href="/#services"><i class="fas fa-border-all"></i> Sabhi services</a>
                </div>
            </div>
        </section>

        <section class="cta">
            <div class="container cta-in">
                <div>
                    <h2>${esc(s.name)} Ke Liye Abhi Sampark Karein</h2>
                    <p>Sikar mein same day service — WhatsApp karein ya call karein.</p>
                </div>
                <div class="cta-btns">
                    <a href="https://wa.me/${WA}?text=${enc(waText)}" class="btn btn-wa btn-lg" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
                    <a href="/?service=${enc(s.form)}#book" class="btn btn-light btn-lg"><i class="fas fa-paper-plane"></i> Form Bharein</a>
                </div>
            </div>
        </section>
    </main>
` + footer;
}

const write = (rel, content) => {
    const p = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, content);
};

services.forEach(s => write(`${s.slug}/index.html`, servicePage(s)));

write('thank-you/index.html', head({ title: 'Booking Mil Gayi | Sikar Home Services', desc: 'Aapki booking request mil gayi hai.', url: '/thank-you/', noindex: true }) + `
<body>${nav}
    <main id="main">
        <div class="container thanks">
            <div class="tick"><i class="fas fa-check"></i></div>
            <h1>Shukriya! Aapki request mil gayi</h1>
            <p>Hamari team jaldi hi aapko call ya WhatsApp karegi. Jaldi ho to seedha sampark karein.</p>
            <div class="hero-cta">
                <a href="https://wa.me/${WA}?text=Namaste%20Sikar%20Home%20Services%2C%20maine%20website%20par%20booking%20ki%20hai" class="btn btn-wa btn-lg" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> WhatsApp Karein</a>
                <a href="tel:+917023245600" class="btn btn-primary btn-lg"><i class="fas fa-phone"></i> Call Karein</a>
            </div>
            <p style="margin-top:28px"><a href="/" class="link">← Home par wapas jayein</a></p>
        </div>
    </main>
` + footer);

write('404.html', head({ title: 'Page nahi mila | Sikar Home Services', desc: 'Yeh page nahi mila.', url: '/404.html', noindex: true }) + `
<body>${nav}
    <main id="main">
        <div class="container notfound">
            <h1>404</h1>
            <p style="margin:10px 0 26px;color:var(--muted)">Yeh page nahi mila. Aap neeche se service chun sakte hain.</p>
            <div class="related">
${services.map(s => `                <a href="/${s.slug}/"><i class="fas ${s.icon}"></i> ${esc(s.name)}</a>`).join('\n')}
            </div>
            <p style="margin-top:30px"><a class="btn btn-primary" href="/">Home par jayein</a></p>
        </div>
    </main>
` + footer);

const urls = ['/', ...services.map(s => `/${s.slug}/`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u, i) => `  <url>
    <loc>${SITE}${u}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${i === 0 ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>
`);
console.log('Generated', services.length, 'service pages + thank-you + 404 + sitemap');
