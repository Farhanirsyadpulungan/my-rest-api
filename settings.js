const fs = require('fs')
const crypto = require('crypto')

// Tanpa variabel lingkungan, pakai nilai acak yang berlaku sampai server dimulai ulang
const secretFromEnv = (name) => {
	if (process.env[name]) return process.env[name]
	if (global[name]) return global[name]
	console.warn(`${name} belum diatur, memakai nilai acak sementara`)
	return crypto.randomBytes(32).toString('hex')
}

global.creator = 'Zeeoneofc'// yourname
global.MONGO_DB_URI = process.env.MONGO_DB_URI || "" //database mongodb 
global.ACTIVATION_TOKEN_SECRET = secretFromEnv('ACTIVATION_TOKEN_SECRET') //rahasia token verifikasi email
global.SESSION_SECRET = secretFromEnv('SESSION_SECRET') //rahasia sesi login
global.your_email = process.env.EMAIL_USER || "" //email
global.email_password = process.env.EMAIL_PASSWORD || "" //application password email
global.limitCount = 10000
global.YUOR_PORT = 8000
global.loghandler = {
	noapikey:{
		status: 403,
        message: 'Input parameter apikey',
        creator: `${creator}`,
        result: "error"
    },
    error: {
        status: 503,
        message: 'Service Unavaible, Sedang dalam perbaikan',
        creator: `${creator}`
    },
    apikey: {
    	status: 403,
    	message: 'Forbiden, Invalid apikey',
    	creator: `${creator}`
    },
    noturl: {
    	status: 403,
    	message: 'Forbiden, Invlid url, masukkan parameter url',
    	creator: `${creator}`,
    }
}
let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(`Update'${__filename}'`)
	delete require.cache[file]
	require(file)
})
