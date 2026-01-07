import { 
    Connection, 
    Keypair, 
    PublicKey, 
    Transaction, 
    sendAndConfirmTransaction 
} from "@solana/web3.js";
import { 
    getAssociatedTokenAddress,
    createBurnInstruction, 
} from "@solana/spl-token";
import { loadKeypair } from "./load_keypair.js";

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

const payer = loadKeypair("./wallet.json");

const MINT_ADDRESS = new PublicKey("Anz7DTU5ZzMT7dSC2cZy7duN3XoFFmiU6ZL8rxvqeZx5");

(async()=>{
    try{
        const tokenAccount = await getAssociatedTokenAddress(
            MINT_ADDRESS,
            payer.publicKey
        );
        console.log(`Burning tokens from: ${tokenAccount.toBase58()}`);

        const transaction = new Transaction().add(
            createBurnInstruction(
                tokenAccount,
                MINT_ADDRESS,
                payer.publicKey,
                500 * 10**9
            )
        );
        const signature = await sendAndConfirmTransaction(
            connection,
            transaction,
            [payer]
        );
        console.log(`Explorer: https://explorer.solana.com/tx/${signature}?cluster=devnet`);   
    }
    catch (error) {
        console.error("Error:", error);
    }
})();