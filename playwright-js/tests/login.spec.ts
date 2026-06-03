import { test, expect } from '../custom-test';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

test('checks the MLB games ribbon', async ({ page, sauceVisual }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
await page.locator('div.p-mini-scoreboard').waitFor({ timeout: 15000 });

    await sauceVisual.visualCheck("Games Ribbon", {
        clipSelector: 'div.p-mini-scoreboard'
    });

    // Save component screenshot
    const screenshot = await page.locator('div.p-mini-scoreboard').screenshot();
    const screenshotPath = path.join('/tmp', 'games-ribbon.png');
    fs.writeFileSync(screenshotPath, screenshot);

    // Pass to Gemini CLI for AI evaluation
    const result = execSync(
        `gemini -p "Does this games ribbon show game scores, team abbreviations, and game times in the correct position? Reply with PASS or FAIL and a brief reason." < ${screenshotPath}`
    ).toString();

    console.log('AI Result:', result);
    expect(result).toContain('PASS');
});
