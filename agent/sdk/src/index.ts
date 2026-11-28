import { execa } from "execa";

export class Agent {
    async run(message: string) {
        return execa("codex", ["exec", "--", message], {
            stdio: "inherit",
        });
    }
}
