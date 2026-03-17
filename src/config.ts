import fs from "fs";
import os from "os";
import path from "path";
import { keysToCamel, keysToSnake } from "./caseUtils";

const CONFIG_FILE_NAME = '.gatorconfig.json';

export type Config = {
    dbUrl: string;
    currentUserName?: string;
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), CONFIG_FILE_NAME);
}

export function setUser(config: Config, currentUserName: string): void {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(keysToSnake({ ...config, currentUserName })));
}

export function readConfig(): Config {
    const configFile = fs.readFileSync(getConfigFilePath(), { encoding: 'utf-8' });
    return keysToCamel(JSON.parse(configFile));
}

export function setUserToConfig(username: string): Config {
  setUser(readConfig(), username);
  return readConfig();
}
