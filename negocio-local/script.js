const T = {
  es: {
    titulo: 'Fuente Clara | Demo de sitio para negocio local',
    nav1: 'Productos', nav2: 'Zona de entrega', nav3: 'Horario',
    h1: 'Agua fresca en tu puerta, hoy mismo', intro: 'Elige los bidones, dinos tu barrio y confirma por WhatsApp. Pagas al recibir.', cta: 'Armar mi pedido',
    abierto: h => `Abierto ahora, hasta las ${h}:00`, cerradoAhora: 'Cerrado ahora. Deja tu pedido y lo confirmamos al abrir.',
    prod_h: 'Arma tu pedido', prod_p: 'El precio incluye la entrega en los barrios de la zona.',
    productos: [['Bidón de 20 litros', 'Para casa u oficina', 5], ['Bidón de 10 litros', 'Más fácil de levantar', 3.5], ['Paquete de 6 botellas', 'De 1,5 litros cada una', 6], ['Dispensador manual', 'Se coloca sobre el bidón', 12]],
    quitar: 'Quitar', anadir: 'Añadir', moneda: n => `$\u00a0${n.toFixed(2).replace('.', ',')}`,
    zona_h: '¿Llegamos a tu barrio?', zona_p: 'Elige tu barrio y te decimos cuánto tardamos.', otro: 'Otro barrio',
    tiempo0: 'Repartimos en cinco barrios.', tiempo: (b, m) => `Sí. En ${b} entregamos en unos ${m} minutos.`, tiempoNo: 'Todavía no llegamos ahí. Escríbenos y vemos si podemos.',
    hor_h: 'Horario de reparto', d1: 'Lunes a viernes', d2: 'Sábado', d3: 'Domingo', cerrado: 'Cerrado',
    dudas_h: 'Antes de pedir', q1: '¿Necesito entregar un bidón vacío?', a1: 'Si es tu primer pedido, no. Después cambiamos el vacío por uno lleno.', q2: '¿Cómo puedo pagar?', a2: 'En efectivo, con tarjeta o por transferencia, al recibir el pedido.', q3: '¿Puedo programar entregas?', a3: 'Sí. Escríbenos el día y la hora que prefieres y lo dejamos fijo cada semana.',
    demo: 'Sitio de demostración de Cristian Gallardo. El negocio, los precios y los barrios son ficticios.',
    resumen: (n, t) => `${n} ${n === 1 ? 'producto' : 'productos'}, ${t}`, preguntar: 'Escribir por WhatsApp', pedir: 'Pedir por WhatsApp',
    saludo: 'Hola, quiero hacer un pedido:', consulta: 'Hola, quiero hacer una consulta.', total: 'Total', barrio: 'Barrio',
    dlg_h: 'Así llegaría el mensaje', dlg_p: 'En un sitio real, este botón abre WhatsApp con el pedido ya escrito. Como es una demo, no se envía nada.', dlg_b: 'Volver al sitio'
  },
  pt: {
    titulo: 'Fuente Clara | Demo de site para negócio local',
    nav1: 'Produtos', nav2: 'Área de entrega', nav3: 'Horário',
    h1: 'Água fresca na sua porta, hoje mesmo', intro: 'Escolha os galões, diga o seu bairro e confirme pelo WhatsApp. Você paga ao receber.', cta: 'Montar meu pedido',
    abierto: h => `Aberto agora, até as ${h}h`, cerradoAhora: 'Fechado agora. Deixe seu pedido e confirmamos ao abrir.',
    prod_h: 'Monte seu pedido', prod_p: 'O preço inclui a entrega nos bairros atendidos.',
    productos: [['Galão de 20 litros', 'Para casa ou escritório', 18], ['Galão de 10 litros', 'Mais fácil de levantar', 12], ['Pacote com 6 garrafas', 'De 1,5 litro cada', 21], ['Bomba manual', 'Encaixa direto no galão', 35]],
    quitar: 'Remover', anadir: 'Adicionar', moneda: n => `R$\u00a0${n.toFixed(2).replace('.', ',')}`,
    zona_h: 'Atendemos o seu bairro?', zona_p: 'Escolha o bairro e veja o tempo de entrega.', otro: 'Outro bairro',
    tiempo0: 'Entregamos em cinco bairros.', tiempo: (b, m) => `Sim. Em ${b}, entregamos em cerca de ${m} minutos.`, tiempoNo: 'Ainda não chegamos aí. Fale conosco e vemos se é possível.',
    hor_h: 'Horário de entrega', d1: 'Segunda a sexta', d2: 'Sábado', d3: 'Domingo', cerrado: 'Fechado',
    dudas_h: 'Antes de pedir', q1: 'Preciso entregar um galão vazio?', a1: 'No primeiro pedido, não. Depois trocamos o vazio por um cheio.', q2: 'Como posso pagar?', a2: 'Em dinheiro, cartão ou Pix, ao receber o pedido.', q3: 'Posso agendar entregas?', a3: 'Sim. Informe o dia e o horário que prefere e deixamos fixo toda semana.',
    demo: 'Site de demonstração de Cristian Gallardo. O negócio, os preços e os bairros são fictícios.',
    resumen: (n, t) => `${n} ${n === 1 ? 'produto' : 'produtos'}, ${t}`, preguntar: 'Chamar no WhatsApp', pedir: 'Pedir pelo WhatsApp',
    saludo: 'Olá, quero fazer um pedido:', consulta: 'Olá, quero tirar uma dúvida.', total: 'Total', barrio: 'Bairro',
    dlg_h: 'Assim chegaria a mensagem', dlg_p: 'Em um site real, este botão abre o WhatsApp com o pedido já escrito. Como é uma demo, nada é enviado.', dlg_b: 'Voltar ao site'
  }
};
const BARRIOS = [['Las Acacias', 30], ['El Molino', 40], ['Santa Rita', 45], ['La Ribera', 60], ['Monte Alto', 75]];

const $ = id => document.getElementById(id);
const pedido = [0, 0, 0, 0];
let barrio = null; // índice en BARRIOS; 'otro' si no está en la lista
let lang = new URLSearchParams(location.search).get('lang');
if (!T[lang]) lang = (navigator.language || '').startsWith('pt') ? 'pt' : 'es';

function pintarProductos() {
  const t = T[lang];
  $('lista').innerHTML = t.productos.map(([nombre, nota, precio], i) => `
    <li>
      <div><h3>${nombre}</h3><p>${nota}</p></div>
      <p class="precio">${t.moneda(precio)}</p>
      <div class="cantidad">
        <button type="button" data-i="${i}" data-d="-1" aria-label="${t.quitar}: ${nombre}">−</button>
        <output>0</output>
        <button type="button" data-i="${i}" data-d="1" aria-label="${t.anadir}: ${nombre}">+</button>
      </div>
    </li>`).join('');
}

function pintarBarrios() {
  const opciones = [...BARRIOS.map(([n], i) => [String(i), n]), ['otro', T[lang].otro]];
  $('barrios').setAttribute('aria-label', T[lang].barrio);
  $('barrios').innerHTML = opciones.map(([v, n]) =>
    `<label><input type="radio" name="barrio" value="${v}"${v === barrio ? ' checked' : ''}><span>${n}</span></label>`).join('');
}

function actualizar() {
  const t = T[lang];
  const n = pedido.reduce((a, b) => a + b, 0);
  document.querySelectorAll('#lista li').forEach((li, i) => {
    li.querySelector('output').textContent = pedido[i];
    li.querySelector('[data-d="-1"]').disabled = pedido[i] === 0;
  });
  $('resumen').textContent = n ? t.resumen(n, t.moneda(total())) : '';
  $('pedir').textContent = n ? t.pedir : t.preguntar;
  document.querySelector('.barra').classList.toggle('con-pedido', n > 0);
  $('tiempo').textContent = barrio === null ? t.tiempo0 : barrio === 'otro' ? t.tiempoNo : t.tiempo(...BARRIOS[barrio]);
}

const total = () => T[lang].productos.reduce((s, p, i) => s + p[2] * pedido[i], 0);

function mensaje() {
  const t = T[lang];
  const lineas = t.productos.flatMap(([nombre], i) => pedido[i] ? [`${pedido[i]} x ${nombre}`] : []);
  const donde = barrio === null ? [] : [`${t.barrio}: ${barrio === 'otro' ? t.otro : BARRIOS[barrio][0]}`];
  return (lineas.length ? [t.saludo, ...lineas, `${t.total}: ${t.moneda(total())}`, ...donde] : [t.consulta, ...donde]).join('\n');
}

function pintarHorario() {
  const ahora = new Date();
  const cierre = [0, 19, 19, 19, 19, 19, 14][ahora.getDay()];
  const abierto = ahora.getHours() >= 8 && ahora.getHours() < cierre;
  $('abierto').textContent = abierto ? T[lang].abierto(cierre) : T[lang].cerradoAhora;
}

function traducir() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';
  document.title = T[lang].titulo;
  $('idioma').value = lang;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[lang][el.dataset.t]; });
  pintarProductos();
  pintarBarrios();
  pintarHorario();
  actualizar();
}

$('lista').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  pedido[b.dataset.i] = Math.min(99, Math.max(0, pedido[b.dataset.i] + Number(b.dataset.d)));
  actualizar();
});
$('barrios').addEventListener('change', e => { barrio = e.target.value; actualizar(); });
$('idioma').addEventListener('change', e => { lang = e.target.value; traducir(); });
$('pedir').addEventListener('click', () => { $('mensaje').textContent = mensaje(); $('aviso').showModal(); });

traducir();
