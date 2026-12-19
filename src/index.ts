import { App  } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

console.log('secret loaded:', process.env.SLACK_SIGNING_SECRET?.length)


const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,

});

// React with waving Cat when a member sends a message containing 'Hello'
app.message('Hello', async ({message, client, logger, say}) => {

    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: 'helloo',

    })
});

// 'React with custom message when the user sends a message containing 'codeword'
app.message('codeword', async ({message, say}) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`How did you guess the secret word?`);
        await say(`Well Congrats!`);
        await say(`Pssttttt Say *'ExtraSuprise'* for a suprise!`);
        await say(`🎁`);

    }
});


// React with emoji grid when the user sends a message containing 'ExtraSuprise'
app.message('ExtraSuprise', async ({message, say}) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`*Wow!* You found the extra suprise as well`);
        await say(`Well Here you go!`);

        
        await say(` `)
        await say(`:3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning:`);
        await say(`:blobhaj_thanks_love::3-blahaj-spinning::blobhaj_thanks_love::conga_parrot::parrot_love::conga_parrot::blobhaj_thanks_love::3-blahaj-spinning::blobhaj_thanks_love:`);
        await say(`:3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning:`);
        
        await say(`:parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love:`)
        await say(`:conga_parrot::parrot_love::conga_parrot::blobhaj_thanks_love::3-blahaj-spinning::blobhaj_thanks_love::conga_parrot::parrot_love::conga_parrot:`)
        await say(`:parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love:`)
  
        
        await say(`:3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning:`);
        await say(`:blobhaj_thanks_love::3-blahaj-spinning::blobhaj_thanks_love::conga_parrot::parrot_love::conga_parrot::blobhaj_thanks_love::3-blahaj-spinning::blobhaj_thanks_love:`);
        await say(`:3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning::parrot_love::conga_parrot::parrot_love::3-blahaj-spinning::blobhaj_thanks_love::3-blahaj-spinning:`);

        
        
        
        await say(` `)
       
    }
});



// Send welcome message when someone joins channel

app.event("member_joined_channel", async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Greetings <@${event.user}>. Somehow you have stumbled upon this humble channel`)
            await say(`Thank you for stopping by ❤️✨`)
        }
});


export default { fetch: receiver.fetch };
