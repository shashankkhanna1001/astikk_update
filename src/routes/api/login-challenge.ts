import { createFileRoute } from "@tanstack/react-router";
import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { userStore, challengeStore } from "@/lib/auth-store.server";

export const Route = createFileRoute("/api/login-challenge")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { userId } = await request.json();
        if (!userStore[userId]) return new Response(JSON.stringify({ error: "user not found!" }), { status: 404 });

        const url = new URL(request.url);
        const options = await generateAuthenticationOptions({ rpID: url.hostname });
        challengeStore[userId] = options.challenge;
        return Response.json({ options });
      },
    },
  },
});
