import { Config, setUserToConfig } from "../config";
import { getUserByName } from "../lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length < 1) {
        throw new Error('missing username');
    }
    const username = args[0];

    let user = await getUserByName(username);
    if (user == null) {
        throw new Error(`${username} is not a registered user.`)
    }
    const config: Config = setUserToConfig(username) 
    console.log("logged in as %s", config.currentUserName);
}
