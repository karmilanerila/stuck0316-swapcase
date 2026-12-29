import fs from "fs"
const [file] = fs.readdirSync("/input")
let data = fs.readFileSync("/input/" + file)
data = data.map(byte => ((byte | 32) - 97 >>> 0) < 26 ? byte ^ 32 : byte)
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", data)
