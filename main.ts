import fs from "fs"
const [name] = fs.readdirSync("/input")
let text = fs.readFileSync("/input/" + name)
text = text.map(byte => ((byte | 32) - 97 >>> 0) < 26 ? byte ^ 32 : byte)
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", text)
