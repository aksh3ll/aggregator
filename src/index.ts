import { argv } from 'node:process';
import { handlerLogin } from "./handlers/login";
import { handlerRegister } from "./handlers/register";
import { handlerReset } from "./handlers/reset";
import { handlerUsers } from "./handlers/users";
import { handlerAgg } from "./handlers/agg";
import { handlerAddfeed } from "./handlers/addfeed";
import { handlerFollow } from './handlers/follow';
import { handlerFollowing } from './handlers/following';
import { handlerUnfollow } from './handlers/unfollow';
import { handlerBrowse } from './handlers/browse';
import { CommandsRegistry, middlewareLoggedIn, registerCommand, runCommand } from './command';
import { handlerFeeds } from './handlers/feeds';

const registry: CommandsRegistry = {};


async function main() {
  console.log("Gator v0.01");
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddfeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, 'follow', middlewareLoggedIn(handlerFollow));
  registerCommand(registry, 'following', middlewareLoggedIn(handlerFollowing));
  registerCommand(registry, 'unfollow', middlewareLoggedIn(handlerUnfollow));
  registerCommand(registry, 'browse', middlewareLoggedIn(handlerBrowse));
  registerCommand(registry, 'help', async () => {
    console.log("Available commands:");
    for (const cmd in registry) {
      console.log(`- ${cmd}`);
    }
  });
  
  const [cmd, ...args] = argv.slice(2);
  try {
    await runCommand(registry, cmd, ...args);
  } catch (err) {
    if (err instanceof Error) {
      console.log('Error: %s', err.message);
    } else {
      console.log(err);
    }
    process.exit(1);
  }
  process.exit(0);
}

main();
