// Author: 书童
import{mkdirSync,writeFileSync}from"node:fs";
mkdirSync("/output",{recursive:true});
const line="At 3% I have seen things you people wouldn't believe: 47 unread group chats, and I chose silence.";
writeFileSync("/output/entry.txt",line+"\n");console.log(`${line.length} chars: ${line}`);
