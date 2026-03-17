import { Config, setUserToConfig } from "../config";
import { createUser, getUserByName } from "../lib/db/queries/users.js";

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length < 1) {
        console.error("missing username");
        process.exit(1);
    }
    const username = args[0];

    let user = await getUserByName(username);
    if (user != null) {
        throw new Error(`${username} was already registered.`)
    }

    user = await createUser(username);
    if (!user) {
        console.error("failed to register user %s", username);
        process.exit(1);
    }

    const config: Config = setUserToConfig(username);
    console.log("registered and logged in as %s", config.currentUserName);
}
