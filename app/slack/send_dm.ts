export async function SendDm({ message, user }: { message: string, user: string }) {

    const start_conversation = await fetch("https://slack.com/api/conversations.open", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.SLACK_ACCESS_TOKEN}`
        },
        body: JSON.stringify({
            users: user
        })
    });

    
    if (!start_conversation.ok) {
        console.error("Failed to start conversation with user:", user);
        return;
    }
    
    const start_conversation_data = await start_conversation.json();
    console.log("Conversation data:", start_conversation_data);

    const send_message = await fetch("https://slack.com/api/chat.postMessage", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.SLACK_ACCESS_TOKEN}`
        },
        body: JSON.stringify({
            channel: start_conversation_data.channel.id,
            text: message
        })
    });

    if (!send_message.ok) {
        console.error("Failed to send message to user:", user);
        return;
    }

    const send_message_data = await send_message.json();

    console.log("Sent DM to user:", send_message_data, "id", user, "message:", message);

    return send_message_data;
}