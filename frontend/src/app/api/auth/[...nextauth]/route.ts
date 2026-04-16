import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "user@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          // This calls the backend running at localhost:5000 (via the Docker network or Next config proxy)
          // Adjust NEXT_PUBLIC_API_URL or use a hardcoded internal endpoint if the API proxy isn't caught by NextAuth server runtime
          const url = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
          const res = await fetch(url + '/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
            headers: { "Content-Type": "application/json" }
          });
          const data = await res.json();
          if (res.ok && data.token) {
            return { id: "1", name: "User", email: credentials.email, token: data.token }; // Adapt based on actual backend response
          }
          return null;
        } catch (e) {
          return null;
        }
      }
    })
  ],
  session: { strategy: "jwt" as const },
  pages: { signIn: '/login' }
};
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };