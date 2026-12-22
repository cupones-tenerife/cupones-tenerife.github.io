// Reseñas de Google de cada estación: abre directamente la ventana de escribir reseña.
function enlaceResena(est, alternativa) {
  var n = String(est || '').toLowerCase(), id = '';
  if (/norte/.test(n)) id = 'ChIJcbel1RTMQQwRwS200TNjags';
  else if (/taco/.test(n)) id = 'ChIJ1711NyHNQQwRrFZA_OCD-Y4';
  else if (/ramal/.test(n)) id = 'ChIJx1-1s1LVQQwRYXx5NOjsRj8';
  else if (/puerto/.test(n)) id = 'ChIJzfqwmPJ_agwRL_YrJutG7WA';
  return id ? 'https://search.google.com/local/writereview?placeid=' + id : (/^https:\/\//.test(String(alternativa || '')) ? alternativa : '');
}
