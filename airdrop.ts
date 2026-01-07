import { Connection, Keypair, LAMPORTS_PER_SOL } from "@solana/web3.js";
import fs from "fs";

        const secretKeyString = fs.readFileSync("./wallet.json", "utf-8");
        const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
        
        const connection  = new Connection("https://api.devnet.solana.com");
        const keypair = Keypair.fromSecretKey(secretKey);
(async()=>{
    try {
        console.log(`Using Wallet: ${keypair.publicKey.toBase58()}`);
        //console.log(`Requesting Airdrop..`);

        
        // console.log("Requesting 1 SOL...");

        // const signature = await connection.requestAirdrop(
        //     keypair.publicKey,
        //     1*LAMPORTS_PER_SOL
        // );
        // const latestBlockHash = await connection.getLatestBlockhash();
        // await connection.confirmTransaction({
        //     blockhash: latestBlockHash.blockhash,
        //     lastValidBlockHeight: latestBlockHash.lastValidBlockHeight,
        //     signature: signature,
        // });
        // console.log("Success Transaction Signature:", signature);

        // const balance = await connection.getBalance(keypair.publicKey);
        // console.log(`Current Balance is: ${balance/LAMPORTS_PER_SOL}.`);

        //const balance = await connection.getBalance(keypair.publicKey);
        //console.log(`Current Balance: ${balance / LAMPORTS_PER_SOL} Sol`);
        const balance = await connection.getBalance(keypair.publicKey);
        console.log(`My Wallet Address: ${keypair.publicKey.toBase58()}`);
        console.log(`Current Balance:   ${balance / LAMPORTS_PER_SOL} SOL`);
    }
    catch (error){
        console.log("Error:", error);

    }
}
)();