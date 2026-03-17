import { Config, readConfig } from "../config";
import { getAllUsers } from "../lib/db/queries/users";
import { User } from "../lib/db/schema";

export async function handlerUsers(cmdName: string) {
    const config: Config = readConfig();
    const users: User[] = await getAllUsers();
    users.forEach((user: User) => {
        console.log(`* ${user.name}${user.name === config.currentUserName ? " (current)" : ""}`);
    });
}
