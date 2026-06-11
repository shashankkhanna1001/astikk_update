import { createFileRoute } from "@tanstack/react-router";
import { userStore } from "@/lib/auth-store.server";

export const Route = createFileRoute("/api/register")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { username, password } = await request.json();
        if (!username || !password) {
          return new Response(JSON.stringify({ error: "username/password required" }), { status: 400 });
        }
        const id = `user_${Date.now()}`;
        userStore[id] = { id, username, password };
        return Response.json({ id });
      },
    },
  },
});
