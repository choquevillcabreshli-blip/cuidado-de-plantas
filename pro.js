<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Buscador interno en JavaScript</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      margin-top: 50px;
    }
    #buscador {
      width: 300px;
      padding: 8px;
      font-size: 16px;
    }
    ul {
      list-style: none;
      padding: 0;
      margin-top: 20px;
    }
    li {
      margin: 5px 0;
      

      }
a {
      text-decoration: none;
      color: blue;
      font-weight: bold;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>

  <h1>Buscador de mi sitio</h1>
  <input type="text" id="buscador" placeholder="Escribe para buscar...">

  <ul id="resultados">
    <li><a href="cuidados.html">cuidados</a></li>
    <li><a href="plantas.html">plantas</a></li>
    <li><a href="videos.html">videos</a></li>
    <li><a href="contc.html">contac</a></li>
   
  </ul>

  <script>
    const buscador = document.getElementById('buscador');
    const enlaces = document.querySelectorAll('#resultados li');

    buscador.addEventListener('keyup', () => {
      const texto = buscador.value.toLowerCase();
      enlaces.forEach(enlace => {
        const contenido = enlace.textContent.toLowerCase();
        enlace.style.display = contenido.incl
          });
    });
  </script>
