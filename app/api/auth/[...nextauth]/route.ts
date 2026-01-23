// app/api/auth/[...nextauth]/route.ts

// Use Node-style import to reach the root file
const { auth } = require('../../../../../auth');

export { auth as GET, auth as POST };
