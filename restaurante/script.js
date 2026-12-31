const T = {
  es: {
    titulo: 'La Higuera | Demo de sitio para restaurante', nav1: 'Carta', nav2: 'Reservar', nav3: 'Cómo llegar',
    h1: 'Cena a la leña bajo una higuera', intro: 'Un patio escondido detrás de una puerta verde. Ocho mesas, fuego de leña y una carta corta.', cta: 'Elegir mi mesa',
    carta_h: 'La carta de hoy', filtro: 'Ver solo platos sin carne', moneda: n => `$\u00a0${n}`,
    res_h: 'Elige tu mesa en el patio', fecha: 'Día', hora: 'Hora', personas: 'Personas', nombre: 'Nombre', enviar: 'Reservar mesa', libre: 'Libre', elegida: 'Tu mesa', nodisp: 'No disponible',
    mesa: 'Mesa', plazas: n => `${n} pers.`,
    lunes: 'Los lunes cerramos. Elige otro día.', elige: n => n === 1 ? 'Hay 1 mesa libre para tu grupo. Tócala en el plano.' : `Hay ${n} mesas libres para tu grupo. Toca una en el plano.`, ninguna: 'No queda mesa para tu grupo a esa hora. Prueba con otra hora.', lista: (m, n) => `Mesa ${m}, hasta ${n} personas. Escribe tu nombre y reserva.`, falta: 'Falta elegir una mesa en el plano.',
    detalle: (n, m, p, f, h) => `${n}, mesa ${m} para ${p}, ${f} a las ${h}.`,
    hist_h: 'La casa', hist: 'La higuera ya estaba cuando llegamos. Pusimos las mesas a su alrededor y el horno donde no le diera el humo. Cocinamos lo que hay en el mercado, y por eso la carta cambia cada semana.',
    hor_h: 'Horario', d1: 'Martes a viernes', d2: 'Sábado y domingo', d3: 'Lunes', cerrado: 'Cerrado',
    lleg_h: 'Busca la puerta verde', lleg: 'Calle del Molino, entre la plaza y el mercado. No hay cartel: toca el timbre junto a la puerta verde.', plaza: 'Plaza', mercado: 'Mercado', calle: 'Calle del Molino',
    demo: 'Sitio de demostración de Cristian Gallardo. El restaurante, la carta y la dirección son ficticios.',
    dlg_h: 'Así se vería tu reserva', dlg_p: 'En un sitio real, el restaurante recibiría estos datos. Como es una demo, no se guarda ni se envía nada.', dlg_b: 'Volver al sitio',
    // [nombre, descripción, precio, sin carne]
    carta: [
      ['Para empezar', [['Higos asados', 'Queso de cabra, miel y nuez', 95, 1], ['Pan de masa madre', 'Mantequilla ahumada y sal', 60, 1], ['Croquetas de jamón', 'Seis piezas', 110, 0]]],
      ['A la leña', [['Costilla de res', 'Ocho horas de horno, puré de camote', 285, 0], ['Coliflor entera', 'Crema de almendra y limón', 175, 1], ['Pescado del día', 'Con hierbas del patio', 260, 0], ['Pollo de campo', 'Papas al rescoldo', 210, 0]]],
      ['Desayunos de fin de semana', [['Huevos al horno', 'Tomate, pimiento y pan tostado', 120, 1], ['Tostada de higo', 'Queso fresco y romero', 105, 1]]],
      ['Postres', [['Tarta de queso quemada', 'Con mermelada de higo', 98, 1], ['Helado de hoja de higuera', 'Hecho en casa', 80, 1]]]
    ]
  },
  pt: {
    titulo: 'La Higuera | Demo de site para restaurante', nav1: 'Cardápio', nav2: 'Reservar', nav3: 'Como chegar',
    h1: 'Jantar à lenha debaixo de uma figueira', intro: 'Um pátio escondido atrás de uma porta verde. Oito mesas, fogo a lenha e um cardápio curto.', cta: 'Escolher minha mesa',
    carta_h: 'O cardápio de hoje', filtro: 'Ver só pratos sem carne', moneda: n => `R$\u00a0${Math.round(n / 3)}`,
    res_h: 'Escolha sua mesa no pátio', fecha: 'Dia', hora: 'Horário', personas: 'Pessoas', nombre: 'Nome', enviar: 'Reservar mesa', libre: 'Livre', elegida: 'Sua mesa', nodisp: 'Indisponível',
    mesa: 'Mesa', plazas: n => `${n} pess.`,
    lunes: 'Fechamos às segundas. Escolha outro dia.', elige: n => n === 1 ? 'Há 1 mesa livre para o seu grupo. Toque nela no mapa.' : `Há ${n} mesas livres para o seu grupo. Toque em uma no mapa.`, ninguna: 'Não há mesa para o seu grupo nesse horário. Tente outro.', lista: (m, n) => `Mesa ${m}, até ${n} pessoas. Escreva seu nome e reserve.`, falta: 'Falta escolher uma mesa no mapa.',
    detalle: (n, m, p, f, h) => `${n}, mesa ${m} para ${p}, ${f} às ${h}.`,
    hist_h: 'A casa', hist: 'A figueira já estava aqui quando chegamos. Colocamos as mesas em volta dela e o forno onde a fumaça não a alcançasse. Cozinhamos o que há na feira, e por isso o cardápio muda toda semana.',
    hor_h: 'Horário', d1: 'Terça a sexta', d2: 'Sábado e domingo', d3: 'Segunda', cerrado: 'Fechado',
    lleg_h: 'Procure a porta verde', lleg: 'Rua do Moinho, entre a praça e o mercado. Não há placa: toque a campainha ao lado da porta verde.', plaza: 'Praça', mercado: 'Mercado', calle: 'Rua do Moinho',
    demo: 'Site de demonstração de Cristian Gallardo. O restaurante, o cardápio e o endereço são fictícios.',
    dlg_h: 'Assim ficaria sua reserva', dlg_p: 'Em um site real, o restaurante receberia estes dados. Como é uma demo, nada é salvo nem enviado.', dlg_b: 'Voltar ao site',
    carta: [
      ['Para começar', [['Figos assados', 'Queijo de cabra, mel e nozes', 95, 1], ['Pão de fermentação natural', 'Manteiga defumada e sal', 60, 1], ['Croquetes de presunto', 'Seis unidades', 110, 0]]],
      ['Na lenha', [['Costela bovina', 'Oito horas de forno, purê de batata-doce', 285, 0], ['Couve-flor inteira', 'Creme de amêndoas e limão', 175, 1], ['Peixe do dia', 'Com ervas do pátio', 260, 0], ['Frango caipira', 'Batatas na brasa', 210, 0]]],
      ['Café da manhã no fim de semana', [['Ovos ao forno', 'Tomate, pimentão e pão tostado', 120, 1], ['Torrada de figo', 'Queijo fresco e alecrim', 105, 1]]],
      ['Sobremesas', [['Cheesecake basca', 'Com geleia de figo', 98, 1], ['Sorvete de folha de figueira', 'Feito em casa', 80, 1]]]
    ]
  }
};
// plazas y posición en el plano, en % (x, y, ancho)
const MESAS = [[2, 13, 16, 12], [4, 37, 13, 15], [6, 68, 14, 20], [2, 90, 45, 12], [4, 12, 50, 15], [4, 83, 78, 15], [2, 13, 84, 12], [8, 46, 85, 26]];

const $ = id => document.getElementById(id);
let mesa = null;
let lang = new URLSearchParams(location.search).get('lang');
if (!T[lang]) lang = (navigator.language || '').startsWith('pt') ? 'pt' : 'es';

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dia = () => new Date(`${$('fecha').value}T12:00:00`);
const esLunes = () => dia().getDay() === 1;

// Ocupación inventada, pero estable para cada día, hora y mesa.
function ocupada(i) {
  const clave = `${$('fecha').value}${$('hora').value}`;
  let h = i * 7 + 3;
  for (const c of clave) h = (h * 31 + c.charCodeAt(0)) % 997;
  return h % 3 === 0;
}
const disponible = i => Boolean($('fecha').value && $('hora').value) && !esLunes() && MESAS[i][0] >= Number($('personas').value) && !ocupada(i);

function pintarCarta() {
  const t = T[lang];
  const solo = $('sin-carne').checked;
  $('platos').innerHTML = t.carta.map(([grupo, platos]) => `<section class="grupo"><h3>${grupo}</h3>${platos.filter(p => !solo || p[3]).map(([n, d, p]) =>
    `<div class="plato"><b>${n}</b><span class="precio">${t.moneda(p)}</span><p>${d}</p></div>`).join('')}</section>`).join('');
}

function pintarHoras() {
  const finde = [0, 6].includes(dia().getDay());
  const horas = [...(finde ? ['10:00', '11:30', '13:30', '15:00'] : []), '19:00', '20:00', '21:00', '22:00']
    .filter(h => $('fecha').value !== iso(new Date()) || Number(h.slice(0, 2)) > new Date().getHours());
  const antes = $('hora').value;
  $('hora').innerHTML = horas.map(h => `<option>${h}</option>`).join('');
  $('hora').value = horas.includes(antes) ? antes : horas.includes('20:00') ? '20:00' : horas[0] || '';
}

function pintarMesas() {
  const t = T[lang];
  if (mesa !== null && !disponible(mesa)) mesa = null;
  document.querySelectorAll('.mesa').forEach((b, i) => {
    const ok = disponible(i);
    b.disabled = !ok;
    b.setAttribute('aria-pressed', String(i === mesa));
    b.setAttribute('aria-label', `${t.mesa} ${i + 1}, ${t.plazas(MESAS[i][0])}, ${ok ? t.libre : t.nodisp}`);
    b.innerHTML = `${i + 1}<small>${t.plazas(MESAS[i][0])}</small>`;
  });
  const libres = MESAS.filter((_, i) => disponible(i)).length;
  $('estado').textContent = !$('fecha').value ? '' : esLunes() ? t.lunes : mesa !== null ? t.lista(mesa + 1, MESAS[mesa][0]) : libres ? t.elige(libres) : t.ninguna;
}

function traducir() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';
  document.title = T[lang].titulo;
  $('idioma').value = lang;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[lang][el.dataset.t]; });
  $('plano').setAttribute('aria-label', T[lang].res_h);
  pintarCarta();
  pintarMesas();
}

MESAS.forEach(([n, x, y, ancho], i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'mesa';
  b.style.cssText = `left:${x}%;top:${y}%;--w:${ancho}%;aspect-ratio:${n > 4 ? 1.9 : 1};border-radius:${n === 2 ? '50%' : '8px'}`;
  b.addEventListener('click', () => { mesa = i; pintarMesas(); });
  $('plano').append(b);
});

const hoy = new Date();
$('fecha').min = iso(hoy);
if (hoy.getHours() >= 19) hoy.setDate(hoy.getDate() + 1);
if (hoy.getDay() === 1) hoy.setDate(hoy.getDate() + 1);
$('fecha').value = iso(hoy);
$('personas').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option>${n}</option>`).join('');
$('personas').value = '2';
pintarHoras();

$('sin-carne').addEventListener('change', pintarCarta);
$('fecha').addEventListener('change', () => { pintarHoras(); pintarMesas(); });
$('hora').addEventListener('change', pintarMesas);
$('personas').addEventListener('change', pintarMesas);
$('idioma').addEventListener('change', e => { lang = e.target.value; traducir(); });
$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (mesa === null) {
    if (MESAS.some((_, i) => disponible(i))) $('estado').textContent = T[lang].falta;
    return;
  }
  const f = dia().toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'es', { weekday: 'long', day: 'numeric', month: 'long' });
  $('detalle').textContent = T[lang].detalle($('nombre').value, mesa + 1, $('personas').value, f, $('hora').value);
  $('aviso').showModal();
});

traducir();
