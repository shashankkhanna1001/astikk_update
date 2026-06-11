import { createFileRoute } from "@tanstack/react-router";
import { verifyRegistrationResponse } from "@simplewebauthn/server";
import { userStore, challengeStore } from "@/lib/auth-store.server";

export const Route = createFileRoute("/api/register-verify")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { userId, cred } = await request.json();
        const user = userStore[userId];
        if (!user) return new Response(JSON.stringify({ error: "user not found!" }), { status: 404 });

        const url = new URL(request.url);
        const rpID = url.hostname;
        const expectedOrigin = url.origin;
        const challenge = challengeStore[userId];

        try {
          const result = await verifyRegistrationResponse({
            expectedChallenge: challenge,
            expectedOrigin,
            expectedRPID: rpID,
            response: cred,
          });

          if (!result.verified) return Response.json({ error: "could not verify" });
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (userStore[userId] as any).passkey = result.registrationInfo;
          return Response.json({ verified: true });
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 });
        }
      },
    },
  },
});
