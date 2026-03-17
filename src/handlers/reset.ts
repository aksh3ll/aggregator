import { resetUsers } from "../lib/db/queries/users.js";

export async function handlerReset(cmdName: string) {
    await resetUsers();
    console.log("Users were reseted.");
}
