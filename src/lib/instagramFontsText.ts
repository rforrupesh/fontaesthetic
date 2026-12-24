// Text for the Instagram Fonts tool UI. Translated for every site language
// (en, fr, ar, th, tr, id, vi, pl, es, it, ja, de, pt).
// The long article below the tool is written by hand in src/pages/instagram-fonts.astro
// (and src/pages/{lang}/instagram-fonts.astro for translations).

export interface InstagramFontsText {
  nav: string; // breadcrumb
  title: string; // <title>
  description: string;
  h1: string;
  subtitle: string;
  label: string;
  placeholder: string;
  sample: string; // default text shown before the visitor types
  styles: string;
  copy: string;
  copied: string;
  copyAria: string; // {style}
  note: string;
}

const T: Record<string, InstagramFontsText> = {
  en: {
    nav: 'Instagram Fonts',
    title: 'Instagram Fonts Generator (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Free Instagram fonts generator. Type your text, preview cursive, bold, aesthetic and more styles live, then copy and paste into your Instagram bio, captions and comments.',
    h1: 'Instagram Fonts Generator',
    subtitle: 'Type your text, pick a stylish font, and copy it for your Instagram bio, username or caption. Free, no sign-up needed.',
    label: 'Your text', placeholder: 'Type your Instagram bio or caption here', sample: 'Instagram Fonts',
    styles: 'Instagram font styles', copy: 'Copy', copied: 'Copied!', copyAria: 'Copy {style}',
    note: 'These are Unicode characters, not real fonts. Some letters may look different or show as empty boxes on older phones.',
  },
  fr: {
    nav: 'Polices Instagram',
    title: 'Générateur de polices Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Générateur de polices Instagram gratuit. Tapez votre texte, voyez les styles cursif, gras, esthétique et plus en direct, puis copiez-collez dans votre bio, vos légendes et vos commentaires Instagram.',
    h1: 'Générateur de polices Instagram',
    subtitle: 'Tapez votre texte, choisissez une police stylée et copiez-la pour votre bio, votre nom d’utilisateur ou votre légende Instagram. Gratuit, sans inscription.',
    label: 'Votre texte', placeholder: 'Tapez votre bio ou légende Instagram ici', sample: 'Polices Instagram',
    styles: 'Styles de polices Instagram', copy: 'Copier', copied: 'Copié !', copyAria: 'Copier {style}',
    note: 'Ce sont des caractères Unicode, pas de vraies polices. Certaines lettres peuvent s’afficher différemment ou en cases vides sur les anciens téléphones.',
  },
  ar: {
    nav: 'خطوط إنستغرام',
    title: 'مولّد خطوط إنستغرام (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'مولّد خطوط إنستغرام مجاني. اكتب نصك وشاهد أنماط الخط المتصل والعريض والجمالي وغيرها مباشرة، ثم انسخ والصق في سيرتك الذاتية وتعليقاتك على إنستغرام.',
    h1: 'مولّد خطوط إنستغرام',
    subtitle: 'اكتب نصك واختر خطًا أنيقًا وانسخه لسيرتك الذاتية أو اسم المستخدم أو التعليق على إنستغرام. مجاني وبدون تسجيل.',
    label: 'نصك', placeholder: 'اكتب سيرتك الذاتية أو تعليقك على إنستغرام هنا', sample: 'Instagram Fonts',
    styles: 'أنماط خطوط إنستغرام', copy: 'نسخ', copied: 'تم النسخ!', copyAria: 'نسخ {style}',
    note: 'هذه رموز Unicode وليست خطوطًا حقيقية. قد تظهر بعض الحروف بشكل مختلف أو كمربعات فارغة على الهواتف القديمة.',
  },
  th: {
    nav: 'ฟอนต์ Instagram',
    title: 'เครื่องมือสร้างฟอนต์ Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'เครื่องมือสร้างฟอนต์ Instagram ฟรี พิมพ์ข้อความ ดูตัวอย่างสไตล์ตัวเขียน ตัวหนา เอสเธติก และอื่นๆ แบบสด แล้วคัดลอกไปวางในไบโอ แคปชั่น และคอมเมนต์ Instagram ของคุณ',
    h1: 'เครื่องมือสร้างฟอนต์ Instagram',
    subtitle: 'พิมพ์ข้อความ เลือกฟอนต์สวยๆ แล้วคัดลอกไปใช้ในไบโอ ชื่อผู้ใช้ หรือแคปชั่น Instagram ฟรี ไม่ต้องสมัคร',
    label: 'ข้อความของคุณ', placeholder: 'พิมพ์ไบโอหรือแคปชั่น Instagram ของคุณที่นี่', sample: 'Instagram Fonts',
    styles: 'สไตล์ฟอนต์ Instagram', copy: 'คัดลอก', copied: 'คัดลอกแล้ว!', copyAria: 'คัดลอก {style}',
    note: 'ตัวอักษรเหล่านี้เป็นอักขระ Unicode ไม่ใช่ฟอนต์จริง ตัวอักษรบางตัวอาจแสดงต่างออกไปหรือเป็นกล่องว่างบนโทรศัพท์รุ่นเก่า',
  },
  tr: {
    nav: 'Instagram Yazı Tipleri',
    title: 'Instagram Yazı Tipi Oluşturucu (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Ücretsiz Instagram yazı tipi oluşturucu. Metninizi yazın, el yazısı, kalın, estetik ve daha fazla stili canlı önizleyin, sonra Instagram biyografinize, açıklamalarınıza ve yorumlarınıza kopyalayıp yapıştırın.',
    h1: 'Instagram Yazı Tipi Oluşturucu',
    subtitle: 'Metninizi yazın, şık bir yazı tipi seçin ve Instagram biyografiniz, kullanıcı adınız veya açıklamanız için kopyalayın. Ücretsiz, kayıt gerekmez.',
    label: 'Metniniz', placeholder: 'Instagram biyografinizi veya açıklamanızı buraya yazın', sample: 'Instagram Fonts',
    styles: 'Instagram yazı tipi stilleri', copy: 'Kopyala', copied: 'Kopyalandı!', copyAria: '{style} kopyala',
    note: 'Bunlar gerçek yazı tipleri değil, Unicode karakterleridir. Bazı harfler eski telefonlarda farklı görünebilir veya boş kutu olarak çıkabilir.',
  },
  id: {
    nav: 'Font Instagram',
    title: 'Generator Font Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generator font Instagram gratis. Ketik teks Anda, lihat pratinjau gaya kursif, tebal, estetik, dan lainnya secara langsung, lalu salin dan tempel ke bio, caption, dan komentar Instagram Anda.',
    h1: 'Generator Font Instagram',
    subtitle: 'Ketik teks Anda, pilih font yang stylish, dan salin untuk bio, nama pengguna, atau caption Instagram Anda. Gratis, tanpa daftar.',
    label: 'Teks Anda', placeholder: 'Ketik bio atau caption Instagram Anda di sini', sample: 'Font Instagram',
    styles: 'Gaya font Instagram', copy: 'Salin', copied: 'Tersalin!', copyAria: 'Salin {style}',
    note: 'Ini adalah karakter Unicode, bukan font asli. Beberapa huruf mungkin terlihat berbeda atau muncul sebagai kotak kosong di ponsel lama.',
  },
  vi: {
    nav: 'Font Instagram',
    title: 'Trình tạo font Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Trình tạo font Instagram miễn phí. Nhập văn bản, xem trước các kiểu chữ viết tay, chữ đậm, aesthetic và nhiều kiểu khác trực tiếp, rồi sao chép và dán vào bio, chú thích và bình luận Instagram của bạn.',
    h1: 'Trình tạo font Instagram',
    subtitle: 'Nhập văn bản, chọn một kiểu chữ đẹp và sao chép cho bio, tên người dùng hoặc chú thích Instagram của bạn. Miễn phí, không cần đăng ký.',
    label: 'Văn bản của bạn', placeholder: 'Nhập bio hoặc chú thích Instagram của bạn tại đây', sample: 'Font Instagram',
    styles: 'Các kiểu font Instagram', copy: 'Sao chép', copied: 'Đã sao chép!', copyAria: 'Sao chép {style}',
    note: 'Đây là các ký tự Unicode, không phải font thật. Một số chữ có thể hiển thị khác hoặc thành ô trống trên điện thoại cũ.',
  },
  pl: {
    nav: 'Czcionki Instagram',
    title: 'Generator czcionek Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Darmowy generator czcionek Instagram. Wpisz tekst, zobacz na żywo style kursywy, pogrubione, estetyczne i inne, a potem kopiuj i wklej do swojego bio, opisów i komentarzy na Instagramie.',
    h1: 'Generator czcionek Instagram',
    subtitle: 'Wpisz tekst, wybierz stylową czcionkę i skopiuj ją do swojego bio, nazwy użytkownika lub opisu na Instagramie. Za darmo, bez rejestracji.',
    label: 'Twój tekst', placeholder: 'Wpisz tutaj swoje bio lub opis na Instagramie', sample: 'Czcionki Instagram',
    styles: 'Style czcionek Instagram', copy: 'Kopiuj', copied: 'Skopiowano!', copyAria: 'Kopiuj {style}',
    note: 'To znaki Unicode, a nie prawdziwe czcionki. Niektóre litery mogą wyglądać inaczej lub pokazywać się jako puste kwadraty na starszych telefonach.',
  },
  es: {
    nav: 'Fuentes de Instagram',
    title: 'Generador de fuentes de Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generador gratuito de fuentes de Instagram. Escribe tu texto, mira en vivo estilos cursivos, en negrita, estéticos y más, y luego cópialos y pégalos en tu biografía, descripciones y comentarios de Instagram.',
    h1: 'Generador de fuentes de Instagram',
    subtitle: 'Escribe tu texto, elige una fuente con estilo y cópiala para tu biografía, nombre de usuario o descripción de Instagram. Gratis, sin registro.',
    label: 'Tu texto', placeholder: 'Escribe aquí tu biografía o descripción de Instagram', sample: 'Fuentes de Instagram',
    styles: 'Estilos de fuentes de Instagram', copy: 'Copiar', copied: '¡Copiado!', copyAria: 'Copiar {style}',
    note: 'Son caracteres Unicode, no fuentes reales. Algunas letras pueden verse diferentes o aparecer como cuadros vacíos en teléfonos antiguos.',
  },
  it: {
    nav: 'Font Instagram',
    title: 'Generatore di font Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generatore gratuito di font Instagram. Scrivi il tuo testo, guarda in anteprima dal vivo stili corsivi, grassetto, estetici e altri, poi copia e incolla nella tua bio, nelle didascalie e nei commenti di Instagram.',
    h1: 'Generatore di font Instagram',
    subtitle: 'Scrivi il tuo testo, scegli un font elegante e copialo per la tua bio, il nome utente o la didascalia di Instagram. Gratis, senza registrazione.',
    label: 'Il tuo testo', placeholder: 'Scrivi qui la tua bio o didascalia di Instagram', sample: 'Font Instagram',
    styles: 'Stili di font Instagram', copy: 'Copia', copied: 'Copiato!', copyAria: 'Copia {style}',
    note: 'Sono caratteri Unicode, non veri font. Alcune lettere possono apparire diverse o come quadrati vuoti sui telefoni più vecchi.',
  },
  ja: {
    nav: 'Instagramフォント',
    title: 'Instagramフォントジェネレーター (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: '無料のInstagramフォントジェネレーター。テキストを入力すると、筆記体、太字、エステティックなどのスタイルをライブでプレビューでき、Instagramのプロフィール、キャプション、コメントにコピー＆ペーストできます。',
    h1: 'Instagramフォントジェネレーター',
    subtitle: 'テキストを入力して、おしゃれなフォントを選んで、Instagramのプロフィール、ユーザー名、キャプション用にコピーしましょう。無料、登録不要。',
    label: 'あなたのテキスト', placeholder: 'Instagramのプロフィールやキャプションをここに入力', sample: 'Instagram Fonts',
    styles: 'Instagramフォントのスタイル', copy: 'コピー', copied: 'コピーしました！', copyAria: '{style}をコピー',
    note: 'これらは本物のフォントではなく、Unicode文字です。古いスマートフォンでは、一部の文字が違って見えたり、空の四角で表示されたりすることがあります。',
  },
  de: {
    nav: 'Instagram-Schriftarten',
    title: 'Instagram-Schriftarten-Generator (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Kostenloser Instagram-Schriftarten-Generator. Gib deinen Text ein, sieh dir Schreibschrift, fette, ästhetische und weitere Stile live an und kopiere sie dann in deine Instagram-Bio, Bildunterschriften und Kommentare.',
    h1: 'Instagram-Schriftarten-Generator',
    subtitle: 'Gib deinen Text ein, wähle eine stylische Schrift und kopiere sie für deine Instagram-Bio, deinen Benutzernamen oder deine Bildunterschrift. Kostenlos, keine Anmeldung nötig.',
    label: 'Dein Text', placeholder: 'Gib hier deine Instagram-Bio oder Bildunterschrift ein', sample: 'Instagram-Schriftarten',
    styles: 'Instagram-Schriftstile', copy: 'Kopieren', copied: 'Kopiert!', copyAria: '{style} kopieren',
    note: 'Das sind Unicode-Zeichen, keine echten Schriftarten. Manche Buchstaben können auf älteren Handys anders aussehen oder als leere Kästchen erscheinen.',
  },
  pt: {
    nav: 'Fontes do Instagram',
    title: 'Gerador de fontes do Instagram (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Gerador gratuito de fontes do Instagram. Digite seu texto, veja ao vivo estilos cursivos, em negrito, estéticos e mais, e depois copie e cole na sua bio, legendas e comentários do Instagram.',
    h1: 'Gerador de fontes do Instagram',
    subtitle: 'Digite seu texto, escolha uma fonte estilosa e copie para sua bio, nome de usuário ou legenda do Instagram. Grátis, sem cadastro.',
    label: 'Seu texto', placeholder: 'Digite sua bio ou legenda do Instagram aqui', sample: 'Fontes do Instagram',
    styles: 'Estilos de fontes do Instagram', copy: 'Copiar', copied: 'Copiado!', copyAria: 'Copiar {style}',
    note: 'São caracteres Unicode, não fontes de verdade. Algumas letras podem parecer diferentes ou aparecer como quadrados vazios em celulares antigos.',
  },
};

export const instagramFontsText = (lang: string): InstagramFontsText => T[lang] ?? T.en;
