// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let liste = listeyiOku();

// --- localStorage ---
function listeyiOku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(veri) ? veri.map(Number) : [];
  } catch {
    return [];
  }
}

function listeyiYaz() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function dugmeYazisi(id) {
  return liste.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = dugmeYazisi(ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Alan süzgeci ve aramayı birlikte uygular.
function suz() {
  const alan = $("#alan").value;
  const metin = $("#arama").value.trim().toLocaleLowerCase("tr");
  return ilanlar.filter((i) =>
    (alan === "" || i.alan === alan) &&
    (metin === "" ||
      i.pozisyon.toLocaleLowerCase("tr").includes(metin) ||
      i.firma.toLocaleLowerCase("tr").includes(metin))
  );
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Olay delegasyonu: tek dinleyici, tüm düğmeler.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;
  const id = Number(dugme.closest(".kart").dataset.id);
  liste = liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id];
  listeyiYaz();
  dugme.textContent = dugmeYazisi(id);
  sayaciGuncelle();
});

$("#alan").addEventListener("change", () => ciz(suz()));
$("#arama").addEventListener("input", () => ciz(suz()));

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    ciz(suz());
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
