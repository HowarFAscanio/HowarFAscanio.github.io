<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset='utf-8'>
    <meta http-equiv='X-UA-Compatible' content='IE=edge'>
    <title>Latitud 10</title>
    <link rel='icon' type='image/x-icon' href='images/isotipolatitud.svg'>
    <meta name='viewport' content='width=device-width, initial-scale=1'>
    <link rel='stylesheet' type='text/css' href='css/main.css'>
    <script src='js/main.js' defer></script>
    <title><?php echo $titulo; ?></title>
</head>
<body>
    <header class="header">
        <div class="header__container">
            <a href="index.html" class="header__logo">
                <img src="images/logolatitud.svg" alt="Logo de Latitud 10">
            </a>
            <nav class="header__nav menu">
                <ul class="menu__list">
                    <li class="menu__item"><a class="menu__link menu__link--active" href="index.html">Inicio</a></li>
                    <li class="menu__item"><a class="menu__link" href="destinos.html">Destinos</a></li>
                    <li class="menu__item"><a class="menu__link" href="reservas.html">Reservas</a></li>
                    <li class="menu__item"><a class="menu__link" href="contacto.html">Contacto</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main class="main">
        <section class="error404">
            <h1 class="error404__titulo">404 - Página no encontrada<?php echo $titulo; ?></h1>
            <p class="error404__mensaje">Lo sentimos, la página que estás buscando no existe.</p>
            <a href="index.html" class="error404__enlace">Volver a Latitud10</a>
        </section>
    </main>
</body>
</html>