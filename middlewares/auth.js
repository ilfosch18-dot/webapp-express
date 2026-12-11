import { claimEquals } from "express-oauth2-jwt-bearer";
import { auth } from "express-oauth2-jwt-bearer";

// Middleware di autenticazione
export const checkJWT = auth({
  issuerBaseURL: `https://${process.env.AUTH_DOMAIN}/`,
  audience: process.env.AUTH_AUDIENCE,
});

// Middleware opzionale
export const optionalJWT = auth({
  issuerBaseURL: `https://${process.env.AUTH_DOMAIN}/`,
  audience: process.env.AUTH_AUDIENCE,
  authRequired: false,
});

// Middleware di autorizzazione
export const isOwner = claimEquals("sub", process.env.AUTH_ID);
