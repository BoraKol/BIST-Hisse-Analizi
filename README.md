# 📊 BIST Hisse Analiz

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-blue?style=for-the-badge&logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.0_Flash-orange?style=for-the-badge&logo=google-gemini)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)

**BIST Hisse Analiz**, Borsa İstanbul yatırımcıları için geliştirilmiş, gerçek zamanlı piyasa verilerini teknik analiz algoritmaları ve Google Gemini 2.0 Flash yapay zeka modeliyle birleştiren profesyonel bir finansal analiz platformudur.

## ✨ Temel Özellikler

- 🚀 **Gerçek Zamanlı Veri:** Yahoo Finance API üzerinden BIST hisseleri için anlık fiyat ve istatistik takibi.
- 🤖 **Yapay Zeka Destekli Analiz:** Google Gemini 2.0 Flash motoru ile hisse bazlı kantitatif yorumlama ve strateji oluşturma.
- 📈 **İnaktif Teknik Göstergeler:** Hareketli ortalamalar, RSI ve diğer teknik metriklerin otomatik hesaplanması.
- 📰 **Sentiment Analizi:** KAP haberleri ve piyasa duyarlılığının anlık takibi.
- 📄 **Profesyonel Raporlama:** Tek tıkla PDF formatında detaylı teknik analiz raporu oluşturma.
- 💎 **Premium Arayüz:** Glassmorphism tasarımı, mesh gradyanlar ve modern grafiklerle üst düzey kullanıcı deneyimi.

---

## 🛠 Teknoloji Yığını

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS, Framer Motion
- **Grafik & Veri Görselleştirme:** Recharts
- **Yapay Zeka:** Google Generative AI (Gemini 2.0 Flash)
- **Veri Kaynakları:** Yahoo Finance (yahoo-finance2)
- **Analiz Kütüphaneleri:** TechnicalIndicators

---

## 🚀 Kurulum

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

1.  **Depoyu klonlayın:**
    ```bash
    git clone https://github.com/kullanici/bist-hisse-analiz.git
    cd bist-hisse-analiz
    ```

2.  **Bağımlılıkları yükleyin:**
    ```bash
    npm install
    ```

3.  **Ortam değişkenlerini (.env) yapılandırın:**
    Projenin kök dizininde bir `.env.local` dosyası oluşturun ve Gemini API anahtarınızı ekleyin:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Geliştirme sunucusunu başlatın:**
    ```bash
    npm run dev
    ```
    Tarayıcınızda `http://localhost:3000` adresine gidin.

---

## 📐 Mimari ve Prensipler

Bu proje, modern yazılım geliştirme standartlarına sadık kalınarak inşa edilmiştir:

- **SOLID & Clean Architecture:** Bileşenler ve iş mantığı (hooks/actions) net bir şekilde ayrılmıştır.
- **Modüler Tasarım:** Her UI elementi bağımsız birer bileşen olarak kurgulanmıştır.
- **Tip Güvenliği:** Tüm veri akışı TypeScript interfacetleri ile denetlenmektedir.

---

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Daha fazla bilgi için `LICENSE` dosyasına bakınız.

---
*Not: Bu uygulama yatırım tavsiyesi vermez. Yapay zeka tarafından üretilen raporlar bilgilendirme amaçlıdır.*
