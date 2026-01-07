import { createInitializeMint2Instruction, getMinimumBalanceForRentExemptAccount, MINT_SIZE, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { 
    Connection, 
    Keypair, 
    SystemProgram, 
    Transaction, 
    sendAndConfirmTransaction 
} from "@solana/web3.js";
import fs from "fs";

const secretKeyString = fs.readFileSync("./wallet.json", "utf-8");
const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(secretKeyString)));


const connection  = new Connection("https://api.devnet.solana.com", "confirmed");
const mintKeypair = Keypair.generate();

(async()=>{
    try{
        console.log(`Creating token mint at: ${mintKeypair.publicKey.toBase58()}.`);
        const lamports = await getMinimumBalanceForRentExemptAccount(connection);

        const transaction = new Transaction().add(
            SystemProgram.createAccount({
                fromPubkey: payer.publicKey,
                newAccountPubkey: mintKeypair.publicKey,
                space: MINT_SIZE,
                lamports: lamports,
                programId: TOKEN_PROGRAM_ID
            }),

            createInitializeMint2Instruction(
            mintKeypair.publicKey,
            9,
            payer.publicKey,
            payer.publicKey,
            TOKEN_PROGRAM_ID
        )
        );

        const signature = await sendAndConfirmTransaction(
            connection,
            transaction,
            [payer, mintKeypair]
        );
        console.log("Token Mint Created.");
        console.log(`Explorer: https://explorer.solana.com/address/${mintKeypair.publicKey.toBase58()}?cluster=devnet`);
    }
    catch(error){
        console.log("Error: ", error);
    }
})();