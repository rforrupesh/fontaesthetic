// Text for the Text Art tool UI. The long article below the tool is written by hand in each
// language's page file (src/pages/{lang}/text-art.astro).

export interface TextArtText {
  nav: string; // breadcrumb
  title: string; // <title>
  description: string;
  h1: string;
  subtitle: string;
  label: string; // textarea label
  placeholder: string;
  sample: string; // default text (Latin letters: the pixel font draws A-Z and 0-9)
  style: string; // "Style" heading
  custom: string; // custom character pill
  customAria: string;
  output: string; // "Your text art" heading
  copy: string;
  copied: string;
  download: string;
  note: string; // small note under the output
  faces: string; // gallery headings
  pictures: string;
  dividers: string;
  artNames: string[]; // cat, heart, coffee, bunny, star
}

const T: Record<string, TextArtText> = {
  en: {
    nav: 'Text Art', title: 'Text Art Generator: Create ASCII Art And Copy Paste Free',
    description: 'Free text art generator. Turn any word into big ASCII art, pick a style, copy and paste it anywhere. Includes ready-made text art, kaomoji and dividers.',
    h1: 'Text Art Generator', subtitle: 'Type a word, pick a style and copy your ASCII art in one tap. Free, no sign-up.',
    label: 'Your text', placeholder: 'Type your text here', sample: 'Hello',
    style: 'Style', custom: 'Custom', customAria: 'Custom character', output: 'Your text art', copy: 'Copy', copied: 'Copied!', download: 'Download .txt',
    note: 'Paste it into a monospace area (like a code block) so every row stays lined up.',
    faces: 'Kaomoji & faces', pictures: 'Text art pictures', dividers: 'Dividers & borders',
    artNames: ['Cat', 'Heart', 'Coffee', 'Bunny', 'Star'],
  },
  fr: {
    nav: 'Art ASCII', title: 'Générateur d’art ASCII : créez du text art à copier-coller gratuitement',
    description: 'Générateur de text art gratuit. Transformez un mot en grand art ASCII, choisissez un style, copiez et collez-le partout. Avec dessins, kaomoji et séparateurs.',
    h1: 'Générateur d’art ASCII', subtitle: 'Tapez un mot, choisissez un style et copiez votre art ASCII d’un geste. Gratuit, sans inscription.',
    label: 'Votre texte', placeholder: 'Tapez votre texte ici', sample: 'Salut',
    style: 'Style', custom: 'Perso', customAria: 'Caractère personnalisé', output: 'Votre text art', copy: 'Copier', copied: 'Copié !', download: 'Télécharger .txt',
    note: 'Collez-le dans une zone à police monospace (comme un bloc de code) pour que toutes les lignes restent alignées.',
    faces: 'Kaomoji et visages', pictures: 'Dessins en text art', dividers: 'Séparateurs et bordures',
    artNames: ['Chat', 'Cœur', 'Café', 'Lapin', 'Étoile'],
  },
  ar: {
    nav: 'فن النص', title: 'مولّد فن ASCII: أنشئ فن النص وانسخه والصقه مجانًا',
    description: 'مولّد فن نصي مجاني. حوّل أي كلمة إلى فن ASCII كبير، اختر النمط، ثم انسخه والصقه في أي مكان. يتضمن رسومات جاهزة ووجوه كاموجي وفواصل.',
    h1: 'مولّد فن النص ASCII', subtitle: 'اكتب كلمة، اختر النمط، وانسخ فن ASCII بلمسة واحدة. مجاني وبدون تسجيل.',
    label: 'نصك', placeholder: 'اكتب نصك هنا', sample: 'Hello',
    style: 'النمط', custom: 'مخصص', customAria: 'حرف مخصص', output: 'فن النص الخاص بك', copy: 'نسخ', copied: 'تم النسخ!', download: 'تنزيل .txt',
    note: 'الصقه في مكان يستخدم خطًا أحادي المسافة (مثل مربع الشيفرة) لتبقى كل الأسطر متراصفة.',
    faces: 'كاموجي ووجوه', pictures: 'رسومات بالنص', dividers: 'فواصل وحدود',
    artNames: ['قطة', 'قلب', 'قهوة', 'أرنب', 'نجمة'],
  },
  th: {
    nav: 'ศิลปะตัวอักษร', title: 'ตัวสร้างศิลปะ ASCII: สร้าง Text Art คัดลอกและวางฟรี',
    description: 'ตัวสร้าง Text Art ฟรี เปลี่ยนคำใดๆ เป็นศิลปะ ASCII ตัวใหญ่ เลือกสไตล์ คัดลอกแล้ววางได้ทุกที่ มีภาพสำเร็จรูป คาโอโมจิ และเส้นคั่น',
    h1: 'ตัวสร้างศิลปะตัวอักษร ASCII', subtitle: 'พิมพ์คำ เลือกสไตล์ แล้วคัดลอกศิลปะ ASCII ได้ในแตะเดียว ฟรี ไม่ต้องสมัคร',
    label: 'ข้อความของคุณ', placeholder: 'พิมพ์ข้อความที่นี่', sample: 'Hello',
    style: 'สไตล์', custom: 'กำหนดเอง', customAria: 'อักขระที่กำหนดเอง', output: 'Text Art ของคุณ', copy: 'คัดลอก', copied: 'คัดลอกแล้ว!', download: 'ดาวน์โหลด .txt',
    note: 'วางในพื้นที่ที่ใช้ฟอนต์ monospace (เช่นบล็อกโค้ด) เพื่อให้ทุกบรรทัดตรงกัน',
    faces: 'คาโอโมจิและใบหน้า', pictures: 'ภาพจากตัวอักษร', dividers: 'เส้นคั่นและกรอบ',
    artNames: ['แมว', 'หัวใจ', 'กาแฟ', 'กระต่าย', 'ดาว'],
  },
  tr: {
    nav: 'Metin Sanatı', title: 'ASCII Sanat Oluşturucu: Ücretsiz Kopyala Yapıştır Metin Sanatı',
    description: 'Ücretsiz metin sanatı oluşturucu. Bir kelimeyi büyük ASCII sanatına çevirin, stil seçin, kopyalayıp her yere yapıştırın. Hazır çizimler, kaomoji ve ayraçlar içerir.',
    h1: 'ASCII Metin Sanatı Oluşturucu', subtitle: 'Bir kelime yazın, stil seçin ve ASCII sanatınızı tek dokunuşla kopyalayın. Ücretsiz, kayıt yok.',
    label: 'Metniniz', placeholder: 'Metninizi buraya yazın', sample: 'Merhaba',
    style: 'Stil', custom: 'Özel', customAria: 'Özel karakter', output: 'Metin sanatınız', copy: 'Kopyala', copied: 'Kopyalandı!', download: '.txt indir',
    note: 'Tüm satırların hizalı kalması için sabit genişlikli (monospace) bir alana, örneğin kod bloğuna yapıştırın.',
    faces: 'Kaomoji ve yüzler', pictures: 'Metin sanatı resimleri', dividers: 'Ayraçlar ve kenarlıklar',
    artNames: ['Kedi', 'Kalp', 'Kahve', 'Tavşan', 'Yıldız'],
  },
  id: {
    nav: 'Seni Teks', title: 'Generator Seni ASCII: Buat Seni Teks Gratis, Salin dan Tempel',
    description: 'Generator seni teks gratis. Ubah kata apa pun menjadi seni ASCII besar, pilih gaya, lalu salin dan tempel di mana saja. Termasuk gambar teks, kaomoji, dan pembatas.',
    h1: 'Generator Seni Teks ASCII', subtitle: 'Ketik kata, pilih gaya, dan salin seni ASCII Anda sekali ketuk. Gratis, tanpa daftar.',
    label: 'Teks Anda', placeholder: 'Ketik teks di sini', sample: 'Halo',
    style: 'Gaya', custom: 'Kustom', customAria: 'Karakter kustom', output: 'Seni teks Anda', copy: 'Salin', copied: 'Tersalin!', download: 'Unduh .txt',
    note: 'Tempel di area berfont monospace (seperti blok kode) agar semua baris tetap sejajar.',
    faces: 'Kaomoji & wajah', pictures: 'Gambar seni teks', dividers: 'Pembatas & bingkai',
    artNames: ['Kucing', 'Hati', 'Kopi', 'Kelinci', 'Bintang'],
  },
  vi: {
    nav: 'Nghệ thuật chữ', title: 'Tạo chữ nghệ thuật ASCII: Sao chép và dán miễn phí',
    description: 'Công cụ tạo chữ nghệ thuật miễn phí. Biến bất kỳ từ nào thành ASCII art cỡ lớn, chọn kiểu, sao chép và dán ở mọi nơi. Có sẵn hình vẽ, kaomoji và đường phân cách.',
    h1: 'Tạo chữ nghệ thuật ASCII', subtitle: 'Nhập một từ, chọn kiểu và sao chép ASCII art chỉ với một lần chạm. Miễn phí, không cần đăng ký.',
    label: 'Văn bản của bạn', placeholder: 'Nhập văn bản của bạn ở đây', sample: 'Xin chao',
    style: 'Kiểu', custom: 'Tùy chọn', customAria: 'Ký tự tùy chọn', output: 'Chữ nghệ thuật của bạn', copy: 'Sao chép', copied: 'Đã sao chép!', download: 'Tải .txt',
    note: 'Hãy dán vào vùng dùng phông monospace (như khối mã) để mọi dòng luôn thẳng hàng.',
    faces: 'Kaomoji và khuôn mặt', pictures: 'Hình vẽ bằng chữ', dividers: 'Đường phân cách và khung',
    artNames: ['Mèo', 'Trái tim', 'Cà phê', 'Thỏ', 'Ngôi sao'],
  },
  pl: {
    nav: 'Grafika tekstowa', title: 'Generator ASCII Art: twórz grafikę tekstową i kopiuj za darmo',
    description: 'Darmowy generator grafiki tekstowej. Zamień dowolne słowo w duży napis ASCII, wybierz styl, skopiuj i wklej gdziekolwiek. Gotowe rysunki, kaomoji i separatory.',
    h1: 'Generator grafiki tekstowej ASCII', subtitle: 'Wpisz słowo, wybierz styl i skopiuj swój ASCII art jednym kliknięciem. Za darmo, bez rejestracji.',
    label: 'Twój tekst', placeholder: 'Wpisz tutaj swój tekst', sample: 'Czesc',
    style: 'Styl', custom: 'Własny', customAria: 'Własny znak', output: 'Twoja grafika tekstowa', copy: 'Kopiuj', copied: 'Skopiowano!', download: 'Pobierz .txt',
    note: 'Wklej w miejscu ze czcionką o stałej szerokości (np. blok kodu), aby wszystkie wiersze były równo.',
    faces: 'Kaomoji i buźki', pictures: 'Rysunki z tekstu', dividers: 'Separatory i ramki',
    artNames: ['Kot', 'Serce', 'Kawa', 'Króliczek', 'Gwiazda'],
  },
  es: {
    nav: 'Arte de texto', title: 'Generador de arte ASCII: crea arte con texto y copia y pega gratis',
    description: 'Generador de arte de texto gratis. Convierte cualquier palabra en arte ASCII grande, elige un estilo, copia y pega donde quieras. Incluye dibujos, kaomoji y separadores.',
    h1: 'Generador de arte de texto ASCII', subtitle: 'Escribe una palabra, elige un estilo y copia tu arte ASCII con un toque. Gratis y sin registro.',
    label: 'Tu texto', placeholder: 'Escribe tu texto aquí', sample: 'Hola',
    style: 'Estilo', custom: 'Propio', customAria: 'Carácter personalizado', output: 'Tu arte de texto', copy: 'Copiar', copied: '¡Copiado!', download: 'Descargar .txt',
    note: 'Pégalo en un área con fuente monoespaciada (como un bloque de código) para que todas las filas queden alineadas.',
    faces: 'Kaomoji y caritas', pictures: 'Dibujos con texto', dividers: 'Separadores y bordes',
    artNames: ['Gato', 'Corazón', 'Café', 'Conejo', 'Estrella'],
  },
  it: {
    nav: 'Text art', title: 'Generatore di arte ASCII: crea text art e copia e incolla gratis',
    description: 'Generatore di text art gratuito. Trasforma qualsiasi parola in grande arte ASCII, scegli uno stile, copia e incolla ovunque. Include disegni, kaomoji e separatori.',
    h1: 'Generatore di text art ASCII', subtitle: 'Scrivi una parola, scegli uno stile e copia la tua arte ASCII con un tocco. Gratis e senza registrazione.',
    label: 'Il tuo testo', placeholder: 'Scrivi qui il tuo testo', sample: 'Ciao',
    style: 'Stile', custom: 'Personale', customAria: 'Carattere personalizzato', output: 'La tua text art', copy: 'Copia', copied: 'Copiato!', download: 'Scarica .txt',
    note: 'Incollalo in un’area con font monospazio (come un blocco di codice) così tutte le righe restano allineate.',
    faces: 'Kaomoji e faccine', pictures: 'Disegni con il testo', dividers: 'Separatori e bordi',
    artNames: ['Gatto', 'Cuore', 'Caffè', 'Coniglio', 'Stella'],
  },
  ja: {
    nav: 'テキストアート', title: 'テキストアート作成：ASCIIアートを無料でコピペ',
    description: '無料のテキストアート作成ツール。好きな単語を大きなASCIIアートに変換し、スタイルを選んでコピペ。かわいいイラスト、顔文字、区切り線も用意。',
    h1: 'テキストアート作成ツール', subtitle: '単語を入力してスタイルを選ぶだけ。ワンタップでASCIIアートをコピーできます。無料・登録不要。',
    label: 'テキスト', placeholder: 'ここに文字を入力', sample: 'Hello',
    style: 'スタイル', custom: 'カスタム', customAria: 'カスタム文字', output: 'あなたのテキストアート', copy: 'コピー', copied: 'コピーしました！', download: '.txtをダウンロード',
    note: '行がずれないよう、等幅フォント（コードブロックなど）に貼り付けてください。',
    faces: '顔文字', pictures: 'テキストアートの絵', dividers: '区切り線とフレーム',
    artNames: ['ねこ', 'ハート', 'コーヒー', 'うさぎ', '星'],
  },
  de: {
    nav: 'Text-Art', title: 'ASCII-Art-Generator: Text-Art erstellen und kostenlos kopieren',
    description: 'Kostenloser Text-Art-Generator. Verwandle jedes Wort in große ASCII-Kunst, wähle einen Stil, kopiere und füge es überall ein. Mit Bildern, Kaomoji und Trennlinien.',
    h1: 'ASCII-Text-Art-Generator', subtitle: 'Wort eingeben, Stil wählen und die ASCII-Kunst mit einem Tipp kopieren. Kostenlos, ohne Anmeldung.',
    label: 'Dein Text', placeholder: 'Gib hier deinen Text ein', sample: 'Hallo',
    style: 'Stil', custom: 'Eigenes', customAria: 'Eigenes Zeichen', output: 'Deine Text-Art', copy: 'Kopieren', copied: 'Kopiert!', download: '.txt herunterladen',
    note: 'Füge sie in einen Bereich mit Festbreitenschrift (z. B. einen Codeblock) ein, damit alle Zeilen ausgerichtet bleiben.',
    faces: 'Kaomoji & Gesichter', pictures: 'Bilder aus Text', dividers: 'Trennlinien & Rahmen',
    artNames: ['Katze', 'Herz', 'Kaffee', 'Hase', 'Stern'],
  },
  pt: {
    nav: 'Arte com texto', title: 'Gerador de arte ASCII: crie arte com texto e copie e cole grátis',
    description: 'Gerador de arte com texto grátis. Transforme qualquer palavra em arte ASCII grande, escolha um estilo, copie e cole em qualquer lugar. Inclui desenhos, kaomoji e divisores.',
    h1: 'Gerador de arte com texto ASCII', subtitle: 'Digite uma palavra, escolha um estilo e copie sua arte ASCII com um toque. Grátis e sem cadastro.',
    label: 'Seu texto', placeholder: 'Digite seu texto aqui', sample: 'Ola',
    style: 'Estilo', custom: 'Próprio', customAria: 'Caractere personalizado', output: 'Sua arte com texto', copy: 'Copiar', copied: 'Copiado!', download: 'Baixar .txt',
    note: 'Cole em uma área com fonte monoespaçada (como um bloco de código) para manter todas as linhas alinhadas.',
    faces: 'Kaomoji e carinhas', pictures: 'Desenhos com texto', dividers: 'Divisores e bordas',
    artNames: ['Gato', 'Coração', 'Café', 'Coelho', 'Estrela'],
  },
};

export const textArtText = (lang: string): TextArtText => T[lang] ?? T.en;
