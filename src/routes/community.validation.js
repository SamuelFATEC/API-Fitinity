function fail(status, message) {
    throw Object.assign(new Error(message), { statusCode: status });
}

function id(value) {
    if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 4294967295) {
        fail(400, 'Identificador inválido.');
    }
    return Number(value);
}

function content(value) {
    if (typeof value !== 'string' || !value.trim() || Buffer.byteLength(value.trim()) > 65535) {
        fail(400, 'Informe um conteúdo válido de até 65535 bytes.');
    }
    return value.trim();
}

module.exports = { fail, id, content };
