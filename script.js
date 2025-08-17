
const perros = [
    { nombre: "Labrador Retriever", peso: "25–36 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Bulldog Francés", peso: "8–14 kg", tamaño: "Pequeño", edad: "10–12 años" },
    { nombre: "Golden Retriever", peso: "25–34 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Pastor Alemán", peso: "30–40 kg", tamaño: "Grande", edad: "9–13 años" },
    { nombre: "Beagle", peso: "9–11 kg", tamaño: "Pequeño-Mediano", edad: "12–15 años" },
    { nombre: "Chihuahua", peso: "1–3 kg", tamaño: "Pequeño", edad: "14–16 años" },
    { nombre: "Bulldog Inglés", peso: "18–23 kg", tamaño: "Mediano", edad: "8–10 años" },
    { nombre: "Poodle (Caniche)", peso: "3–24 kg", tamaño: "Pequeño a Grande", edad: "12–15 años" },
    { nombre: "Boxer", peso: "25–32 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Dóberman", peso: "27–40 kg", tamaño: "Grande", edad: "10–13 años" },
    { nombre: "Corgi (Pembroke)", peso: "10–12 kg", tamaño: "Pequeño", edad: "12–13 años" },
    { nombre: "Rottweiler", peso: "35–60 kg", tamaño: "Grande", edad: "8–10 años" },
    { nombre: "Schnauzer Miniatura", peso: "5–7 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Border Collie", peso: "14–20 kg", tamaño: "Mediano", edad: "12–15 años" },
    { nombre: "Shih Tzu", peso: "4–7 kg", tamaño: "Pequeño", edad: "10–16 años" },
    { nombre: "Pug (Carlino)", peso: "6–8 kg", tamaño: "Pequeño", edad: "13–15 años" },
    { nombre: "Akita Inu", peso: "32–45 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Perro sin pelo del Perú", peso: "4–10 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Collie de Pelo Largo", peso: "20–30 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Dálmata", peso: "24–32 kg", tamaño: "Grande", edad: "10–13 años" },
    { nombre: "Cane Corso", peso: "40–50 kg", tamaño: "Grande", edad: "9–12 años" },
    { nombre: "Gran Danés", peso: "45–90 kg", tamaño: "Gigante", edad: "7–10 años" },
    { nombre: "Pastor Belga Malinois", peso: "25–30 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Shetland Sheepdog", peso: "6–12 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Basset Hound", peso: "23–29 kg", tamaño: "Mediano", edad: "10–12 años" },
    { nombre: "Dogue de Burdeos", peso: "54–65 kg", tamaño: "Grande", edad: "5–8 años" },
    { nombre: "Shar Pei", peso: "18–25 kg", tamaño: "Mediano", edad: "9–11 años" },
    { nombre: "Bull Terrier", peso: "20–30 kg", tamaño: "Mediano", edad: "10–14 años" },
    { nombre: "Bichón Maltés", peso: "3–4 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Labradoodle", peso: "23–30 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Maltipoo", peso: "3–5 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Keeshond", peso: "30–40 kg", tamaño: "Grande", edad: "12–15 años" },
    { nombre: "Komondor", peso: "40–60 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Azawakh", peso: "15–25 kg", tamaño: "Mediano", edad: "10–12 años" },
    { nombre: "Xoloitzcuintle", peso: "4–14 kg", tamaño: "Pequeño a Mediano", edad: "12–15 años" },
    { nombre: "Mudi", peso: "9–20 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Lundehund Noruego", peso: "5–10 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Pastor Australiano", peso: "14–20 kg", tamaño: "Mediano", edad: "12–15 años" },
    { nombre: "Kelpie Australiano", peso: "14–20 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Husky Siberiano", peso: "16–23 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Corgi Cardigan", peso: "11–17 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Salchicha (Teckel)", peso: "5–9 kg", tamaño: "Pequeño", edad: "12–16 años" },
    { nombre: "Yorkshire Terrier", peso: "2–3 kg", tamaño: "Pequeño", edad: "13–16 años" },
    { nombre: "Pomerania", peso: "1–3 kg", tamaño: "Pequeño", edad: "12–16 años" },
    { nombre: "Terranova", peso: "45–68 kg", tamaño: "Grande", edad: "8–10 años" },
    { nombre: "Setter Irlandés", peso: "25–30 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Grifón de Bruselas", peso: "3–5 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Papillón", peso: "3–5 kg", tamaño: "Pequeño", edad: "14–16 años" },
    { nombre: "Russian Tsvetnaya Bolonka", peso: "3–6 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Berger Picard", peso: "20–30 kg", tamaño: "Mediano", edad: "10–12 años" },
    { nombre: "Bloodhound", peso: "36–50 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Briard", peso: "25–30 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Chinook", peso: "23–29 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Pastor de Maremma y de los Abruzos", peso: "32–40 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Bull Terrier Miniatura", peso: "5–10 kg", tamaño: "Pequeño", edad: "11–14 años" },
    { nombre: "Dandie Dinmont Terrier", peso: "8–11 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Cocker Spaniel", peso: "11–14 kg", tamaño: "Mediano", edad: "10–14 años" },
    { nombre: "Bichón Frisé", peso: "5–8 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Setter Inglés", peso: "25–31 kg", tamaño: "Grande", edad: "12–15 años" },
    { nombre: "Mastín Napolitano", peso: "50–70 kg", tamaño: "Gigante", edad: "7–9 años" },
    { nombre: "Pastor Croata", peso: "25–35 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Akita Americano", peso: "45–59 kg", tamaño: "Grande", edad: "10–14 años" },
    { nombre: "Cane Corso Italiano", peso: "40–50 kg", tamaño: "Grande", edad: "9–12 años" },
    { nombre: "Dogo Argentino", peso: "40–45 kg", tamaño: "Grande", edad: "9–12 años" },
    { nombre: "Pastor Lapón de Suecia", peso: "20–25 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Labradoodle Hipoalergénico", peso: "20–25 kg", tamaño: "Mediano", edad: "10–14 años" },
    { nombre: "Whippet", peso: "11–18 kg", tamaño: "Mediano", edad: "12–15 años" },
    { nombre: "Saluki", peso: "14–25 kg", tamaño: "Grande", edad: "10–13 años" },
    { nombre: "Basset Artesiano Normando", peso: "28–35 kg", tamaño: "Mediano", edad: "10–12 años" },
    { nombre: "Jack Russell Terrier", peso: "6–8 kg", tamaño: "Pequeño", edad: "13–16 años" },
    { nombre: "Gran Boyero Suizo", peso: "45–60 kg", tamaño: "Grande", edad: "7–10 años" },
    { nombre: "Airedale Terrier", peso: "22–27 kg", tamaño: "Grande", edad: "12–15 años" },
    { nombre: "Lebrel Afgano", peso: "23–27 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Terrier Escocés", peso: "8–9 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Samoyedo", peso: "20–30 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Alaskan Malamute", peso: "34–43 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Pointer Inglés", peso: "20–30 kg", tamaño: "Grande", edad: "12–15 años" },
    { nombre: "Fox Terrier", peso: "7–9 kg", tamaño: "Pequeño-Mediano", edad: "13–15 años" },
    { nombre: "Weimaraner", peso: "25–40 kg", tamaño: "Grande", edad: "10–12 años" },
    { nombre: "Chow Chow", peso: "20–32 kg", tamaño: "Mediano-Grande", edad: "9–12 años" },
    { nombre: "Shiba Inu", peso: "8–11 kg", tamaño: "Pequeño-Mediano", edad: "12–15 años" },
    { nombre: "Cavalier King Charles Spaniel", peso: "5–8 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "West Highland White Terrier", peso: "7–10 kg", tamaño: "Pequeño", edad: "12–16 años" },
    { nombre: "Galgo Español", peso: "20–30 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Fila Brasileño", peso: "40–50 kg", tamaño: "Grande", edad: "9–11 años" },
    { nombre: "Perro de Agua Español", peso: "14–22 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Perro de Montaña de los Pirineos", peso: "45–60 kg", tamaño: "Gigante", edad: "10–12 años" },
    { nombre: "Spitz Finlandés", peso: "12–15 kg", tamaño: "Mediano", edad: "12–14 años" },
    { nombre: "Kerry Blue Terrier", peso: "15–18 kg", tamaño: "Mediano", edad: "12–15 años" },
    { nombre: "Skye Terrier", peso: "12–14 kg", tamaño: "Pequeño-Mediano", edad: "12–14 años" },
    { nombre: "Sealyham Terrier", peso: "8–10 kg", tamaño: "Pequeño", edad: "12–14 años" },
    { nombre: "Pastor de Anatolia", peso: "40–65 kg", tamaño: "Gigante", edad: "11–13 años" },
    { nombre: "Retriever de Chesapeake Bay", peso: "25–36 kg", tamaño: "Grande", edad: "10–13 años" },
    { nombre: "Spaniel Tibetano", peso: "4–7 kg", tamaño: "Pequeño", edad: "12–15 años" },
    { nombre: "Terrier Galés", peso: "9–10 kg", tamaño: "Pequeño-Mediano", edad: "12–15 años" },
    { nombre: "Samoyedo", peso: "20–30 kg", tamaño: "Grande", edad: "12–14 años" },
    { nombre: "Fox Terrier", peso: "7–9 kg", tamaño: "Pequeño-Mediano", edad: "12–15 años" },
    { nombre: "Pointer Inglés", peso: "20–30 kg", tamaño: "Grande", edad: "12–15 años" },
    { nombre: "Galgo Español", peso: "20–30 kg", tamaño: "Grande", edad: "10–13 años" },
    { nombre: "Pastor Caucásico", peso: "45–70 kg", tamaño: "Gigante", edad: "10–12 años" }
  ];
  
  
  
  const itemsPorPagina = 10;
  let paginaActual = 1;
  
  function renderLista() {
    const inicio = (paginaActual - 1) * itemsPorPagina;
    const fin = inicio + itemsPorPagina;
    const itemsPagina = perros.slice(inicio, fin);
  
    const listDiv = document.getElementById("list");
    listDiv.innerHTML = itemsPagina.map(p =>
      `<div class="item" data-category="${p.tamaño}">
         <h3>${p.nombre}</h3>
         <p><b>Peso:</b> ${p.peso}</p>
         <p><b>Tamaño:</b> ${p.tamaño}</p>
         <p><b>Edad promedio:</b> ${p.edad}</p>
       </div>`
    ).join("");
  }
  
  function renderPaginacion() {
    const totalPaginas = Math.ceil(perros.length / itemsPorPagina);
    const pagDiv = document.getElementById("pagination");
  
    let botones = "";
    for (let i = 1; i <= totalPaginas; i++) {
      botones += `<button onclick="irPagina(${i})">${i}</button>`;
    }
  
    pagDiv.innerHTML = botones;
  }
  
  function irPagina(num) {
    paginaActual = num;
    renderLista();
  }
  
  renderLista();
  renderPaginacion();
  