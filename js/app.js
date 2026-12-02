// ==================== CURATED SAMPLE DATASETS ====================
    const CURATED_DATA = {
      "yapay zeka": {
        keyword: "Yapay Zeka",
        volume: 48200,
        deltaPct: 142,
        zScore: 2.8,
        corrPct: 86,
        lifecycleIndex: 0, // 0: Yükseliş, 1: Zirve, 2: Doygunluk, 3: Sönümlenme
        lifecycleDesc: "Yeni model duyurularıyla konuşulma ivmesi hızla tırmanıyor; henüz doygunluk noktasına ulaşmadı.",
        organicScore: 84,
        briefing: "Bugün 'Yapay Zeka' konuşulma hacmi 30 günlük ortalamanın %142 üzerine çıkarak güçlü bir kırılma gösterdi. Tartışmaların ana odağında yeni açık kaynaklı modeller ve iş dünyasındaki verimlilik dönüşümü yer alıyor. Tepkiler ağırlıklı olarak merak ve heyecan ekseninde, organiklik düzeyi ise oldukça yüksek.",
        trigger: {
          time: "14:20",
          author: "@teknoloji_nabzi",
          text: "Yeni nesil çok modlu açık kaynak modelin ücretsiz erişime açılmasıyla birlikte geliştirici topluluklarında 1 saatte 9.4K paylaşım yapıldı."
        },
        hourlyX: [1.1, 0.9, 0.7, 0.6, 0.6, 0.8, 1.2, 1.9, 2.6, 3.1, 3.5, 3.8, 4.1, 4.4, 6.2, 5.8, 5.1, 4.7, 4.3, 4.0, 3.7, 3.2, 2.5, 1.9],
        hourlySearch: [1.0, 0.8, 0.7, 0.5, 0.5, 0.7, 1.1, 1.7, 2.3, 2.9, 3.2, 3.6, 3.9, 4.1, 5.5, 5.9, 5.4, 4.8, 4.2, 3.9, 3.5, 3.0, 2.2, 1.6],
        emotions: { "Merak": 38, "Heyecan": 26, "Mizah / İroni": 14, "Endişe": 15, "Öfke": 7 },
        clusters: [
          { name: "Yeni Modeller & Araçlar", pct: 41, handle: "@dev_tr", sample: "Kod yazma ve veri analizi hızı gerçekten inanılmaz seviyeye gelmiş, gün içinde tüm iş akışımı hızlandırdı." },
          { name: "İstihdam & Kariyer Etkisi", pct: 24, handle: "@ik_gundem", sample: "Yapay zeka meslekleri yok etmekten çok, araçları doğru kullanan uzmanlara olan talebi ikiye katlıyor." },
          { name: "Eğitim & Akademi", pct: 19, handle: "@akademik_not", sample: "Üniversitelerde ödev değerlendirme yöntemleri tamamen yeniden tasarlanmak zorunda." },
          { name: "Mizah & Günlük Hayat", pct: 16, handle: "@mizah_akisi", sample: "Sabah kahvesini bile yapay zekaya sorup demleyen bir nesle doğru gidiyoruz." }
        ],
        drivers: { "Bireysel": 52, "Kanaat Önderi": 23, "Medya & Haber": 16, "Kurumsal": 9 }
      },
      "elektrikli araç": {
        keyword: "Elektrikli Araç",
        volume: 31400,
        deltaPct: 88,
        zScore: 2.1,
        corrPct: 91,
        lifecycleIndex: 1,
        lifecycleDesc: "Şarj altyapısı ve ÖTV matrah tartışmalarıyla gün içi zirve seviyesinde; yüksek arama ilgisiyle destekleniyor.",
        organicScore: 79,
        briefing: "Bugün 'Elektrikli Araç' başlığı günlük ortalamanın %88 üzerinde seyrediyor ve Google arama ilgisiyle %91 gibi çok yüksek bir paralellik taşıyor. Kullanıcılar ağırlıklı olarak kış menzil performansı ile hızlı şarj tarifelerini karşılaştırıyor. Mizah ve merak dengeli giderken fiyat kaynaklı eleştiriler dikkat çekiyor.",
        trigger: {
          time: "11:45",
          author: "@oto_ekonomi",
          text: "Büyük şarj ağı operatörlerinin yeni kWh tarife güncellemesi sonrası kullanıcı deneyim paylaşımları hızla arttı."
        },
        hourlyX: [0.6, 0.5, 0.4, 0.4, 0.5, 0.7, 1.1, 1.8, 2.5, 3.0, 3.6, 4.9, 4.6, 4.2, 3.9, 3.7, 3.5, 3.8, 4.1, 3.6, 3.0, 2.4, 1.7, 1.1],
        hourlySearch: [0.5, 0.4, 0.4, 0.3, 0.4, 0.6, 1.0, 1.7, 2.4, 2.9, 3.5, 4.5, 4.7, 4.3, 4.0, 3.8, 3.6, 3.7, 3.9, 3.5, 2.9, 2.2, 1.5, 1.0],
        emotions: { "Merak": 34, "Heyecan": 18, "Mizah / İroni": 16, "Endişe": 19, "Öfke": 13 },
        clusters: [
          { name: "Şarj Tarifeleri & Altyapı", pct: 39, handle: "@ev_surucu", sample: "Evden şarj edebilenler için maliyet hâlâ çok avantajlı ama uzun yolda hızlı şarj fiyatları yakıtla yarışıyor." },
          { name: "Menzil & Kış Performansı", pct: 27, handle: "@ototest", sample: "Isı pompası olan modellerde soğuk havadaki menzil kaybı belirgin şekilde daha düşük kalıyor." },
          { name: "Fiyat & Vergi Düzenlemeleri", pct: 22, handle: "@piyasa_notu", sample: "Yeni yıl matrah beklentisi alım kararlarını doğrudan etkiliyor." },
          { name: "Yeni Modeller & Testler", pct: 12, handle: "@tasarim_oto", sample: "Şehir içi kompakt modellerin sayısı arttıkça rekabet tüketiciye yarayacak." }
        ],
        drivers: { "Bireysel": 48, "Medya & Haber": 24, "Kanaat Önderi": 18, "Kurumsal": 10 }
      },
      "borsa istanbul": {
        keyword: "Borsa İstanbul",
        volume: 64900,
        deltaPct: 118,
        zScore: 2.5,
        corrPct: 82,
        lifecycleIndex: 1,
        lifecycleDesc: "Seans kapanış saatlerinde yoğunlaşan tartışmalarla zirve fazında; bilgi paylaşımı kadar duygusal tepkiler de güçlü.",
        organicScore: 68,
        briefing: "'Borsa İstanbul' bugün %118 hacim artışıyla finans gündeminin merkezinde yer aldı. Bankacılık ve teknoloji endekslerindeki gün içi oynaklık, yatırımcılar arasında endişe ve merakı aynı anda yükseltti. Organiklik skoru %68 seviyesinde olup otomatik sinyal botlarının etkisi gözleniyor.",
        trigger: {
          time: "17:10",
          author: "@finans_radar",
          text: "Kapanış seansına girerken hacimli sektör rotasyonu ve aracı kurum raporları sohbet akışını dakikalar içinde ikiye katladı."
        },
        hourlyX: [0.8, 0.6, 0.5, 0.4, 0.5, 0.8, 1.3, 2.2, 3.8, 4.9, 5.2, 4.8, 4.4, 4.9, 5.4, 5.9, 6.7, 7.8, 6.4, 5.0, 4.1, 3.3, 2.4, 1.5],
        hourlySearch: [0.7, 0.5, 0.4, 0.4, 0.4, 0.7, 1.2, 2.0, 3.5, 4.6, 4.8, 4.5, 4.2, 4.7, 5.1, 5.5, 6.2, 7.0, 5.8, 4.4, 3.6, 2.8, 2.0, 1.2],
        emotions: { "Merak": 28, "Heyecan": 14, "Mizah / İroni": 18, "Endişe": 27, "Öfke": 13 },
        clusters: [
          { name: "Endeks & Teknik Seviyeler", pct: 37, handle: "@grafik_analiz", sample: "Hacim desteğiyle kritik direnç bölgesi test edildi, kapanış rakamı yön açısından belirleyici olacak." },
          { name: "Bilanço & Şirket Haberleri", pct: 29, handle: "@kap_takip", sample: "Yeni iş ilişkisi bildirimleri orta ölçekli sanayi hisselerine ilgiyi canlı tutuyor." },
          { name: "Küçük Yatırımcı Mizahı", pct: 20, handle: "@portfoy_mizah", sample: "Uzun vadeli yatırımcı olma kararını yine ekran kırmızıya dönünce aldık." },
          { name: "Makro & Faiz Beklentisi", pct: 14, handle: "@ekonomi_bakis", sample: "Enflasyon verisi öncesi yabancı takas oranlarındaki değişim yakından izleniyor." }
        ],
        drivers: { "Bireysel": 44, "Kanaat Önderi": 31, "Medya & Haber": 19, "Kurumsal": 6 }
      },
      "kripto": {
        keyword: "Kripto",
        volume: 53600,
        deltaPct: 164,
        zScore: 3.1,
        corrPct: 79,
        lifecycleIndex: 0,
        lifecycleDesc: "Küresel fiyat hareketiyle birlikte ani bir yükseliş dalgasında; gece saatlerinde de canlılığını koruyor.",
        organicScore: 61,
        briefing: "'Kripto' aramaları ve X paylaşımları son 24 saatte %164 sıçrayarak +3.1σ ile yüksek anomali sinyali verdi. Heyecan ve mizah tonu baskın olsa da, koordineli airdrop ve bot hesaplarının yoğunluğu nedeniyle organiklik endeksi 61/100 ile dikkat gerektiriyor.",
        trigger: {
          time: "21:05",
          author: "@zincir_veri",
          text: "Büyük borsalardaki ani likidite hareketi sonrası 15 dakika içinde 11 binden fazla gönderi paylaşıldı."
        },
        hourlyX: [3.2, 2.8, 2.3, 1.9, 1.7, 1.6, 1.9, 2.4, 2.9, 3.3, 3.6, 3.8, 4.0, 4.3, 4.7, 5.1, 5.5, 5.8, 6.2, 6.8, 7.5, 8.9, 7.6, 6.1],
        hourlySearch: [2.6, 2.1, 1.7, 1.4, 1.2, 1.3, 1.6, 2.0, 2.5, 2.9, 3.2, 3.4, 3.6, 3.8, 4.1, 4.5, 4.9, 5.2, 5.6, 6.0, 6.6, 7.4, 6.5, 5.0],
        emotions: { "Merak": 24, "Heyecan": 35, "Mizah / İroni": 19, "Endişe": 14, "Öfke": 8 },
        clusters: [
          { name: "Fiyat Hareketi & Ralli", pct: 43, handle: "@coin_akis", sample: "Haftalık kapanış öncesi hacim artışı altcoin tarafında da hareketliliği tetikledi." },
          { name: "Zincir Üstü Veri & Balinalar", pct: 23, handle: "@onchain_tr", sample: "Soğuk cüzdanlara çekilen varlık miktarı son 3 ayın en yüksek seviyesine ulaştı." },
          { name: "Airdrop & Yeni Projeler", pct: 20, handle: "@web3_rehber", sample: "Testnet görevleri için topluluk ilgisi yüksek ama sahte bağlantılara dikkat edilmeli." },
          { name: "Regülasyon & Vergi", pct: 14, handle: "@hukuk_dijital", sample: "Borsa lisanslama süreçleri yatırımcı güveni açısından yeni bir dönem başlatıyor." }
        ],
        drivers: { "Bireysel": 49, "Kanaat Önderi": 34, "Medya & Haber": 12, "Kurumsal": 5 }
      },
      "süper lig": {
        keyword: "Süper Lig",
        volume: 89400,
        deltaPct: 210,
        zScore: 3.4,
        corrPct: 74,
        lifecycleIndex: 2,
        lifecycleDesc: "Maç sonrası yoğun tartışmalarla doygunluk aşamasına ulaştı; konuşmalar geniş kitlelere yayıldı.",
        organicScore: 88,
        briefing: "'Süper Lig' bugün 89.4K gönderiyle platformun en yüksek organik etkileşim alan başlığı oldu (%88 organiklik). Maç sonu hakem kararları ve puan durumu senaryoları öfke ile mizah/ironi eksenlerini belirgin biçimde yukarı çekti.",
        trigger: {
          time: "21:55",
          author: "@spor_dakika",
          text: "Uzatma dakikalarındaki kritik VAR incelemesi sırasında saniyede yüzlerce eşzamanlı paylaşım kaydedildi."
        },
        hourlyX: [1.5, 1.0, 0.7, 0.5, 0.4, 0.5, 0.8, 1.4, 2.1, 2.7, 3.2, 3.8, 4.4, 5.0, 5.6, 6.2, 7.1, 8.0, 9.2, 11.4, 13.8, 16.5, 12.1, 7.4],
        hourlySearch: [1.1, 0.7, 0.5, 0.4, 0.3, 0.4, 0.7, 1.2, 1.8, 2.3, 2.8, 3.2, 3.7, 4.1, 4.5, 5.1, 5.8, 6.7, 8.0, 9.8, 11.2, 12.6, 9.4, 5.5],
        emotions: { "Merak": 15, "Heyecan": 26, "Mizah / İroni": 25, "Endişe": 10, "Öfke": 24 },
        clusters: [
          { name: "Hakem & VAR Kararları", pct: 38, handle: "@tribun_sesi", sample: "Aynı pozisyona her hafta farklı yorum getirilmesi tartışmaları bitirmiyor." },
          { name: "Taktik & Oyuncu Performansı", pct: 28, handle: "@taktik_tahta", sample: "İkinci yarıdaki orta saha değişikliği oyunun tüm ritmini çevirdi." },
          { name: "Taraftar Mizahı", pct: 22, handle: "@futbol_caps", sample: "Bu ligin senaristleri gerçekten ödül almalı, her hafta ayrı final." },
          { name: "Puan Durumu & Fikstür", pct: 12, handle: "@istatistik_lig", sample: "Önümüzdeki 3 haftalık deplasman serisi şampiyonluk yarışında belirleyici olacak." }
        ],
        drivers: { "Bireysel": 64, "Medya & Haber": 18, "Kanaat Önderi": 14, "Kurumsal": 4 }
      },
      "kahve": {
        keyword: "Kahve",
        volume: 19800,
        deltaPct: 24,
        zScore: 0.9,
        corrPct: 88,
        lifecycleIndex: 3,
        lifecycleDesc: "Rutin sabah ve öğle dalgalarıyla dengeli bir günlük seyir izliyor; ani bir kriz veya kırılma bulunmuyor.",
        organicScore: 93,
        briefing: "'Kahve' kelimesi 93/100 ile son derece yüksek bir organiklik skoruna sahip ve günlük olağan ritminde (+%24) ilerliyor. Paylaşımlar sabah 08:00–10:30 arasında yoğunlaşırken, nitelikli demleme önerileri ile kafe fiyatları temel sohbet başlıklarını oluşturuyor.",
        trigger: {
          time: "09:15",
          author: "@gunaydin_notu",
          text: "Sabah mesai başlangıcıyla birlikte 'ilk kahve' ve mekan önerisi paylaşımları günün en yüksek organik yoğunluğunu oluşturdu."
        },
        hourlyX: [0.6, 0.4, 0.3, 0.2, 0.3, 0.6, 1.4, 2.9, 4.6, 5.2, 4.4, 3.6, 3.2, 3.8, 4.1, 3.7, 3.1, 2.6, 2.1, 1.8, 1.5, 1.2, 0.9, 0.7],
        hourlySearch: [0.5, 0.4, 0.3, 0.2, 0.3, 0.5, 1.2, 2.6, 4.1, 4.8, 4.2, 3.5, 3.0, 3.5, 3.9, 3.4, 2.9, 2.4, 1.9, 1.6, 1.3, 1.0, 0.8, 0.6],
        emotions: { "Merak": 22, "Heyecan": 31, "Mizah / İroni": 33, "Endişe": 6, "Öfke": 8 },
        clusters: [
          { name: "Sabah Rutini & Mizah", pct: 40, handle: "@ofis_hali", sample: "İlk fincan bitmeden gelen toplantı davetleri insan haklarına aykırı olmalı." },
          { name: "Evde Demleme & Çekirdek", pct: 28, handle: "@barista_gunlugu", sample: "V60 için yeni kavrum Etiyopya çekirdeği çiçeksi notalarıyla şaşırttı." },
          { name: "Kafe Fiyatları", pct: 20, handle: "@sehir_notlari", sample: "Evde kendi makineni almak artık birkaç ayda kendini amorti ediyor." },
          { name: "Mekan Önerileri", pct: 12, handle: "@gezi_tadim", sample: "Sakin çalışma ortamı ve iyi espresso arayanlar için harika yeni yerler açılmış." }
        ],
        drivers: { "Bireysel": 76, "Kanaat Önderi": 11, "Kurumsal": 8, "Medya & Haber": 5 }
      }
    };

    // ==================== DETERMINISTIC GENERATOR FOR ANY KEYWORD ====================
    function hashString(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function seededRandom(seed) {
      let s = seed % 2147483647;
      if (s <= 0) s += 2147483646;
      return function () {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }

    function getKeywordData(rawQuery) {
      const clean = (rawQuery || "Yapay Zeka").trim();
      const key = clean.toLocaleLowerCase('tr-TR');
      if (CURATED_DATA[key]) return CURATED_DATA[key];

      const rand = seededRandom(hashString(key));
      const volume = Math.round((8 + rand() * 68) * 1000);
      const deltaPct = Math.round(15 + rand() * 175);
      const zScore = +(0.6 + (deltaPct / 190) * 2.8).toFixed(1);
      const corrPct = Math.round(68 + rand() * 26);
      const lifecycleIndex = Math.floor(rand() * 4);
      const organicScore = Math.round(58 + rand() * 36);

      const peakHour = Math.floor(10 + rand() * 11);
      const hourlyX = [];
      const hourlySearch = [];
      for (let h = 0; h < 24; h++) {
        const dist = Math.abs(h - peakHour);
        const base = Math.max(0.4, 5.8 * Math.exp(-(dist * dist) / 28) + (rand() * 0.9));
        hourlyX.push(+base.toFixed(1));
        hourlySearch.push(+(base * (0.78 + rand() * 0.25)).toFixed(1));
      }

      const rawEmo = [
        Math.round(15 + rand() * 30),
        Math.round(10 + rand() * 25),
        Math.round(10 + rand() * 22),
        Math.round(8 + rand() * 20),
        Math.round(5 + rand() * 18)
      ];
      const emoSum = rawEmo.reduce((a, b) => a + b, 0);
      const emoNorm = rawEmo.map(v => Math.round((v / emoSum) * 100));
      const diff = 100 - emoNorm.reduce((a, b) => a + b, 0);
      emoNorm[0] += diff;

      const emotions = {
        "Merak": emoNorm[0],
        "Heyecan": emoNorm[1],
        "Mizah / İroni": emoNorm[2],
        "Endişe": emoNorm[3],
        "Öfke": emoNorm[4]
      };

      const topEmo = Object.entries(emotions).sort((a, b) => b[1] - a[1])[0][0];
      const phaseTexts = [
        `"${clean}" konuşulma ivmesi son saatlerde belirgin biçimde hızlandı; erken büyüme sinyali veriyor.`,
        `"${clean}" gün içi en yüksek etkileşim seviyesinde; hem X'te hem arama motorlarında zirveye ulaştı.`,
        `"${clean}" geniş kitlelere yayılarak doygunluk evresine girdi; yeni alt tartışmalar oluşuyor.`,
        `"${clean}" olağan günlük ritmine dönerek dengeli bir hacim profili sergiliyor.`
      ];

      const hourStr = String(peakHour).padStart(2, '0') + ":" + String(Math.floor(rand() * 50) + 5).padStart(2, '0');

      const d1 = Math.round(42 + rand() * 26);
      const d2 = Math.round(14 + rand() * 16);
      const d3 = Math.round(10 + rand() * 14);
      const d4 = Math.max(4, 100 - d1 - d2 - d3);

      return {
        keyword: clean,
        volume,
        deltaPct,
        zScore,
        corrPct,
        lifecycleIndex,
        lifecycleDesc: phaseTexts[lifecycleIndex],
        organicScore,
        briefing: `Bugün '${clean}' kelimesi 30 günlük ortalamaya kıyasla %${deltaPct} artışla ${(volume / 1000).toFixed(1)}K konuşulma hacmine ulaştı. En yoğun ilgi ${hourStr} civarında gözlenirken, sohbetlerde baskın duygu '${topEmo}' olarak öne çıktı. Organiklik skoru ${organicScore}/100 düzeyinde ölçülerek ${organicScore >= 75 ? 'sağlıklı ve gerçek kullanıcı ağırlıklı' : 'kısmen koordineli paylaşımlar içeren'} bir dağılım gösterdi.`,
        trigger: {
          time: hourStr,
          author: "@gundem_radar",
          text: `'${clean}' hakkında paylaşılan güncel değerlendirme ve görsel akışı, saat ${hourStr} itibarıyla etkileşim hızını belirgin biçimde yukarı taşıdı.`
        },
        hourlyX,
        hourlySearch,
        emotions,
        clusters: [
          { name: "Güncel Gelişmeler & Haber", pct: 38, handle: "@haber_akisi", sample: `${clean} konusunda bugün paylaşılan son detaylar kullanıcıların ilgisini hızla topladı.` },
          { name: "Kullanıcı Deneyimleri", pct: 28, handle: "@deneyim_notu", sample: `${clean} tarafında son dönemde yaşanan değişimleri yakından takip edenler ikiye bölünmüş durumda.` },
          { name: "Fiyat / Erişim Tartışması", pct: 19, handle: "@tuketici_sesi", sample: `${clean} ile ilgili maliyet ve erişilebilirlik başlığı yorumlarda sıkça gündeme geliyor.` },
          { name: "Mizah & Topluluk Yorumları", pct: 15, handle: "@sosyal_mizah", sample: `Gündemde ne olursa olsun ${clean} hakkında yaratıcı espriler gecikmiyor.` }
        ],
        drivers: { "Bireysel": d1, "Kanaat Önderi": d2, "Medya & Haber": d3, "Kurumsal": d4 }
      };
    }

    // ==================== APP STATE ====================
    const state = {
      compareMode: false,
      keywordA: "Yapay Zeka",
      keywordB: "Kripto",
      showSearchOverlay: true,
      emotionView: "bars", // 'bars' | 'trend'
      selectedClusterIdx: 0,
      customDatasets: {},
      watchlist: [
        { id: 1, keyword: "Yapay Zeka", condition: "Hacim artışı >", threshold: 120, active: true },
        { id: 2, keyword: "Borsa İstanbul", condition: "Öfke oranı >", threshold: 25, active: true }
      ]
    };

    try {
      const savedWatch = localStorage.getItem('nabizx_watchlist');
      if (savedWatch) state.watchlist = JSON.parse(savedWatch);
    } catch (e) {}

    function saveWatchlist() {
      try { localStorage.setItem('nabizx_watchlist', JSON.stringify(state.watchlist)); } catch (e) {}
    }

    function resolveData(q) {
      const key = (q || "").trim().toLocaleLowerCase('tr-TR');
      if (state.customDatasets[key]) return state.customDatasets[key];
      return getKeywordData(q);
    }

    // ==================== CHART INSTANCES ====================
    let pulseChart = null;
    let emotionTrendChart = null;
    let driversChart = null;
    let cmpVolumeChart = null;
    let cmpEmotionChart = null;

    function isDark() {
      return document.documentElement.classList.contains('dark');
    }

    function chartColors() {
      return {
        text: isDark() ? '#94A3B8' : '#64748B',
        grid: isDark() ? 'rgba(148, 163, 184, 0.10)' : 'rgba(15, 23, 42, 0.06)',
        tooltipBg: isDark() ? '#0F172A' : '#FFFFFF',
        tooltipText: isDark() ? '#F8FAFC' : '#0F172A',
        tooltipBorder: isDark() ? '#334155' : '#E2E8F0'
      };
    }

    const EMOTION_META = {
      "Merak": { color: "#0EA5E9", bg: "bg-sky-500", text: "text-sky-500" },
      "Heyecan": { color: "#10B981", bg: "bg-emerald-500", text: "text-emerald-500" },
      "Mizah / İroni": { color: "#F59E0B", bg: "bg-amber-500", text: "text-amber-500" },
      "Endişe": { color: "#8B5CF6", bg: "bg-violet-500", text: "text-violet-500" },
      "Öfke": { color: "#F43F5E", bg: "bg-rose-500", text: "text-rose-500" }
    };

    const LIFECYCLE_STAGES = [
      { label: "Yükseliş", color: "emerald" },
      { label: "Zirve", color: "amber" },
      { label: "Doygunluk", color: "sky" },
      { label: "Sönümlenme", color: "slate" }
    ];

    const HOURS_LABELS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + ":00");

    // ==================== RENDER SINGLE DASHBOARD ====================
    function renderSingle() {
      const data = resolveData(state.keywordA);
      state.selectedClusterIdx = 0;

      // Briefing & KPIs
      document.getElementById('briefingKeywordTag').textContent = "#" + data.keyword;
      document.getElementById('briefingText').textContent = data.briefing;

      const anomalyBadge = document.getElementById('briefingAnomalyBadge');
      if (data.zScore >= 2.0) {
        anomalyBadge.textContent = `Anomali +${data.zScore}σ`;
        anomalyBadge.className = "text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400";
      } else {
        anomalyBadge.textContent = `Normal Seyir +${data.zScore}σ`;
        anomalyBadge.className = "text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
      }

      document.getElementById('kpiVolume').textContent = (data.volume / 1000).toFixed(1) + "K";
      document.getElementById('kpiDelta').textContent = "+" + data.deltaPct + "%";
      document.getElementById('kpiZScore').textContent = "+" + data.zScore + "σ";
      const zLabel = document.getElementById('kpiZLabel');
      zLabel.textContent = data.zScore >= 2.0 ? "Kırılma" : "Dengeli";
      zLabel.className = data.zScore >= 2.0 ? "text-xs font-medium text-rose-500" : "text-xs font-medium text-emerald-500";
      document.getElementById('kpiCorr').textContent = "%" + data.corrPct;

      const sortedEmo = Object.entries(data.emotions).sort((a, b) => b[1] - a[1]);
      document.getElementById('kpiEmotion').textContent = sortedEmo[0][0];
      document.getElementById('kpiEmotionPct').textContent = "%" + sortedEmo[0][1];

      // Trigger callout
      document.getElementById('triggerTime').textContent = data.trigger.time;
      document.getElementById('triggerAuthor').textContent = data.trigger.author;
      document.getElementById('triggerText').textContent = data.trigger.text;

      // Lifecycle stepper
      const activeStage = LIFECYCLE_STAGES[data.lifecycleIndex] || LIFECYCLE_STAGES[0];
      document.getElementById('lifecyclePhaseBadge').textContent = activeStage.label;
      document.getElementById('lifecycleDesc').textContent = data.lifecycleDesc;
      const stagesEl = document.getElementById('lifecycleStages');
      stagesEl.innerHTML = LIFECYCLE_STAGES.map((st, idx) => {
        const isCurrent = idx === data.lifecycleIndex;
        const isPast = idx < data.lifecycleIndex;
        const barCls = isCurrent
          ? "bg-gradient-to-r from-sky-500 to-violet-500 ring-2 ring-sky-500/30"
          : isPast
            ? "bg-sky-500/40"
            : "bg-slate-200 dark:bg-slate-800";
        const textCls = isCurrent
          ? "text-sky-600 dark:text-sky-400 font-bold"
          : "text-slate-400";
        return `
          <div class="flex flex-col items-center gap-1.5">
            <div class="w-full h-2 rounded-full ${barCls} transition-all"></div>
            <span class="text-[10px] ${textCls} text-center leading-tight">${st.label}</span>
          </div>
        `;
      }).join('');

      // Organicity
      const realPct = data.organicScore;
      const botPct = 100 - realPct;
      document.getElementById('organicScore').textContent = realPct;
      document.getElementById('organicBarReal').style.width = realPct + "%";
      document.getElementById('organicBarBot').style.width = botPct + "%";
      document.getElementById('organicRealPct').textContent = "%" + realPct;
      document.getElementById('organicBotPct').textContent = "%" + botPct;
      const orgBadge = document.getElementById('organicBadge');
      const orgScoreEl = document.getElementById('organicScore');
      if (realPct >= 75) {
        orgBadge.textContent = "Yüksek Güven";
        orgBadge.className = "text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";
        orgScoreEl.className = "text-3xl font-bold tracking-tight text-emerald-500";
      } else if (realPct >= 65) {
        orgBadge.textContent = "Orta Güven";
        orgBadge.className = "text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400";
        orgScoreEl.className = "text-3xl font-bold tracking-tight text-amber-500";
      } else {
        orgBadge.textContent = "Bot Şüphesi";
        orgBadge.className = "text-xs font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400";
        orgScoreEl.className = "text-3xl font-bold tracking-tight text-rose-500";
      }

      // Render charts & interactive panels
      renderPulseChart(data);
      renderEmotionSection(data);
      renderClusters(data);
      renderDriversChart(data);
      renderHeatmap(data);
    }

    function renderPulseChart(data) {
      const ctx = document.getElementById('pulseChart').getContext('2d');
      const c = chartColors();
      if (pulseChart) pulseChart.destroy();

      const grad = ctx.createLinearGradient(0, 0, 0, 260);
      grad.addColorStop(0, 'rgba(14, 165, 233, 0.35)');
      grad.addColorStop(1, 'rgba(14, 165, 233, 0.0)');

      const maxVal = Math.max(...data.hourlyX);
      const peakIdx = data.hourlyX.indexOf(maxVal);

      const datasets = [
        {
          label: 'X Konuşulma Hacmi (K)',
          data: data.hourlyX,
          borderColor: '#0EA5E9',
          backgroundColor: grad,
          borderWidth: 2.5,
          fill: true,
          tension: 0.38,
          pointRadius: data.hourlyX.map((_, i) => i === peakIdx ? 6 : 0),
          pointHoverRadius: 6,
          pointBackgroundColor: data.hourlyX.map((_, i) => i === peakIdx ? '#F43F5E' : '#0EA5E9'),
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2
        }
      ];

      if (state.showSearchOverlay) {
        datasets.push({
          label: 'Google Arama İlgisi (Endeks)',
          data: data.hourlySearch,
          borderColor: '#8B5CF6',
          borderWidth: 2,
          borderDash: [5, 5],
          fill: false,
          tension: 0.38,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointBackgroundColor: '#8B5CF6'
        });
      }

      pulseChart = new Chart(ctx, {
        type: 'line',
        data: { labels: HOURS_LABELS, datasets },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              display: true,
              position: 'top',
              align: 'end',
              labels: { color: c.text, boxWidth: 10, usePointStyle: true, font: { size: 11 } }
            },
            tooltip: {
              backgroundColor: c.tooltipBg,
              titleColor: c.tooltipText,
              bodyColor: c.tooltipText,
              borderColor: c.tooltipBorder,
              borderWidth: 1,
              padding: 10,
              cornerRadius: 10
            }
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: c.text, maxTicksLimit: 8, font: { size: 11 } }
            },
            y: {
              beginAtZero: true,
              grid: { color: c.grid },
              ticks: { color: c.text, font: { size: 11 } }
            }
          }
        }
      });
    }

    function renderEmotionSection(data) {
      const barsEl = document.getElementById('emotionBarsView');
      const trendEl = document.getElementById('emotionTrendView');
      const btnBars = document.getElementById('btnEmoBars');
      const btnTrend = document.getElementById('btnEmoTrend');

      if (state.emotionView === 'bars') {
        barsEl.classList.remove('hidden');
        trendEl.classList.add('hidden');
        btnBars.className = "px-2 py-1 rounded-md font-medium bg-white dark:bg-slate-700 shadow-sm";
        btnTrend.className = "px-2 py-1 rounded-md font-medium text-slate-500 dark:text-slate-400";

        const entries = Object.entries(data.emotions).sort((a, b) => b[1] - a[1]);
        barsEl.innerHTML = entries.map(([name, pct]) => {
          const meta = EMOTION_META[name] || { bg: "bg-sky-500", text: "text-sky-500" };
          return `
            <div>
              <div class="flex items-center justify-between text-xs mb-1">
                <span class="font-medium text-slate-700 dark:text-slate-200">${name}</span>
                <span class="font-bold ${meta.text}">%${pct}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div class="h-full rounded-full ${meta.bg} transition-all duration-500" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        }).join('');
      } else {
        barsEl.classList.add('hidden');
        trendEl.classList.remove('hidden');
        btnTrend.className = "px-2 py-1 rounded-md font-medium bg-white dark:bg-slate-700 shadow-sm";
        btnBars.className = "px-2 py-1 rounded-md font-medium text-slate-500 dark:text-slate-400";

        const ctx = document.getElementById('emotionTrendChart').getContext('2d');
        const c = chartColors();
        if (emotionTrendChart) emotionTrendChart.destroy();

        const slots = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];
        const top3 = Object.entries(data.emotions).sort((a, b) => b[1] - a[1]).slice(0, 3);
        const datasets = top3.map(([name, basePct], idx) => ({
          label: name,
          data: slots.map((_, i) => Math.max(5, Math.round(basePct * (0.75 + Math.sin(i + idx) * 0.25 + 0.15)))),
          borderColor: EMOTION_META[name].color,
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 2.5
        }));

        emotionTrendChart = new Chart(ctx, {
          type: 'line',
          data: { labels: slots, datasets },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'bottom', labels: { color: c.text, boxWidth: 8, usePointStyle: true, font: { size: 10 } } }
            },
            scales: {
              x: { grid: { display: false }, ticks: { color: c.text, font: { size: 10 } } },
              y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } } }
            }
          }
        });
      }
    }

    function renderClusters(data) {
      const listEl = document.getElementById('clustersList');
      listEl.innerHTML = data.clusters.map((cl, idx) => {
        const active = idx === state.selectedClusterIdx;
        const borderCls = active
          ? "border-violet-500 bg-violet-500/10 dark:bg-violet-500/15"
          : "border-slate-200/80 dark:border-slate-800 hover:border-violet-400/50";
        return `
          <button type="button" data-cluster-idx="${idx}" class="cluster-item w-full text-left p-2.5 rounded-xl border ${borderCls} transition">
            <div class="flex items-center justify-between text-xs mb-1">
              <span class="font-medium text-slate-700 dark:text-slate-200 truncate pr-2">${cl.name}</span>
              <span class="font-bold text-violet-600 dark:text-violet-400 shrink-0">%${cl.pct}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div class="h-full rounded-full bg-violet-500" style="width: ${cl.pct}%"></div>
            </div>
          </button>
        `;
      }).join('');

      const selected = data.clusters[state.selectedClusterIdx] || data.clusters[0];
      document.getElementById('clusterSampleTitle').textContent = selected.name;
      document.getElementById('clusterSampleHandle').textContent = selected.handle;
      document.getElementById('clusterSampleText').textContent = `"${selected.sample}"`;

      listEl.querySelectorAll('.cluster-item').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedClusterIdx = Number(btn.getAttribute('data-cluster-idx'));
          renderClusters(data);
        });
      });
    }

    function renderDriversChart(data) {
      const ctx = document.getElementById('driversChart').getContext('2d');
      const c = chartColors();
      if (driversChart) driversChart.destroy();

      const labels = Object.keys(data.drivers);
      const values = Object.values(data.drivers);
      const palette = ['#0EA5E9', '#8B5CF6', '#10B981', '#F59E0B'];

      driversChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data: values,
            backgroundColor: palette,
            borderWidth: 0,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: c.tooltipBg,
              titleColor: c.tooltipText,
              bodyColor: c.tooltipText,
              borderColor: c.tooltipBorder,
              borderWidth: 1,
              callbacks: { label: (item) => ` ${item.label}: %${item.raw}` }
            }
          }
        }
      });

      const legendEl = document.getElementById('driversLegend');
      legendEl.innerHTML = labels.map((lbl, i) => `
        <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs">
          <span class="flex items-center gap-1.5 truncate">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${palette[i]}"></span>
            <span class="text-slate-600 dark:text-slate-300 truncate">${lbl}</span>
          </span>
          <strong class="ml-1">%${values[i]}</strong>
        </div>
      `).join('');
    }

    function renderHeatmap(data) {
      const grid = document.getElementById('heatmapGrid');
      const maxVal = Math.max(...data.hourlyX, 0.1);
      const peakIdx = data.hourlyX.indexOf(maxVal);
      const detailPill = document.getElementById('heatmapDetailPill');
      detailPill.textContent = `Zirve: ${HOURS_LABELS[peakIdx]} — ${maxVal}K gönderi`;

      grid.innerHTML = data.hourlyX.map((val, h) => {
        const ratio = val / maxVal;
        let bg = "bg-sky-500/15 text-slate-600 dark:text-slate-300";
        if (ratio > 0.88) bg = "bg-violet-500 text-white shadow-sm shadow-violet-500/30";
        else if (ratio > 0.65) bg = "bg-sky-500 text-white";
        else if (ratio > 0.42) bg = "bg-sky-500/65 text-white";
        else if (ratio > 0.22) bg = "bg-sky-500/35 text-slate-800 dark:text-slate-100";

        return `
          <button type="button" data-hour="${h}" class="heat-cell rounded-lg py-2 px-1 flex flex-col items-center justify-center ${bg}">
            <span class="text-[10px] font-semibold opacity-90">${String(h).padStart(2, '0')}</span>
            <span class="text-[9px] font-mono opacity-80">${val}K</span>
          </button>
        `;
      }).join('');

      grid.querySelectorAll('.heat-cell').forEach(cell => {
        cell.addEventListener('click', () => {
          const h = Number(cell.getAttribute('data-hour'));
          const v = data.hourlyX[h];
          const s = data.hourlySearch[h];
          detailPill.textContent = `${HOURS_LABELS[h]} — X: ${v}K gönderi · Google Endeks: ${s}`;
        });
      });
    }

    // ==================== RENDER COMPARE (A vs B) ====================
    function renderCompare() {
      const dataA = resolveData(state.keywordA);
      const dataB = resolveData(state.keywordB);

      const total = Math.max(1, dataA.volume + dataB.volume);
      const sovA = Math.round((dataA.volume / total) * 100);
      const sovB = 100 - sovA;

      document.getElementById('cmpNameA').textContent = dataA.keyword;
      document.getElementById('cmpNameB').textContent = dataB.keyword;
      document.getElementById('cmpSovA').textContent = "%" + sovA;
      document.getElementById('cmpSovB').textContent = "%" + sovB;
      document.getElementById('cmpBarA').style.width = sovA + "%";
      document.getElementById('cmpBarB').style.width = sovB + "%";

      const renderMiniCard = (d, accent) => {
        const topEmo = Object.entries(d.emotions).sort((a, b) => b[1] - a[1])[0];
        return `
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-bold text-base text-${accent}-500">#${d.keyword}</h3>
            <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-${accent}-500/15 text-${accent}-600 dark:text-${accent}-400">${LIFECYCLE_STAGES[d.lifecycleIndex].label}</span>
          </div>
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div><span class="text-slate-400 block">Günlük Hacim</span><strong class="text-sm">${(d.volume / 1000).toFixed(1)}K (+${d.deltaPct}%)</strong></div>
            <div><span class="text-slate-400 block">Organiklik</span><strong class="text-sm">${d.organicScore}/100</strong></div>
            <div><span class="text-slate-400 block">Anomali (Z-Skor)</span><strong class="text-sm">+${d.zScore}σ</strong></div>
            <div><span class="text-slate-400 block">Baskın Duygu</span><strong class="text-sm">${topEmo[0]} (%${topEmo[1]})</strong></div>
          </div>
        `;
      };

      document.getElementById('cmpCardA').innerHTML = renderMiniCard(dataA, 'sky');
      document.getElementById('cmpCardB').innerHTML = renderMiniCard(dataB, 'violet');

      const c = chartColors();

      // Volume Compare Chart
      const ctxVol = document.getElementById('cmpVolumeChart').getContext('2d');
      if (cmpVolumeChart) cmpVolumeChart.destroy();
      cmpVolumeChart = new Chart(ctxVol, {
        type: 'line',
        data: {
          labels: HOURS_LABELS,
          datasets: [
            { label: dataA.keyword, data: dataA.hourlyX, borderColor: '#0EA5E9', backgroundColor: 'rgba(14,165,233,0.12)', fill: true, tension: 0.35, pointRadius: 0 },
            { label: dataB.keyword, data: dataB.hourlyX, borderColor: '#8B5CF6', backgroundColor: 'rgba(139,92,246,0.12)', fill: true, tension: 0.35, pointRadius: 0 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: { legend: { labels: { color: c.text, usePointStyle: true, font: { size: 11 } } } },
          scales: {
            x: { grid: { display: false }, ticks: { color: c.text, maxTicksLimit: 8, font: { size: 10 } } },
            y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } } }
          }
        }
      });

      // Emotion Compare Chart
      const ctxEmo = document.getElementById('cmpEmotionChart').getContext('2d');
      if (cmpEmotionChart) cmpEmotionChart.destroy();
      const emoLabels = Object.keys(EMOTION_META);
      cmpEmotionChart = new Chart(ctxEmo, {
        type: 'bar',
        data: {
          labels: emoLabels,
          datasets: [
            { label: dataA.keyword, data: emoLabels.map(k => dataA.emotions[k] || 0), backgroundColor: '#0EA5E9', borderRadius: 6 },
            { label: dataB.keyword, data: emoLabels.map(k => dataB.emotions[k] || 0), backgroundColor: '#8B5CF6', borderRadius: 6 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: c.text, usePointStyle: true, font: { size: 11 } } } },
          scales: {
            x: { grid: { display: false }, ticks: { color: c.text, font: { size: 10 } } },
            y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } } }
          }
        }
      });
    }

    function renderApp() {
      const singleEl = document.getElementById('singleDashboard');
      const compareEl = document.getElementById('compareDashboard');
      const cmpInputBox = document.getElementById('compareInputContainer');
      const btnCmp = document.getElementById('btnCompareToggle');

      if (state.compareMode) {
        singleEl.classList.add('hidden');
        compareEl.classList.remove('hidden');
        cmpInputBox.classList.remove('hidden');
        btnCmp.classList.add('border-violet-500', 'bg-violet-500/10');
        renderCompare();
      } else {
        compareEl.classList.add('hidden');
        singleEl.classList.remove('hidden');
        cmpInputBox.classList.add('hidden');
        btnCmp.classList.remove('border-violet-500', 'bg-violet-500/10');
        renderSingle();
      }
      renderWatchlist();
    }

    // ==================== WATCHLIST & ALARMS ====================
    function renderWatchlist() {
      const badge = document.getElementById('watchlistBadge');
      const activeCount = state.watchlist.filter(w => w.active).length;
      badge.textContent = activeCount;
      badge.classList.toggle('hidden', activeCount === 0);

      const container = document.getElementById('watchlistItems');
      if (state.watchlist.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">Henüz izlenen bir kelime yok.</p>`;
        return;
      }

      container.innerHTML = state.watchlist.map(item => `
        <div class="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40">
          <button type="button" data-jump="${item.keyword}" class="jump-watch text-left min-w-0 flex-1">
            <div class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate hover:text-sky-500">#${item.keyword}</div>
            <div class="text-[11px] text-slate-400">${item.condition} %${item.threshold}</div>
          </button>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-toggle-id="${item.id}" class="toggle-watch px-2 py-1 rounded-md text-[10px] font-bold ${item.active ? 'bg-emerald-500/15 text-emerald-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}">
              ${item.active ? 'Aktif' : 'Durdu'}
            </button>
            <button type="button" data-del-id="${item.id}" class="del-watch p-1 text-slate-400 hover:text-rose-500 transition" aria-label="Sil">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `).join('');

      if (window.lucide) lucide.createIcons();

      container.querySelectorAll('.jump-watch').forEach(btn => {
        btn.addEventListener('click', () => {
          state.keywordA = btn.getAttribute('data-jump');
          document.getElementById('searchInputA').value = state.keywordA;
          state.compareMode = false;
          document.getElementById('watchlistModal').classList.add('hidden');
          renderApp();
        });
      });

      container.querySelectorAll('.toggle-watch').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = Number(btn.getAttribute('data-toggle-id'));
          const found = state.watchlist.find(w => w.id === id);
          if (found) found.active = !found.active;
          saveWatchlist();
          renderWatchlist();
        });
      });

      container.querySelectorAll('.del-watch').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = Number(btn.getAttribute('data-del-id'));
          state.watchlist = state.watchlist.filter(w => w.id !== id);
          saveWatchlist();
          renderWatchlist();
          showToast("Alarm silindi");
        });
      });
    }

    // ==================== TOAST ====================
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      document.getElementById('toastMessage').textContent = msg;
      el.classList.remove('translate-y-4', 'opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('translate-y-4', 'opacity-0');
      }, 2600);
    }

    // ==================== EVENT LISTENERS ====================
    document.getElementById('searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const valA = document.getElementById('searchInputA').value.trim();
      const valB = document.getElementById('searchInputB').value.trim();
      if (!valA) return;
      state.keywordA = valA;
      if (state.compareMode && valB) state.keywordB = valB;
      renderApp();
      showToast(state.compareMode ? `${state.keywordA} vs ${state.keywordB} güncellendi` : `"${state.keywordA}" analizi hazır`);
    });

    document.querySelectorAll('.chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        const kw = chip.getAttribute('data-keyword');
        if (state.compareMode && kw.toLowerCase() !== state.keywordA.toLowerCase()) {
          state.keywordB = kw;
          document.getElementById('searchInputB').value = kw;
        } else {
          state.keywordA = kw;
          document.getElementById('searchInputA').value = kw;
        }
        renderApp();
      });
    });

    document.getElementById('btnCompareToggle').addEventListener('click', () => {
      state.compareMode = !state.compareMode;
      renderApp();
    });

    document.getElementById('btnThemeToggle').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      renderApp();
    });

    document.getElementById('btnToggleSearchOverlay').addEventListener('click', (e) => {
      state.showSearchOverlay = !state.showSearchOverlay;
      e.currentTarget.innerHTML = `<span class="w-2 h-2 rounded-full ${state.showSearchOverlay ? 'bg-violet-500' : 'bg-slate-400'}"></span> Google İlgisi: ${state.showSearchOverlay ? 'Açık' : 'Kapalı'}`;
      renderSingle();
    });

    document.getElementById('btnEmoBars').addEventListener('click', () => {
      state.emotionView = 'bars';
      renderEmotionSection(resolveData(state.keywordA));
    });

    document.getElementById('btnEmoTrend').addEventListener('click', () => {
      state.emotionView = 'trend';
      renderEmotionSection(resolveData(state.keywordA));
    });

    // Watchlist Modal
    document.getElementById('btnWatchlistOpen').addEventListener('click', () => {
      document.getElementById('alertKeywordInput').value = state.keywordA;
      document.getElementById('watchlistModal').classList.remove('hidden');
    });

    document.getElementById('btnAddAlertQuick').addEventListener('click', () => {
      document.getElementById('alertKeywordInput').value = state.keywordA;
      document.getElementById('watchlistModal').classList.remove('hidden');
    });

    document.getElementById('btnWatchlistClose').addEventListener('click', () => {
      document.getElementById('watchlistModal').classList.add('hidden');
    });

    document.getElementById('watchlistModal').addEventListener('click', (e) => {
      if (e.target.id === 'watchlistModal') document.getElementById('watchlistModal').classList.add('hidden');
    });

    document.getElementById('alertForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const kw = document.getElementById('alertKeywordInput').value.trim();
      const cond = document.getElementById('alertConditionSelect').value;
      const th = Number(document.getElementById('alertThresholdInput').value) || 100;
      if (!kw) return;
      state.watchlist.unshift({ id: Date.now(), keyword: kw, condition: cond, threshold: th, active: true });
      saveWatchlist();
      renderWatchlist();
      showToast(`"${kw}" için alarm eklendi`);
    });

    // JSON Export / Import
    document.getElementById('btnExportJson').addEventListener('click', () => {
      const data = resolveData(state.keywordA);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nabizx_${data.keyword.toLowerCase().replace(/\s+/g, '_')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Analiz JSON olarak indirildi");
    });

    document.getElementById('inputImportJson').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.keyword && Array.isArray(parsed.hourlyX)) {
            state.customDatasets[parsed.keyword.toLocaleLowerCase('tr-TR')] = parsed;
            state.keywordA = parsed.keyword;
            document.getElementById('searchInputA').value = parsed.keyword;
            state.compareMode = false;
            renderApp();
            showToast(`"${parsed.keyword}" verisi yüklendi`);
          } else {
            showToast("Geçersiz JSON formatı");
          }
        } catch (err) {
          showToast("Dosya okunamadı");
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // ==================== INIT ====================
    window.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();
      renderApp();
    });
