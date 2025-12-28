# 🚀 JSON to SQL Generator

JSON verilerini saniyeler içinde SQL `CREATE TABLE` ve `INSERT` scriptlerine dönüştüren, tarayıcı tabanlı akıllı bir araçtır. **Next.js 14**, **TypeScript** ve **Tailwind CSS** ile geliştirilmiştir.

## ✨ Özellikler

- **⚡ Anında Dönüştürme:** JSON verinizi yapıştırın ve SQL scriptlerini anında alın.
- **🧠 Akıllı Tip Tahmini (Type Inference):** Verilerinizi analiz ederek en uygun SQL tipini (`INT`, `DECIMAL`, `BIT`, `DATETIME`, `NVARCHAR`) otomatik algılar.
- **🛡️ Null Güvenliği:** Boş (`null`) değerleri akıllıca yönetir ve kolonların `Nullable` olup olmayacağına karar verir.
- **🎨 Modern Arayüz:** **Tailwind CSS** ve **Shadcn UI** ile tasarlanmış temiz ve kullanıcı dostu arayüz.
- **🌗 Dark/Light Mod:** Göz yormayan tema seçenekleri.
- **🔒 İstemci Taraflı Çalışma:** Verileriniz asla sunucuya gönderilmez, tamamen tarayıcınızda işlenir. %100 gizlilik sağlar.
- **💾 Dışa Aktarma Seçenekleri:** Tek tıkla panoya kopyalama veya `.sql` dosyası olarak indirme imkanı.
- **📊 Veri Önizleme:** İşlenen JSON verilerini tablo formatında inceleyebilme.
- **📝 Kolon Analizi:** Algılanan şema yapısını ve veri tiplerini detaylı görüntüleme.

## 🛠️ Teknoloji Yığını (Tech Stack)

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Dil:** [TypeScript](https://www.typescriptlang.org/)
- **Stil:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Bileşenleri:** [Shadcn UI](https://ui.shadcn.com/)
- **İkonlar:** [Lucide React](https://lucide.dev/)

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin.

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Kurulum Adımları

1. **Repoyu klonlayın**
   ```bash
   git clone 
   cd json-sql-generator
   npm install
   npm run dev