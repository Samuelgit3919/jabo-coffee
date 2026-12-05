const t = (en, om, am) => ({ en, om, am });

export const defaultSite = {
  shopName: 'Jabo Coffee',
  currency: 'ETB',
  heroTitle: t('From cherry to cup, the slow way', 'Ija bunaa irraa hanga siiniitti, suuta jennee', 'ከቡና ፍሬ እስከ ስኒ፣ በእርጋታ'),
  heroText: t(
    'Coffee roasted, ground and brewed with care. Sit down, take your time and enjoy a cup.',
    'Buna of eeggannoodhaan akaa’ame, daakamee fi danfe. Taa’aa, yeroo fudhadhaa, siinii tokko dhandhamaa.',
    'በጥንቃቄ የተቆላ፣ የተፈጨ እና የተፈላ ቡና። ይቀመጡ፣ ጊዜ ወስደው ይደሰቱ።'),
  heroImage: '/samples/ceremony.svg',
  menuButton: t('See the menu', 'Baafata ilaalaa', 'ምናሌውን ይመልከቱ'),
  visitButton: t('Visit us', 'Nu daawwadhaa', 'ይጎብኙን'),
  favoritesTitle: t('House favorites', 'Filatamoo mana keenyaa', 'ተወዳጆቻችን'),
  favoritesButton: t('See the full menu', 'Baafata guutuu ilaalaa', 'ሙሉ ምናሌውን ይመልከቱ'),
  favoritesLimit: 4,
  aboutTitle: t('Our story', 'Seenaa keenya', 'የእኛ ታሪክ'),
  aboutText: t(
    'This is sample text. Tell your customers how Jabo Coffee began, where your beans come from and what makes your coffee special.\n\nYou can change this in Admin, under Page content.',
    'Kun barreeffama fakkeenyaati. Jabo Coffee akkamitti akka jalqabe, bunni keessan eessaa akka dhufuu fi maaltu addaa akka isa godhu maamiltoota keessaniif himaa.',
    'ይህ የናሙና ጽሑፍ ነው። ጃቦ ቡና እንዴት እንደጀመረ፣ ቡናዎ ከየት እንደሚመጣ እና ልዩ የሚያደርገውን ለደንበኞችዎ ይንገሩ።'),
  aboutImage: '/samples/ceremony.svg',
  aboutButton: t('Read our story', 'Seenaa keenya dubbisaa', 'ታሪካችንን ያንብቡ'),
  galleryTitle: t('From our coffee house', 'Mana bunaa keenya irraa', 'ከቡና ቤታችን'),
  galleryButton: t('See all photos', 'Suuraalee hunda ilaalaa', 'ሁሉንም ፎቶዎች ይመልከቱ'),
  address: t('Sample address, Addis Ababa', 'Teessoo fakkeenyaa, Finfinnee', 'የናሙና አድራሻ፣ አዲስ አበባ'),
  hours: t('Monday to Sunday, 7:00 AM to 9:00 PM', 'Wiixata hanga Dilbata, 7:00 WD hanga 9:00 WB', 'ከሰኞ እስከ እሁድ፣ ከጠዋቱ 1:00 እስከ ምሽቱ 3:00'),
  phone: '+251 900 000 000',
  email: 'hello@example.com',
  mapQuery: 'Addis Ababa, Ethiopia',
  facebook: '', instagram: '', telegram: '', tiktok: '',
};

const item = (name, description, price, image, featured) => ({ name, description, price, image, featured });

export const sampleCategories = [
  { name: t('Hot coffee', 'Buna ho’aa', 'ትኩስ ቡና'), items: [
    item(t('Jebena buna', 'Buna jabanaa', 'የጀበና ቡና'), t('Traditional coffee brewed in a clay pot', 'Buna aadaa jabanaa keessatti danfe', 'በሸክላ ጀበና የተፈላ ባህላዊ ቡና'), 40, '/samples/jebena.svg', true),
    item(t('Macchiato', 'Maakiyaatoo', 'ማኪያቶ'), t('Espresso topped with milk foam', 'Espireessoo hoomacha aannanii wajjin', 'ኤስፕሬሶ ከወተት አረፋ ጋር'), 55, '/samples/macchiato.svg', true),
    item(t('Espresso', 'Espireessoo', 'ኤስፕሬሶ'), t('Short, strong and full of flavor', 'Gabaabaa, cimaa fi mi’aawaa', 'ትንሽ፣ ጠንካራ እና ጣዕም ያለው'), 45),
    item(t('Cappuccino', 'Kaappuchiinoo', 'ካፑቺኖ'), t('Espresso, steamed milk and thick foam', 'Espireessoo, aannan ho’aa fi hoomacha', 'ኤስፕሬሶ፣ ትኩስ ወተት እና አረፋ'), 70, '', true),
  ] },
  { name: t('Cold drinks', 'Dhugaatii qabbanaa’aa', 'ቀዝቃዛ መጠጦች'), items: [
    item(t('Iced latte', 'Laattee qabbanaa’aa', 'ቀዝቃዛ ላቴ'), t('Espresso and cold milk over ice', 'Espireessoo fi aannan qorraa cabbii wajjin', 'ኤስፕሬሶ እና ቀዝቃዛ ወተት ከበረዶ ጋር'), 90, '/samples/iced.svg', true),
    item(t('Fresh mango juice', 'Cuunfaa maangoo', 'የማንጎ ጭማቂ'), t('Blended to order', 'Yeroo ajajamu kan qophaa’u', 'ሲታዘዝ የሚዘጋጅ'), 100),
  ] },
  { name: t('Tea', 'Shaayii', 'ሻይ'), items: [
    item(t('Spiced tea', 'Shaayii urgooftuu', 'የቅመም ሻይ'), t('Black tea with cinnamon and clove', 'Shaayii qarafaa fi qanafaa wajjin', 'ጥቁር ሻይ ከቀረፋ እና ቅርንፉድ ጋር'), 30),
  ] },
  { name: t('Snacks', 'Nyaata salphaa', 'መክሰስ'), items: [
    item(t('Himbasha bread', 'Daabboo hambaashaa', 'ሕምባሻ'), t('Soft, lightly sweet bread', 'Daabboo lallaafaa xiqqoo mi’aawu', 'ለስላሳ እና መጠነኛ ጣፋጭ ዳቦ'), 50),
    item(t('Chocolate cake', 'Keekii chokoleetii', 'ቸኮሌት ኬክ'), t('One generous slice', 'Cittuu guddaa tokko', 'አንድ ትልቅ ቁራጭ'), 120),
  ] },
];

export const sampleGallery = [
  { image: '/samples/ceremony.svg', caption: t('Sample picture: coffee ceremony', 'Suuraa fakkeenyaa: sirna bunaa', 'የናሙና ስዕል፦ የቡና ሥርዓት') },
  { image: '/samples/jebena.svg', caption: t('Sample picture: the jebena', 'Suuraa fakkeenyaa: jabanaa', 'የናሙና ስዕል፦ ጀበና') },
  { image: '/samples/macchiato.svg', caption: t('Sample picture: macchiato', 'Suuraa fakkeenyaa: maakiyaatoo', 'የናሙና ስዕል፦ ማኪያቶ') },
  { image: '/samples/beans.svg', caption: t('Sample picture: roasted beans', 'Suuraa fakkeenyaa: buna akaa’ame', 'የናሙና ስዕል፦ የተቆላ ቡና') },
  { image: '/samples/iced.svg', caption: t('Sample picture: iced latte', 'Suuraa fakkeenyaa: laattee qabbanaa’aa', 'የናሙና ስዕል፦ ቀዝቃዛ ላቴ') },
  { image: '/samples/branch.svg', caption: t('Sample picture: coffee cherries', 'Suuraa fakkeenyaa: ija bunaa', 'የናሙና ስዕል፦ የቡና ፍሬ') },
];
