import { getAuthHandler } from '../../../lib/auth'; // 3 levels up to app/lib/auth.ts

const handler = getAuthHandler();

export { handler as GET, handler as POST };