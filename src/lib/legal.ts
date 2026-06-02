import { site } from "./data";

export type LegalSection = {
  id: string;
  title: string;
  content?: string[];
  list?: string[];
  subsections?: { title: string; content: string[]; list?: string[] }[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
};

const company = site.fullName;
const email = site.email;
const phone = site.phone;
const address = site.address;

export const legalDocuments: LegalDocument[] = [
  {
    slug: "gizlilik-politikasi",
    title: "Gizlilik Politikası",
    description:
      "Kişisel verilerinizin nasıl toplandığı, işlendiği ve korunduğuna ilişkin bilgilendirme.",
    lastUpdated: "1 Haziran 2026",
    sections: [
      {
        id: "amac",
        title: "1. Amaç ve Kapsam",
        content: [
          `Bu Gizlilik Politikası, ${company} (“İşletme”) tarafından işletilen web sitesi, rezervasyon kanalları ve otel hizmetleri kapsamında elde edilen kişisel verilerin işlenmesine ilişkin esasları açıklamaktadır.`,
          "Politika; misafirlerimiz, ziyaretçilerimiz, iş ortaklarımız ve tedarikçilerimiz dahil olmak üzere İşletme ile ilişki kuran tüm gerçek kişiler için geçerlidir.",
        ],
      },
      {
        id: "veri-sorumlusu",
        title: "2. Veri Sorumlusu",
        content: [
          `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca veri sorumlusu ${company}’dir.`,
          `İletişim: ${address} · ${phone} · ${email}`,
        ],
      },
      {
        id: "toplanan-veriler",
        title: "3. Toplanan Kişisel Veriler",
        content: ["Aşağıdaki kategorilerde kişisel verileriniz işlenebilir:"],
        list: [
          "Kimlik ve iletişim bilgileri (ad, soyad, telefon, e-posta, adres)",
          "Rezervasyon ve konaklama bilgileri (giriş-çıkış tarihleri, oda tercihi, özel istekler)",
          "Ödeme ve faturalama bilgileri (fatura adresi, işlem kayıtları; kart bilgileri PCI-DSS uyumlu altyapıda işlenir)",
          "Güvenlik ve kamera kayıtları (otel ortak alanlarında mevzuata uygun sürelerle)",
          "Dijital kullanım verileri (IP adresi, çerez verileri, site kullanım logları)",
          "Tercih ve memnuniyet verileri (anket yanıtları, şikâyet ve talep kayıtları)",
        ],
      },
      {
        id: "amaçlar",
        title: "4. İşleme Amaçları",
        content: ["Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:"],
        list: [
          "Konaklama ve rezervasyon hizmetlerinin sunulması",
          "Ödeme tahsilatı, muhasebe ve yasal yükümlülüklerin yerine getirilmesi",
          "Misafir güvenliğinin sağlanması ve hizmet kalitesinin artırılması",
          "Pazarlama iletişimi (açık rızanız veya mevzuattaki istisnalar dahilinde)",
          "Hukuki uyuşmazlıklarda delil teşkili ve yetkili mercilere bilgi verilmesi",
        ],
      },
      {
        id: "hukuki-sebepler",
        title: "5. Hukuki Sebepler",
        content: [
          "Verileriniz KVKK’nın 5. ve 6. maddelerinde belirtilen hukuki sebeplere dayanılarak işlenir; sözleşmenin kurulması veya ifası, hukuki yükümlülük, meşru menfaat ve açık rıza halleri bu kapsamdadır.",
        ],
      },
      {
        id: "aktarim",
        title: "6. Verilerin Aktarılması",
        content: [
          "Kişisel verileriniz; ödeme kuruluşları, rezervasyon sistem sağlayıcıları, hukuk ve mali müşavirlik hizmeti verenler ile yalnızca hizmetin gerektirdiği ölçüde ve gerekli güvenlik tedbirleri alınarak paylaşılabilir.",
          "Yurt dışına aktarım söz konusu olduğunda KVKK’nın 9. maddesine uygun hareket edilir.",
        ],
      },
      {
        id: "saklama",
        title: "7. Saklama Süreleri",
        content: [
          "Verileriniz, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen zamanaşımı süreleri kadar saklanır; sürenin sona ermesi halinde silinir, yok edilir veya anonim hale getirilir.",
        ],
      },
      {
        id: "haklar",
        title: "8. Haklarınız",
        content: ["KVKK’nın 11. maddesi kapsamında aşağıdaki haklara sahipsiniz:"],
        list: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
          "İşlenmişse buna ilişkin bilgi talep etme",
          "İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme",
          "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
          "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
          "KVKK’da öngörülen şartlarda silinmesini veya yok edilmesini isteme",
          "Otomatik sistemler vasıtasıyla analiz edilmesine itiraz etme",
          "Kanuna aykırı işlenmesi sebebiyle zararın giderilmesini talep etme",
        ],
      },
      {
        id: "basvuru",
        title: "9. Başvuru",
        content: [
          `Haklarınıza ilişkin taleplerinizi ${email} adresine veya yazılı olarak işletme adresimize iletebilirsiniz. Başvurular en geç otuz gün içinde sonuçlandırılır.`,
        ],
      },
    ],
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez Politikası",
    description:
      "Web sitemizde kullanılan çerez türleri ve tercihlerinizi nasıl yönetebileceğiniz.",
    lastUpdated: "1 Haziran 2026",
    sections: [
      {
        id: "cerez-nedir",
        title: "1. Çerez Nedir?",
        content: [
          "Çerezler, ziyaret ettiğiniz web siteleri tarafından cihazınıza kaydedilen küçük metin dosyalarıdır. Site işlevselliğinin sağlanması, performans ölçümü ve kullanıcı deneyiminin iyileştirilmesi amacıyla kullanılabilir.",
        ],
      },
      {
        id: "kullanim-amaci",
        title: "2. Çerezleri Kullanım Amaçlarımız",
        content: [`${company} web sitesinde çerezler aşağıdaki amaçlarla kullanılmaktadır:`],
        list: [
          "Oturum ve güvenlik yönetimi (zorunlu çerezler)",
          "Dil ve tercih ayarlarının hatırlanması",
          "Trafik ve sayfa performansının analiz edilmesi",
          "Rezervasyon hunisinin optimize edilmesi",
        ],
      },
      {
        id: "cerez-turleri",
        title: "3. Kullanılan Çerez Türleri",
        subsections: [
          {
            title: "Zorunlu Çerezler",
            content: [
              "Sitenin temel işlevlerinin çalışması için gereklidir; devre dışı bırakılamaz.",
            ],
          },
          {
            title: "Performans ve Analitik Çerezler",
            content: [
              "Ziyaretçi sayısı, sayfa görüntüleme ve hata oranlarını anonim veya pseudonim şekilde ölçmemize yardımcı olur.",
            ],
          },
          {
            title: "İşlevsel Çerezler",
            content: [
              "Form bilgileri, dil seçimi gibi tercihlerinizi hatırlayarak deneyiminizi kişiselleştirir.",
            ],
          },
          {
            title: "Pazarlama Çerezleri",
            content: [
              "Yalnızca açık rızanız halinde, ilgi alanlarınıza uygun içerik ve kampanya sunumu için kullanılır.",
            ],
          },
        ],
      },
      {
        id: "yonetim",
        title: "4. Çerez Tercihlerinizi Yönetme",
        content: [
          "Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz. Zorunlu çerezlerin kapatılması sitenin bazı bölümlerinin düzgün çalışmamasına neden olabilir.",
          "Chrome, Safari, Firefox ve Edge tarayıcılarının gizlilik ayarları menüsünden çerez tercihlerinizi güncelleyebilirsiniz.",
        ],
      },
      {
        id: "ucuncu-taraf",
        title: "5. Üçüncü Taraf Çerezleri",
        content: [
          "Analitik ve harita hizmetleri gibi üçüncü taraf sağlayıcılar kendi çerezlerini kullanabilir. Bu sağlayıcıların politikaları kendi web sitelerinde yayımlanmaktadır.",
        ],
      },
      {
        id: "guncelleme",
        title: "6. Politika Güncellemeleri",
        content: [
          "Bu politika gerektiğinde güncellenebilir. Güncel metin her zaman web sitemizde yayımlanır.",
          `Sorularınız için: ${email}`,
        ],
      },
    ],
  },
  {
    slug: "musteri-aydinlatma-metni",
    title: "Müşteri Aydınlatma Metni",
    description:
      "KVKK kapsamında misafir ve müşterilerimizin kişisel verilerinin işlenmesine ilişkin aydınlatma.",
    lastUpdated: "1 Haziran 2026",
    sections: [
      {
        id: "veri-sorumlusu",
        title: "Veri Sorumlusu",
        content: [
          `${company}, ${address} adresinde faaliyet göstermekte olup kişisel verileriniz veri sorumlusu sıfatıyla aşağıda açıklanan çerçevede işlenmektedir.`,
        ],
      },
      {
        id: "islenen-veriler",
        title: "İşlenen Kişisel Veriler",
        content: ["Konaklama ve hizmet süreçlerinde aşağıdaki veriler işlenebilir:"],
        list: [
          "Kimlik bilgileri (T.C. kimlik no / pasaport no — yasal zorunluluk halinde)",
          "İletişim bilgileri",
          "Rezervasyon ve oda bilgileri",
          "Ödeme ve fatura bilgileri",
          "Giriş-çıkış kayıtları ve güvenlik logları",
          "Özel talep ve sağlık durumuna ilişkin bilgiler (yalnızca hizmet sunumu için paylaştığınız ölçüde)",
        ],
      },
      {
        id: "toplama-yontemi",
        title: "Kişisel Verilerin Toplanma Yöntemi",
        content: [
          "Verileriniz; web sitesi ve çağrı merkezi üzerinden, resepsiyon kayıtları, sözleşmeler, e-posta yazışmaları, güvenlik sistemleri ve yasal mercilerden gelen bildirimler aracılığıyla otomatik veya otomatik olmayan yollarla toplanabilir.",
        ],
      },
      {
        id: "islenme-amaclari",
        title: "Kişisel Verilerin İşlenme Amaçları",
        content: [],
        list: [
          "Konaklama sözleşmesinin kurulması ve ifası",
          "Kimlik bildirim yükümlülüğünün yerine getirilmesi",
          "Fatura düzenlenmesi ve mali kayıtların tutulması",
          "Misafir memnuniyeti ve şikâyet yönetimi",
          "Tesis güvenliğinin sağlanması",
          "Kampanya ve bilgilendirme (onayınız dahilinde)",
        ],
      },
      {
        id: "aktarim",
        title: "Kişisel Verilerin Aktarılması",
        content: [
          "Verileriniz; Emniyet ve ilgili kamu kurumlarına yasal zorunluluk halinde, ödeme kuruluşlarına işlem güvenliği için, denetim firmalarına mevzuat gereği ve hizmet aldığımız IT/rezervasyon sağlayıcılarına veri işleyen sıfatıyla aktarılabilir.",
        ],
      },
      {
        id: "haklar",
        title: "İlgili Kişi Olarak Haklarınız",
        content: [
          "KVKK md. 11 kapsamındaki haklarınızı kullanmak için kimliğinizi tevsik edici belgelerle birlikte başvuruda bulunabilirsiniz.",
          `Başvuru kanalları: ${email} · ${phone} · ${address}`,
        ],
      },
    ],
  },
  {
    slug: "evcil-hayvan-politikasi",
    title: "Evcil Hayvan Politikası",
    description:
      "Tesisimizde evcil hayvan konaklamasına ilişkin kurallar ve ücretlendirme.",
    lastUpdated: "1 Haziran 2026",
    sections: [
      {
        id: "genel",
        title: "1. Genel İlkeler",
        content: [
          `${company}, evcil hayvan sahibi misafirlerimize kontrollü ve konforlu bir konaklama deneyimi sunmayı hedefler.`,
          "Evcil hayvan kabulü yalnızca belirlenmiş oda kategorilerinde ve önceden bildirim yapılması koşuluyla mümkündür.",
        ],
      },
      {
        id: "kabul-edilen",
        title: "2. Kabul Edilen Evcil Hayvanlar",
        content: ["Aşağıdaki koşullar sağlandığında evcil hayvan kabul edilir:"],
        list: [
          "Köpek ve kedi (maksimum 10 kg ağırlık — küçük ırklar veya taşıma çantası içinde)",
          "Güncel aşı kayıtları ve sağlık belgesi",
          "Resepsiyona giriş öncesi bildirim (en az 24 saat)",
          "Otel tarafından tahsis edilen veya onaylanan pet-friendly odalar",
        ],
      },
      {
        id: "kabul-edilmeyen",
        title: "3. Kabul Edilmeyen Durumlar",
        content: [],
        list: [
          "Tehlikeli ırklar ve yasal düzenlemelerle yasaklanan hayvanlar",
          "Restoran, spa, fitness ve kapalı yüzme alanlarına giriş",
          "Ortak alanlarda tasmadan arındırılmış gezdirme",
          "Uzun süreli veya gürültüye neden olan davranışlar",
        ],
      },
      {
        id: "kurallar",
        title: "4. Konaklama Kuralları",
        content: [],
        list: [
          "Evcil hayvan oda içinde veya uygun taşıma ekipmanında tutulmalıdır",
          "Oda temizliği ve hasar bedelleri misafire aittir",
          "Diğer misafirlerin huzurunu bozacak davranışlarda uyarı sonrası hizmet sonlandırılabilir",
          "Günlük ek ücret ve temizlik ücreti uygulanabilir (resepsiyondan bilgi alınız)",
        ],
      },
      {
        id: "sorumluluk",
        title: "5. Sorumluluk",
        content: [
          "Evcil hayvanın bakımı, beslenmesi ve tesis dışındaki faaliyetlerinden misafir sorumludur.",
          "Üçüncü kişilere veya otele verilen zararlardan misafir mali olarak sorumlu tutulur.",
        ],
      },
      {
        id: "iletisim",
        title: "6. Rezervasyon ve İletişim",
        content: [
          `Pet-friendly oda taleplerinizi rezervasyon sırasında veya ${email} / ${phone} üzerinden iletebilirsiniz.`,
        ],
      },
    ],
  },
  {
    slug: "mesafeli-satis-sozlesmesi",
    title: "Mesafeli Satış Sözleşmesi",
    description:
      "6502 sayılı Kanun kapsamında online konaklama rezervasyonlarına ilişkin sözleşme metni.",
    lastUpdated: "1 Haziran 2026",
    sections: [
      {
        id: "taraflar",
        title: "1. Taraflar",
        content: [
          `SATICI / HİZMET SAĞLAYICI: ${company}, ${address}, Tel: ${phone}, E-posta: ${email}`,
          "ALICI: Web sitesi veya yetkili kanallar üzerinden rezervasyon yapan gerçek veya tüzel kişi.",
        ],
      },
      {
        id: "konu",
        title: "2. Sözleşmenin Konusu",
        content: [
          "İşbu sözleşme, Alıcı’nın Satıcı’ya ait konaklama hizmetini mesafeli olarak (internet, telefon vb.) sipariş etmesine ilişkin tarafların hak ve yükümlülüklerini düzenler.",
          "Sipariş onayı ve ödeme teyidi ile sözleşme kurulmuş sayılır.",
        ],
      },
      {
        id: "hizmet",
        title: "3. Hizmet Bilgileri",
        content: [
          "Konaklama türü, tarih aralığı, oda kategorisi, kişi sayısı ve toplam bedel rezervasyon onayında belirtilen bilgilerden ibarettir.",
          "Görseller ve açıklamalar tanıtım amaçlıdır; nihai hizmet özellikleri onaylı rezervasyon belgesinde yer alır.",
        ],
      },
      {
        id: "odeme",
        title: "4. Ödeme ve Faturalama",
        content: [
          "Ödeme; kredi kartı, banka kartı veya Satıcı’nın kabul ettiği diğer yöntemlerle tahsil edilir.",
          "Fatura, Alıcı’nın bildirdiği bilgilere göre elektronik veya kağıt ortamda düzenlenir.",
          "Kampanya ve indirim koşulları ilgili dönemde yayımlanan kurallara tabidir.",
        ],
      },
      {
        id: "teslim",
        title: "5. Hizmetin İfası",
        content: [
          "Konaklama hizmeti, rezervasyonda belirtilen giriş tarihinde saat 14:00’ten itibaren (özel anlaşma varsa bu saat geçerlidir) başlar.",
          "Çıkış tarihinde saat 12:00’ye kadar odanın tahliye edilmesi gerekir.",
        ],
      },
      {
        id: "cayma",
        title: "6. Cayma Hakkı",
        content: [
          "Konaklama tarihine belirli süre kala yapılan iptallerde iade koşulları rezervasyon politikasına göre uygulanır.",
          "6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği’nde öngörülen istisnalar saklıdır; belirli dönemlerde (bayram, özel etkinlik vb.) cayma hakkı kısıtlanabilir — bu durum rezervasyon öncesi açıkça bildirilir.",
          "İptal talepleri yazılı olarak veya kayıtlı iletişim kanallarıyla iletilmelidir.",
        ],
      },
      {
        id: "uyusmazlik",
        title: "7. Uyuşmazlık Çözümü",
        content: [
          "Alıcı, Tüketici Hakem Heyetlerine ve Tüketici Mahkemelerine başvurabilir.",
          "Şikâyet ve talepler için öncelikle müşteri hizmetlerimizle iletişime geçilmesi önerilir.",
        ],
      },
      {
        id: "yururluk",
        title: "8. Yürürlük",
        content: [
          "Alıcı, rezervasyonu tamamlamakla işbu sözleşmenin tüm hükümlerini okuduğunu ve kabul ettiğini beyan eder.",
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return legalDocuments.find((doc) => doc.slug === slug);
}

export const footerLinks = legalDocuments.map((doc) => ({
  label: doc.title,
  href: `/yasal/${doc.slug}`,
}));
