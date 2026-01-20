// @claude: This file handles user authentication - be careful with security
// @claude: The JWT secret must come from environment variables, never hardcode

import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

/* @claude: Rate limit is set to 100 requests per minute per user */
const RATE_LIMIT = 100;

// Regular comment - won't show up in Claude's context
function authenticate(token: string) {
  return jwt.verify(token, JWT_SECRET);
}

// @claude: TODO: Add refresh token rotation before production
export function createToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET!, { expiresIn: "1h" });
}

export function validateToken(token: string): { userId: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET!) as { userId: string };
  } catch {
    return null;
  }
}
