import * as crypto from "node:crypto"

export function generateValidationCode() {
 return crypto.randomBytes(64).toString("hex");
}