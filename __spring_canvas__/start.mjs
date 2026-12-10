import {spawn} from 'node:child_process'
const port = process.env.PORT || '8001'
const p = spawn(process.execPath, ['node_modules/@web/dev-server/dist/bin.js', '--config', '__spring_canvas__/wds.config.mjs', '--root-dir', 'dist', '--app-index', 'index.html', '--port', port, '--host', '127.0.0.1'], {stdio: 'inherit'})
p.on('exit', c => process.exit(c ?? 0))
