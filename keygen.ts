import {Keypair} from "@solana/web3.js"
import fs from "fs"

const keypair = Keypair.generate();
const secret_array = Array.from(keypair.secretKey);

fs.writeFileSync("wallet.json", JSON.stringify(secret_array));

console.log("Wallet generated");
console.log("Public Key:", keypair.publicKey.toBase58());
console.log("Secret Key saved to 'wallet.json'.");
