/* Datos públicos de los comercios para que el cupón salga al instante (01/01/2027).
   Es solo la primera imagen: la hoja de Google confirma por detrás y siempre manda ella.
   Si se añade un comercio nuevo y no está aquí, funciona igual, solo que tarda 2 o 3 segundos. */
var COMERCIOS = {
  oferta: '7 cts/L en carburantes Active (Gasolina 95 y Diésel) · 9 cts/L en Ultimate 98 y Diésel Ultimate',
  estaciones: {
    TN: { n: 'BP Taco Norte', d: 'Ctra. TF-411, km 2,45 · 38108 Taco, La Laguna', maps: 'https://www.google.com/maps/search/?api=1&query=BP%20Taco%20Norte%2C%20TF-411%20km%202%2C45%2C%2038108%20San%20Crist%C3%B3bal%20de%20La%20Laguna' },
    TA: { n: 'BP Taco', d: 'Ctra. General del Sur (TF-28), km 6,9 · 38108 Santa Cruz de Tenerife', maps: 'https://www.google.com/maps/search/?api=1&query=BP%20Taco%2C%20Carretera%20General%20del%20Sur%20km%206%2C9%2C%2038108%20Santa%20Cruz%20de%20Tenerife' },
    RA: { n: 'BP El Ramal', d: 'C/ Carmenaty, 14 (Travesía Ramal) · 38300 La Orotava', maps: 'https://www.google.com/maps/search/?api=1&query=BP%20El%20Ramal%2C%20Calle%20Carmenaty%2014%2C%2038300%20La%20Orotava' },
    PC: { n: 'BP Puerto de la Cruz', d: 'Ctra. del Botánico, km 6 · 38400 Puerto de la Cruz', maps: 'https://www.google.com/maps/search/?api=1&query=BP%20Puerto%20de%20la%20Cruz%2C%20Carretera%20del%20Bot%C3%A1nico%20km%206%2C%2038400%20Puerto%20de%20la%20Cruz' }
  },
  lista: {
    bingo: { nombre: 'Bingo Ciudad Laguna', ini: 'BC', color: '#7b1fa2', est: ['TN'], ocultable: true, aviso: '⛽ Nuestras operarias te ayudan a poner el combustible.' },
    bahia: { nombre: 'Gimnasio Bahía', ini: 'GB', color: '#29378a', est: ['PC'] },
    oasis: { nombre: 'Oasis Rent a Car', ini: 'OR', color: '#ef5a24', est: ['PC'] },
    arianna: { nombre: 'Pizzería Da Arianna', ini: 'PD', color: '#5b1024', est: ['PC'], mensaje: 'Da sabor a tu vida.' },
    itv: { nombre: 'ITV Taco SGS', ini: 'IT', color: '#1f5bab', est: ['TN'] },
    zicatela: { nombre: 'Zicatela', ini: 'Z', color: '#8f3320', est: ['PC'] },
    mototour: { nombre: 'Moto Tour Tenerife', ini: 'MT', color: '#346e4f', est: ['PC'] },
    hielos: { nombre: 'Hielos Tenerife', ini: 'HT', color: '#26266e', est: ['TN', 'PC'] },
    perdoma: { nombre: 'Atl. Perdoma', ini: 'AP', color: '#1f8a32', est: ['RA', 'PC'] },
    virgueritos: { nombre: 'Murga Los Virgueritos', ini: 'ML', color: '#e01b22', est: ['TN', 'TA', 'RA', 'PC'] },
    abigail: { nombre: 'Abigaíl', ini: 'A', color: '#0a7d12', est: ['TN', 'TA', 'RA', 'PC'], sinLogo: true },
    nuevos: { nombre: 'Clientes nuevos', ini: '🎁', color: '#0a7d12', est: ['TN', 'TA', 'RA', 'PC'], sinLogo: true }
  }
};
