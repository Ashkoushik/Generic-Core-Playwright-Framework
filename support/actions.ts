// support/actions.ts
// Reusable, logged, step-wrapped actions. Accept a Locator so any project can use them.
import type { Locator, Page } from '@playwright/test';
import { runStep } from './error-handler';

export const actions = {
  click: (page: Page, target: Locator, name: string) =>
    runStep(page, `Click ${name}`, () => target.click()),

  fill: (page: Page, target: Locator, value: string, name: string) =>
    runStep(page, `Fill ${name}`, () => target.fill(value)),

  selectOption: (page: Page, target: Locator, option: string, name: string) =>
    runStep(page, `Select "${option}" in ${name}`, () => target.selectOption(option)),

  check: (page: Page, target: Locator, name: string) =>
    runStep(page, `Check ${name}`, () => target.check()),

  hover: (page: Page, target: Locator, name: string) =>
    runStep(page, `Hover ${name}`, () => target.hover()),

  uploadFile: (page: Page, target: Locator, filePath: string, name: string) =>
    runStep(page, `Upload file to ${name}`, () => target.setInputFiles(filePath)),

  goto: (page: Page, path: string) => runStep(page, `Open ${path}`, () => page.goto(path)),
};
