import fs from "fs"
const [file] = fs.readdirSync("/input")
let bytes = fs.readFileSync("/input/" + file)
bytes = bytes.map(b => ((b | 32) - 97 >>> 0) < 26 ? b ^ 32 : b)
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", bytes)
