import { initBotId } from 'botid/client/core';

// Invisible bot check on the contact endpoint (verified server-side with checkBotId).
initBotId({
    protect: [{ path: '/api/contact', method: 'POST' }],
});
