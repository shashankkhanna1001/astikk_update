import { createFileRoute } from "@tanstack/react-router";
import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { userStore, challengeStore } from "@/lib/auth-store.server";

export const Route = createFileRoute("/api/login-verify")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { userId, cred } = await request.json();
        const user = userStore[userId];
        if (!user) return new Response(JSON.stringify({ error: "user not found!" }), { status: 404 });

        const url = new URL(request.url);
        const challenge = challengeStore[userId];

        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const passkey: any = (user as any).passkey;
          if (!passkey) return Response.json({ error: "no passkey registered" }, { status: 400 });

          const result = await verifyAuthenticationResponse({
            expectedChallenge: challenge,
            expectedOrigin: url.origin,
            expectedRPID: url.hostname,
            response: cred,
            // Support both old (authenticator) and new (credential) APIs
            credential: passkey.credential ?? passkey,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } as any);

          if (!result.verified) return Response.json({ error: "verification failed" });
          return Response.json({ success: true, userId, username: user.username });
        } catch (e) {
          return Response.json({ error: (e as Error).message }, { status: 400 });
        }
      },
    },
  },
});
