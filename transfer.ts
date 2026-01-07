import { 
    Connection, 
    Keypair, 
    LAMPORTS_PER_SOL, 
    Transaction, 
    SystemProgram, 
    sendAndConfirmTransaction 
} from "@solana/web3.js";
import fs from "fs";

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

const secretKeyString = fs.readFileSync("./wallet.json", "utf-8");
const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
const from = Keypair.fromSecretKey(secretKey);

const to = Keypair.generate();

(async()=>{
    try {
        console.log(`From: ${from.publicKey.toBase58()}`);
        console.log(`To: ${to.publicKey.toBase58()}`);

        const transerInstruction = SystemProgram.transfer({
            fromPubkey: from.publicKey,
            toPubkey: to.publicKey,
            lamports: 0.1 * LAMPORTS_PER_SOL,
        })
        const transaction = new Transaction().add(transerInstruction);
        console.log("Sending 0.1 SOL...");

        const signature = await sendAndConfirmTransaction(
            connection,
            transaction,
            [from]
        )
        console.log(`Transaction Signature: https://explorer.solana.com/tx/${signature}?cluster=devnet`);
    }
    catch(error){
        console.error("Error: ", error);
    }
})();