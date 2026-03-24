
let form = document.getElementById('form');
let saludo = "\uD83D\uDC4B"; // 👋
let brillo = "\u2728";       // ✨
let nota = "\uD83D\uDCDD";   // 📝

form.addEventListener('submit', function (e) {

    e.preventDefault();

    let nom = document.getElementById('nombre').value;
    let asunto = document.getElementById('asunto').value;
    let mensaje = document.getElementById('mensaje').value;

    let articulo = asunto.toLowerCase() === 'consulta' ? 'una' : 'un';

    let texto = `*¡Hola! Me llamo* ${nom} ${saludo}\n*Quisiera hacer ${articulo}* ${asunto} ${brillo}\n*Te cuento:* ${mensaje} ${nota}`;
    window.open(`https://wa.me/50661069812?text=${encodeURIComponent(texto)}`, "_blank");

    form.reset();
});