import { createFileRoute } from "@tanstack/react-router";
import { generateRegistrationOptions } from "@simplewebauthn/server";
import { userStore, challengeStore } from "@/lib/auth-store.server";

export const Route = createFileRoute("/api/register-challenge")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { userId } = await request.json();
        const user = userStore[userId];
        if (!user) return new Response(JSON.stringify({ error: "user not found!" }), { status: 404 });

        const url = new URL(request.url);
        const rpID = url.hostname;

        const options = await generateRegistrationOptions({
          rpID,
          rpName: "Astik Biometric Verification",
          attestationType: "none",
          userName: user.username,
          timeout: 60_000,
        });

        challengeStore[userId] = options.challenge;
        return Response.json({ options });
      },
    },
  },
});
