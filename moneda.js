const apiKey = 'e2029358f89ae5d9d242ac44';
const apiURL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;

document.getElementById('convertir').addEventListener('click', async () => {
    const montoUSD = parseFloat(document.getElementById('usd').value);
    if (isNaN(montoUSD) || montoUSD <= 0) {
        alert('Por favor, ingrese un monto válido en USD.');
        return;
    }

    try {
        const respuesta = await fetch(apiURL);
        if (!respuesta.ok) {
            throw new Error('Error al conectar con la API');
        }
        const datos = await respuesta.json();

        const guaranies = (montoUSD * datos.conversion_rates.PYG).toFixed(2);
        const pesos = (montoUSD * datos.conversion_rates.ARS).toFixed(2);
        const reales = (montoUSD * datos.conversion_rates.BRL).toFixed(2);

        document.getElementById('resultados').innerHTML = `
            <p><strong>${montoUSD} USD</strong> equivale a:</p>
            <p>🇵🇾 Guaraníes: <strong>${guaranies} PYG</strong></p>
            <p>🇦🇷 Pesos Argentinos: <strong>${pesos} ARS</strong></p>
            <p>🇧🇷 Reales: <strong>${reales} BRL</strong></p>
        `;
    } catch (error) {
        console.error(error);
        document.getElementById('resultados').innerText = 'No se pudieron cargar los datos.';
    }
});
