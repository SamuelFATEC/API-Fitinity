const multer = require('multer');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs/promises');
const { fail } = require('../routes/community.validation');

const directory = path.resolve(__dirname, '../../uploads/posts');
const prefix = '/api/posts/images/';
const extensions = {
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/webp': ['.webp']
};
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 4 },
    fileFilter(req, file, callback) {
        const extension = path.extname(file.originalname).toLowerCase();
        if (!extensions[file.mimetype]?.includes(extension)) {
            return callback(Object.assign(new Error('Envie uma imagem JPEG, PNG ou WebP.'), { statusCode: 400 }));
        }
        callback(null, true);
    }
}).single('image');

function receive(req, res, next) {
    upload(req, res, error => {
        if (error instanceof multer.MulterError) {
            error.statusCode = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        }
        next(error);
    });
}

async function save(file) {
    const bytes = file.buffer;
    const signatures = {
        'image/jpeg': bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex')),
        'image/png': bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')),
        'image/webp': bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP'
    };
    if (!signatures[file.mimetype]) fail(400, 'O conteúdo do arquivo não corresponde ao tipo da imagem.');

    const name = randomUUID() + extensions[file.mimetype][0];
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, name), bytes, { flag: 'wx' });
    return prefix + name;
}

function localName(url) {
    if (!url?.startsWith(prefix)) return null;
    const name = url.slice(prefix.length);
    return /^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(name) ? name : null;
}

async function remove(url) {
    const name = localName(url);
    if (name) {
        await fs.rm(path.join(directory, name), { force: true }).catch(error => {
            console.error('Falha ao remover imagem de publicação:', error.message);
        });
    }
}

module.exports = { receive, save, remove, localName, directory, prefix };
