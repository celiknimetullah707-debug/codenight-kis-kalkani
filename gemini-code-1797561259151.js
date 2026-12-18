export function normalizeSaat(saat) {
  if (typeof saat === "number" && Number.isInteger(saat) && saat >= 0 && saat <= 23) {
    return String(saat).padStart(2, "0");
  }
  if (typeof saat === "string") {
    const match = /^([01]?\d|2[0-3])(?::[0-5]\d)?$/.exec(saat.trim());
    if (match) return match[1].padStart(2, "0");
  }
  throw new Error(`Geçersiz saat değeri: ${saat}`);
}

export function puanlaYolTipi(yolTipi) {
  switch (String(yolTipi).toLowerCase()) {
    case "asfalt": return 0;
    case "stabilize": return 1;
    case "toprak": return 2;
    default: throw new Error(`Bilinmeyen yol tipi: ${yolTipi}`);
  }
}

export function puanlaKar(karCm) {
  const v = Number(karCm ?? 0);
  if (v >= 50) return 3;
  if (v >= 30) return 2;
  if (v >= 10) return 1;
  return 0;
}

export function puanlaRuzgar(ruzgarKmh) {
  const v = Number(ruzgarKmh ?? 0);
  if (v >= 60) return 2;
  if (v >= 40) return 1;
  return 0;
}

export function puanlaRakim(rakimM) {
  return Number(rakimM ?? 0) >= 1800 ? 1 : 0;
}

export function puanlaBuzlanma(sicaklikC) {
  return Number(sicaklikC ?? 0) <= -10 ? 1 : 0;
}

export function skorToDurum(puan) {
  if (puan >= 5) return "kapali";
  if (puan >= 3) return "riskli";
  return "acik";
}

export function manuelDurumUygula(hesaplananDurum, manuelDurum) {
  const manuel = manuelDurum ? String(manuelDurum).toLowerCase() : null;
  if (manuel === "kapali") return "kapali";
  if (manuel === "riskli") return hesaplananDurum === "acik" ? "riskli" : hesaplananDurum;
  return hesaplananDurum;
}

export function hesaplaYolRiski(yol, havaKaydi) {
  if (!havaKaydi) {
    throw new Error(`Hava kaydı bulunamadı (yol id: ${yol.id}, bölge: ${yol.hava_bolgesi})`);
  }
  const detay = {
    yol_tipi: puanlaYolTipi(yol.yol_tipi),
    kar: puanlaKar(havaKaydi.kar_cm),
    ruzgar: puanlaRuzgar(havaKaydi.ruzgar_kmh),
    rakim: puanlaRakim(yol.en_yuksek_rakim_m),
    buzlanma: puanlaBuzlanma(havaKaydi.sicaklik_c),
  };
  const puan = detay.yol_tipi + detay.kar + detay.ruzgar + detay.rakim + detay.buzlanma;
  const hamDurum = skorToDurum(puan);
  const durum = manuelDurumUygula(hamDurum, yol.manuel_durum);
  return {
    yol_id: yol.id,
    hava_bolgesi: yol.hava_bolgesi,
    puan,
    ham_durum: hamDurum,
    durum,
    manuel_durum: yol.manuel_durum ?? null,
    detay,
  };
}

export function tumYolRiskleriniHesapla(yollar, havaVerisi, saat) {
  const saatKey = normalizeSaat(saat);
  return yollar.map((yol) => {
    const kayit = havaVerisi?.[yol.hava_bolgesi]?.[saatKey];
    return { ...yol, saat: saatKey, risk: hesaplaYolRiski(yol, kayit) };
  });
}