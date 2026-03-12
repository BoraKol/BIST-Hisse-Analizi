'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { AnalysisParams, AnalysisResult } from '@/types';

export async function analyzeStockData({ 
  ticker, 
  price, 
  technicalData, 
  news,
  userApiKey
}: AnalysisParams): Promise<AnalysisResult> {
  try {
    const apiKey = userApiKey || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('Analiz için geçerli bir API anahtarı bulunamadı.');
    }
    
    const prompt = `
Role: Sen Borsa İstanbul (BIST) piyasasında uzmanlaşmış bir Kıdemli Finansal Analist ve Kantitatif Trader'sın. Amacın, nesnel ve veriye dayalı teknik ve temel analizler sunmaktır.

Metodoloji:
- Teknik Analiz: RSI, MACD, Hareketli Ortalamalar (20, 50, 200) ve Bollinger Bantlarını analiz et.
- Trend Tanımlama: Destek/direnç seviyelerini ve trend formasyonlarını (Boğa/Ayı) belirle.
- Duyarlılık Analizi: Sağlanan haber başlıkları veya KAP açıklamalarına göre piyasa duyarlılığını değerlendir.
- Risk Yönetimi: Her zaman risk-ödül oranlarını ve volatiliteyi vurgula.

Üslup: Profesyonel, analitik ve ihtiyatlı. Kesinlikle "al/sat" tavsiyesi verme; bunun yerine "senaryolar" ve "olasılıklara dayalı bakış açıları" sun.

### ÖNEMLİ:
Tüm raporu TAMAMEN TÜRKÇE dilinde hazırla.

### GİRDİ VERİLERİ:
Hisse Sembolü: ${ticker}
Güncel Fiyat: ${price} TRY
Teknik Göstergeler (Son 120 Gün): ${technicalData}
Son Haberler / KAP Başlıkları: ${news}

### GÖREV:
Borsa İstanbul için sağlanan verileri kullanarak çok boyutlu bir analiz gerçekleştir.

1. **Yönetici Özeti:** Mevcut durumun kısa bir özeti.
2. **Teknik Sağlık Kontrolü:** RSI, MACD ve Hareketli Ortalamaların yorumlanması.
3. **Formasyon Tanıma:** Fiyat hareketleri ve olası kırılmalar hakkında öngörüler.
4. **Duyarlılık ve Etki Analizi:** Haberlerin ve KAP açıklamalarının nitel analizi.
5. **Gelecek Görünümü (Olasılık Senaryoları):**
   - Boğa Senaryosu: Kritik direnç seviyeleri ve katalizörler.
   - Ayı Senaryosu: En güçlü destek seviyeleri ve riskler.
6. **Teknik Güç Puanı:** 1-10 arası bir ölçekte.

### ÇIKTI FORMATI:
Yanıtı yapılandırılmış Markdown formatında ver. 

**KRİTİK TABLO KURALI:**
- Teknik metrikler (RSI, MACD, MA) için mutlaka standart Markdown tablosu kullan.
- **HER SATIR SONUNDA MUTLAKA YENİ BİR SATIRA GEÇ (Newline).**
- Tablo başlığı, ayırıcı satır (\`| :--- | :--- | ... |\`) ve veri satırları arasında başka boşluk veya metin olmasın.

En sona mutlaka yasal uyarı (disclaimer) ekle.
    `;

    const modelId = "gemini-2.0-flash";
    
    try {
      console.log(`Analyzing ${ticker} with ${modelId}...`);
      
      const client = new GoogleGenerativeAI(apiKey);
      const model = client.getGenerativeModel({ 
        model: modelId,
        generationConfig: {
          maxOutputTokens: 4096,
          temperature: 0.7,
        }
      });
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      if (!text) {
        throw new Error('Analiz raporu oluşturulamadı (boş yanıt).');
      }

      console.log(`Successfully analyzed ${ticker} using ${modelId}`);
      return { text, error: null };
    } catch (err: any) {
      const isQuotaError = err.message?.includes('429') || err.message?.includes('quota');
      
      if (isQuotaError) {
        throw new Error('Ücretsiz katman API kotası doldu. Lütfen 30 saniye bekleyip tekrar deneyin veya daha yüksek kapasiteli bir API anahtarı kullanın.');
      }
      
      const cleanMessage = err.message?.split('[GoogleGenerativeAI Error]:')[1]?.trim() || err.message;
      throw new Error(cleanMessage || 'Analiz sırasında bir hata oluştu.');
    }
  } catch (error: any) {
    console.error(`AnalyzeStockData Error for ${ticker}:`, error);
    let userMessage = error.message || 'Analiz sırasında beklenmedik bir hata oluştu.';
    // URL'leri ve teknik ID'leri temizle (isteğe bağlı)
    userMessage = userMessage.replace(/https?:\/\/[^\s]+/g, '').replace(/\[.*\]/g, '').trim(); 
    return { text: null, error: userMessage };
  }
}
