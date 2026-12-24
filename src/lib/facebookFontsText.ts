// Text for the Facebook Fonts tool UI. Translated for every site language
// (en, fr, ar, th, tr, id, vi, pl, es, it, ja, de, pt).
// The long article below the tool is written by hand in src/pages/facebook-fonts.astro
// (and src/pages/{lang}/facebook-fonts.astro for translations).

export interface FacebookFontsText {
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

const T: Record<string, FacebookFontsText> = {
  en: {
    nav: 'Facebook Fonts',
    title: 'Facebook Fonts Generator (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Free Facebook fonts generator. Type your text, preview bold, cursive, aesthetic and more styles live, then copy and paste into your Facebook posts, comments and profile name.',
    h1: 'Facebook Fonts Generator',
    subtitle: 'Type your text, pick a stylish font, and copy it for your Facebook post, comment or profile name. Free, no sign-up needed.',
    label: 'Your text', placeholder: 'Type your Facebook post or comment here', sample: 'Facebook Fonts',
    styles: 'Facebook font styles', copy: 'Copy', copied: 'Copied!', copyAria: 'Copy {style}',
    note: 'These are Unicode characters, not real fonts. Some letters may look different or show as empty boxes on older phones.',
  },
  fr: {
    nav: 'Polices Facebook',
    title: 'Générateur de polices Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Générateur de polices Facebook gratuit. Tapez votre texte, voyez les styles gras, cursif, esthétique et plus en direct, puis copiez-collez dans vos publications, commentaires et nom de profil Facebook.',
    h1: 'Générateur de polices Facebook',
    subtitle: 'Tapez votre texte, choisissez une police stylée et copiez-la pour votre publication, commentaire ou nom de profil Facebook. Gratuit, sans inscription.',
    label: 'Votre texte', placeholder: 'Tapez votre publication ou commentaire Facebook ici', sample: 'Polices Facebook',
    styles: 'Styles de polices Facebook', copy: 'Copier', copied: 'Copié !', copyAria: 'Copier {style}',
    note: 'Ce sont des caractères Unicode, pas de vraies polices. Certaines lettres peuvent s’afficher différemment ou en cases vides sur les anciens téléphones.',
  },
  ar: {
    nav: 'خطوط فيسبوك',
    title: 'مولّد خطوط فيسبوك (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'مولّد خطوط فيسبوك مجاني. اكتب نصك وشاهد أنماط الخط العريض والمتصل والجمالي وغيرها مباشرة، ثم انسخ والصق في منشوراتك وتعليقاتك واسم ملفك الشخصي على فيسبوك.',
    h1: 'مولّد خطوط فيسبوك',
    subtitle: 'اكتب نصك واختر خطًا أنيقًا وانسخه لمنشورك أو تعليقك أو اسم ملفك الشخصي على فيسبوك. مجاني وبدون تسجيل.',
    label: 'نصك', placeholder: 'اكتب منشورك أو تعليقك على فيسبوك هنا', sample: 'Facebook Fonts',
    styles: 'أنماط خطوط فيسبوك', copy: 'نسخ', copied: 'تم النسخ!', copyAria: 'نسخ {style}',
    note: 'هذه رموز Unicode وليست خطوطًا حقيقية. قد تظهر بعض الحروف بشكل مختلف أو كمربعات فارغة على الهواتف القديمة.',
  },
  th: {
    nav: 'ฟอนต์ Facebook',
    title: 'เครื่องมือสร้างฟอนต์ Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'เครื่องมือสร้างฟอนต์ Facebook ฟรี พิมพ์ข้อความ ดูตัวอย่างสไตล์ตัวหนา ตัวเขียน เอสเธติก และอื่นๆ แบบสด แล้วคัดลอกไปวางในโพสต์ คอมเมนต์ และชื่อโปรไฟล์ Facebook ของคุณ',
    h1: 'เครื่องมือสร้างฟอนต์ Facebook',
    subtitle: 'พิมพ์ข้อความ เลือกฟอนต์สวยๆ แล้วคัดลอกไปใช้ในโพสต์ คอมเมนต์ หรือชื่อโปรไฟล์ Facebook ฟรี ไม่ต้องสมัคร',
    label: 'ข้อความของคุณ', placeholder: 'พิมพ์โพสต์หรือคอมเมนต์ Facebook ของคุณที่นี่', sample: 'Facebook Fonts',
    styles: 'สไตล์ฟอนต์ Facebook', copy: 'คัดลอก', copied: 'คัดลอกแล้ว!', copyAria: 'คัดลอก {style}',
    note: 'ตัวอักษรเหล่านี้เป็นอักขระ Unicode ไม่ใช่ฟอนต์จริง ตัวอักษรบางตัวอาจแสดงต่างออกไปหรือเป็นกล่องว่างบนโทรศัพท์รุ่นเก่า',
  },
  tr: {
    nav: 'Facebook Yazı Tipleri',
    title: 'Facebook Yazı Tipi Oluşturucu (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Ücretsiz Facebook yazı tipi oluşturucu. Metninizi yazın, kalın, el yazısı, estetik ve daha fazla stili canlı önizleyin, sonra Facebook gönderilerinize, yorumlarınıza ve profil adınıza kopyalayıp yapıştırın.',
    h1: 'Facebook Yazı Tipi Oluşturucu',
    subtitle: 'Metninizi yazın, şık bir yazı tipi seçin ve Facebook gönderiniz, yorumunuz veya profil adınız için kopyalayın. Ücretsiz, kayıt gerekmez.',
    label: 'Metniniz', placeholder: 'Facebook gönderinizi veya yorumunuzu buraya yazın', sample: 'Facebook Fonts',
    styles: 'Facebook yazı tipi stilleri', copy: 'Kopyala', copied: 'Kopyalandı!', copyAria: '{style} kopyala',
    note: 'Bunlar gerçek yazı tipleri değil, Unicode karakterleridir. Bazı harfler eski telefonlarda farklı görünebilir veya boş kutu olarak çıkabilir.',
  },
  id: {
    nav: 'Font Facebook',
    title: 'Generator Font Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generator font Facebook gratis. Ketik teks Anda, lihat pratinjau gaya tebal, kursif, estetik, dan lainnya secara langsung, lalu salin dan tempel ke postingan, komentar, dan nama profil Facebook Anda.',
    h1: 'Generator Font Facebook',
    subtitle: 'Ketik teks Anda, pilih font yang stylish, dan salin untuk postingan, komentar, atau nama profil Facebook Anda. Gratis, tanpa daftar.',
    label: 'Teks Anda', placeholder: 'Ketik postingan atau komentar Facebook Anda di sini', sample: 'Font Facebook',
    styles: 'Gaya font Facebook', copy: 'Salin', copied: 'Tersalin!', copyAria: 'Salin {style}',
    note: 'Ini adalah karakter Unicode, bukan font asli. Beberapa huruf mungkin terlihat berbeda atau muncul sebagai kotak kosong di ponsel lama.',
  },
  vi: {
    nav: 'Font Facebook',
    title: 'Trình tạo font Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Trình tạo font Facebook miễn phí. Nhập văn bản, xem trước các kiểu chữ đậm, chữ viết tay, aesthetic và nhiều kiểu khác trực tiếp, rồi sao chép và dán vào bài đăng, bình luận và tên hồ sơ Facebook của bạn.',
    h1: 'Trình tạo font Facebook',
    subtitle: 'Nhập văn bản, chọn một kiểu chữ đẹp và sao chép cho bài đăng, bình luận hoặc tên hồ sơ Facebook của bạn. Miễn phí, không cần đăng ký.',
    label: 'Văn bản của bạn', placeholder: 'Nhập bài đăng hoặc bình luận Facebook của bạn tại đây', sample: 'Font Facebook',
    styles: 'Các kiểu font Facebook', copy: 'Sao chép', copied: 'Đã sao chép!', copyAria: 'Sao chép {style}',
    note: 'Đây là các ký tự Unicode, không phải font thật. Một số chữ có thể hiển thị khác hoặc thành ô trống trên điện thoại cũ.',
  },
  pl: {
    nav: 'Czcionki Facebook',
    title: 'Generator czcionek Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Darmowy generator czcionek Facebook. Wpisz tekst, zobacz na żywo style pogrubione, kursywy, estetyczne i inne, a potem kopiuj i wklej do swoich postów, komentarzy i nazwy profilu na Facebooku.',
    h1: 'Generator czcionek Facebook',
    subtitle: 'Wpisz tekst, wybierz stylową czcionkę i skopiuj ją do swojego posta, komentarza lub nazwy profilu na Facebooku. Za darmo, bez rejestracji.',
    label: 'Twój tekst', placeholder: 'Wpisz tutaj swój post lub komentarz na Facebooku', sample: 'Czcionki Facebook',
    styles: 'Style czcionek Facebook', copy: 'Kopiuj', copied: 'Skopiowano!', copyAria: 'Kopiuj {style}',
    note: 'To znaki Unicode, a nie prawdziwe czcionki. Niektóre litery mogą wyglądać inaczej lub pokazywać się jako puste kwadraty na starszych telefonach.',
  },
  es: {
    nav: 'Fuentes de Facebook',
    title: 'Generador de fuentes de Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generador gratuito de fuentes de Facebook. Escribe tu texto, mira en vivo estilos en negrita, cursivos, estéticos y más, y luego cópialos y pégalos en tus publicaciones, comentarios y nombre de perfil de Facebook.',
    h1: 'Generador de fuentes de Facebook',
    subtitle: 'Escribe tu texto, elige una fuente con estilo y cópiala para tu publicación, comentario o nombre de perfil de Facebook. Gratis, sin registro.',
    label: 'Tu texto', placeholder: 'Escribe aquí tu publicación o comentario de Facebook', sample: 'Fuentes de Facebook',
    styles: 'Estilos de fuentes de Facebook', copy: 'Copiar', copied: '¡Copiado!', copyAria: 'Copiar {style}',
    note: 'Son caracteres Unicode, no fuentes reales. Algunas letras pueden verse diferentes o aparecer como cuadros vacíos en teléfonos antiguos.',
  },
  it: {
    nav: 'Font Facebook',
    title: 'Generatore di font Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Generatore gratuito di font Facebook. Scrivi il tuo testo, guarda in anteprima dal vivo stili grassetto, corsivi, estetici e altri, poi copia e incolla nei tuoi post, commenti e nome del profilo Facebook.',
    h1: 'Generatore di font Facebook',
    subtitle: 'Scrivi il tuo testo, scegli un font elegante e copialo per il tuo post, commento o nome del profilo Facebook. Gratis, senza registrazione.',
    label: 'Il tuo testo', placeholder: 'Scrivi qui il tuo post o commento Facebook', sample: 'Font Facebook',
    styles: 'Stili di font Facebook', copy: 'Copia', copied: 'Copiato!', copyAria: 'Copia {style}',
    note: 'Sono caratteri Unicode, non veri font. Alcune lettere possono apparire diverse o come quadrati vuoti sui telefoni più vecchi.',
  },
  ja: {
    nav: 'Facebookフォント',
    title: 'Facebookフォントジェネレーター (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: '無料のFacebookフォントジェネレーター。テキストを入力すると、太字、筆記体、エステティックなどのスタイルをライブでプレビューでき、Facebookの投稿、コメント、プロフィール名にコピー＆ペーストできます。',
    h1: 'Facebookフォントジェネレーター',
    subtitle: 'テキストを入力して、おしゃれなフォントを選んで、Facebookの投稿、コメント、プロフィール名用にコピーしましょう。無料、登録不要。',
    label: 'あなたのテキスト', placeholder: 'Facebookの投稿やコメントをここに入力', sample: 'Facebook Fonts',
    styles: 'Facebookフォントのスタイル', copy: 'コピー', copied: 'コピーしました！', copyAria: '{style}をコピー',
    note: 'これらは本物のフォントではなく、Unicode文字です。古いスマートフォンでは、一部の文字が違って見えたり、空の四角で表示されたりすることがあります。',
  },
  de: {
    nav: 'Facebook-Schriftarten',
    title: 'Facebook-Schriftarten-Generator (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Kostenloser Facebook-Schriftarten-Generator. Gib deinen Text ein, sieh dir fette, Schreibschrift-, ästhetische und weitere Stile live an und kopiere sie dann in deine Facebook-Beiträge, Kommentare und deinen Profilnamen.',
    h1: 'Facebook-Schriftarten-Generator',
    subtitle: 'Gib deinen Text ein, wähle eine stylische Schrift und kopiere sie für deinen Facebook-Beitrag, Kommentar oder Profilnamen. Kostenlos, keine Anmeldung nötig.',
    label: 'Dein Text', placeholder: 'Gib hier deinen Facebook-Beitrag oder Kommentar ein', sample: 'Facebook-Schriftarten',
    styles: 'Facebook-Schriftstile', copy: 'Kopieren', copied: 'Kopiert!', copyAria: '{style} kopieren',
    note: 'Das sind Unicode-Zeichen, keine echten Schriftarten. Manche Buchstaben können auf älteren Handys anders aussehen oder als leere Kästchen erscheinen.',
  },
  pt: {
    nav: 'Fontes do Facebook',
    title: 'Gerador de fontes do Facebook (𝓬𝓸𝓹𝔂 𝕒𝕟𝕕 𝓅𝒶𝓈𝓉𝑒)',
    description: 'Gerador gratuito de fontes do Facebook. Digite seu texto, veja ao vivo estilos em negrito, cursivos, estéticos e mais, e depois copie e cole nas suas publicações, comentários e nome de perfil do Facebook.',
    h1: 'Gerador de fontes do Facebook',
    subtitle: 'Digite seu texto, escolha uma fonte estilosa e copie para sua publicação, comentário ou nome de perfil do Facebook. Grátis, sem cadastro.',
    label: 'Seu texto', placeholder: 'Digite sua publicação ou comentário do Facebook aqui', sample: 'Fontes do Facebook',
    styles: 'Estilos de fontes do Facebook', copy: 'Copiar', copied: 'Copiado!', copyAria: 'Copiar {style}',
    note: 'São caracteres Unicode, não fontes de verdade. Algumas letras podem parecer diferentes ou aparecer como quadrados vazios em celulares antigos.',
  },
};

export const facebookFontsText = (lang: string): FacebookFontsText => T[lang] ?? T.en;
