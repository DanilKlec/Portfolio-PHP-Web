<?php
// Главная страница: выводим тот же контент, что и в /index.html (единый источник),
// чтобы дизайн не расходился между статической и PHP-версией.
$html = file_get_contents(__DIR__ . '/../index.html');
$html = str_replace('<span id="year">2025</span>', '<span id="year">' . date('Y') . '</span>', $html);
echo str_replace('<head>', "<head>\n    <base href=\"../\">", $html);
