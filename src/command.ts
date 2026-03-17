import { Config, readConfig } from "./config";
import { getUserByName } from "./lib/db/queries/users";
import { User } from "./lib/db/schema";

export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;
export type UserCommandHandler = (cmdName: string, user: User, ...args: string[]) => Promise<void>;
export type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;
export type CommandsRegistry = Record<string, CommandHandler>;

export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
  registry[cmdName] = handler;
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
  const handler = registry[cmdName];
  if (!handler) {
    throw new Error(`unknown command: ${cmdName}`);
  }
  await handler(cmdName, ...args);
}

export const middlewareLoggedIn: middlewareLoggedIn = (handler: UserCommandHandler) => {
  return async (cmdName: string, ...args: string[]) => {
      const config: Config = readConfig();
      const loggedInUserName = config.currentUserName;
      if (loggedInUserName == null) {
          throw new Error('not logged in');
      }
  
      const user = await getUserByName(loggedInUserName);
      if (user == null) {
          throw new Error('user not found');
      }
      await handler(cmdName, user, ...args);
  };
};
