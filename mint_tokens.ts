import { 
    Connection, 
    Keypair, 
    PublicKey, 
    SystemProgram, 
    Transaction, 
    sendAndConfirmTransaction 
} from "@solana/web3.js";
import { 
    createAssociatedTokenAccountInstruction, 
    createMintToInstruction, 
    getAssociatedTokenAddress, 
    TOKEN_PROGRAM_ID, 
    ASSOCIATED_TOKEN_PROGRAM_ID 
} from "@solana/spl-token";
import fs from "fs";

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

const secretKeyString = fs.readFileSync("./wallet.json", "utf-8");
const payer = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(secretKeyString)));

const MINT_ADDRESS = new PublicKey("Anz7DTU5ZzMT7dSC2cZy7duN3XoFFmiU6ZL8rxvqeZx5");

(async()=>{
    try{
    const tokenAccount = await getAssociatedTokenAddress(
        MINT_ADDRESS,
        payer.publicKey,
    );
    console.log(`ATA Address: ${tokenAccount.toBase58()}`);

    const transaction = new Transaction().add(
        createAssociatedTokenAccountInstruction(
            payer.publicKey,
            tokenAccount,
            payer.publicKey,
            MINT_ADDRESS
        ),
        createMintToInstruction(
            MINT_ADDRESS,
            tokenAccount,
            payer.publicKey,
            1000 * 10**9
        )
    );
    console.log("Minting 1000 tokens");

    const signature = await sendAndConfirmTransaction(
        connection,
        transaction,
        [payer]
    );
    console.log(`Explorer: https://explorer.solana.com/tx/${signature}?cluster=devnet`);
}
catch(error){
    console.log("Error: ", error);
}

})();