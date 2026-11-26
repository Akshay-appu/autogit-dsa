import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { BUILTIN_PROBLEMS, DsaProblem } from './problems';

type ProblemStatus = 'todo' | 'solved' | 'revise';
type LangKey = 'py' | 'cpp' | 'java' | 'js' | 'ts';

const STATUS_KEY = 'autogitDsa.statuses';
const CUSTOM_KEY = 'autogitDsa.customProblems';
const LANG_KEY = 'autogitDsa.defaultLang';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'problem';
}

function getStarterTemplate(problem: DsaProblem, lang: LangKey): string {
  const c = lang === 'py' ? '#' : '//';
  const header = [
    `${c} Problem: ${problem.title}`,
    `${c} Platform: ${problem.platform} | Difficulty: ${problem.difficulty}`,
    `${c} Topic: ${problem.topic}`,
    `${c} Link: ${problem.url}`,
    `${c} Approach / Notes:`,
    `${c} Time Complexity: O()`,
    `${c} Space Complexity: O()`,
    ''
  ].join('\n');

  switch (lang) {
    case 'py':
      return `${header}\ndef solve():\n    pass\n\nif __name__ == "__main__":\n    solve()\n`;
    case 'cpp':
      return `${header}\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    return 0;\n}\n`;
    case 'java':
      return `${header}\npublic class Solution {\n    public static void main(String[] args) {\n        \n    }\n}\n`;
    case 'ts':
      return `${header}\nexport function solve(): void {\n  \n}\n`;
    default:
      return `${header}\nfunction solve() {\n  \n}\n\nsolve();\n`;
  }
}

class TopicNode extends vscode.TreeItem {
  constructor(
    public readonly topic: string,
    solvedCount: number,
    totalCount: number
  ) {
    super(topic, vscode.TreeItemCollapsibleState.Collapsed);
    this.description = `${solvedCount}/${totalCount}`;
    this.iconPath = new vscode.ThemeIcon('folder');
    this.contextValue = 'topic';
  }
}

class ProblemNode extends vscode.TreeItem {
  constructor(
    public readonly problem: DsaProblem,
    public readonly status: ProblemStatus
  ) {
    super(problem.title, vscode.TreeItemCollapsibleState.None);
    this.description = `${problem.platform} • ${problem.difficulty}`;
    this.tooltip = `${problem.title}\n${problem.url}\nStatus: ${status.toUpperCase()}`;
    this.contextValue = 'problem';

    if (status === 'solved') {
      this.iconPath = new vscode.ThemeIcon('pass-filled', new vscode.ThemeColor('charts.green'));
    } else if (status === 'revise') {
      this.iconPath = new vscode.ThemeIcon('history', new vscode.ThemeColor('charts.yellow'));
    } else {
      this.iconPath = new vscode.ThemeIcon('circle-outline');
    }

    this.command = {
      command: 'autogit-dsa.openProblem',
      title: 'Open Problem Workspace',
      arguments: [problem]
    };
  }
}

class DsaTreeProvider implements vscode.TreeDataProvider<vscode.TreeItem> {
  private readonly _onDidChangeTreeData = new vscode.EventEmitter<vscode.TreeItem | undefined | void>();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  constructor(private readonly context: vscode.ExtensionContext) {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getAllProblems(): DsaProblem[] {
    const custom = this.context.globalState.get<DsaProblem[]>(CUSTOM_KEY, []);
    return [...BUILTIN_PROBLEMS, ...custom];
  }

  getStatuses(): Record<string, ProblemStatus> {
    return this.context.globalState.get<Record<string, ProblemStatus>>(STATUS_KEY, {});
  }

  getTreeItem(element: vscode.TreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: vscode.TreeItem): vscode.TreeItem[] {
    const allProblems = this.getAllProblems();
    const statuses = this.getStatuses();

    if (!element) {
      const topics = Array.from(new Set(allProblems.map((p) => p.topic)));
      return topics.map((topic) => {
        const items = allProblems.filter((p) => p.topic === topic);
        const solvedCount = items.filter((p) => statuses[p.id] === 'solved').length;
        return new TopicNode(topic, solvedCount, items.length);
      });
    }

    if (element instanceof TopicNode) {
      return allProblems
        .filter((p) => p.topic === element.topic)
        .map((p) => new ProblemNode(p, statuses[p.id] || 'todo'));
    }

    return [];
  }
}

function extractProblem(arg?: DsaProblem | ProblemNode): DsaProblem | undefined {
  if (!arg) {
    return undefined;
  }
  return arg instanceof ProblemNode ? arg.problem : arg;
}

async function openProblemWorkspace(
  context: vscode.ExtensionContext,
  problem: DsaProblem,
  openInBrowser: boolean
): Promise<void> {
  if (openInBrowser) {
    await vscode.env.openExternal(vscode.Uri.parse(problem.url));
  }

  const folder = vscode.workspace.workspaceFolders?.[0];
  if (!folder) {
    vscode.window.showWarningMessage(
      'Open a workspace folder in VS Code first so AutoGit DSA can create your solution file.'
    );
    return;
  }

  const lang = context.globalState.get<LangKey>(LANG_KEY, 'py');
  const fileName = lang === 'java' ? 'Solution.java' : `solution.${lang}`;
  const problemDir = path.join(
    folder.uri.fsPath,
    'dsa',
    slugify(problem.topic),
    slugify(problem.title)
  );
  const filePath = path.join(problemDir, fileName);

  fs.mkdirSync(problemDir, { recursive: true });
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, getStarterTemplate(problem, lang), 'utf8');
  }

  const doc = await vscode.workspace.openTextDocument(filePath);
  await vscode.window.showTextDocument(doc, { preview: false });
}

export function activate(context: vscode.ExtensionContext) {
  const treeProvider = new DsaTreeProvider(context);
  const treeView = vscode.window.createTreeView('autogitDsaProblems', {
    treeDataProvider: treeProvider
  });

  // Command 1: Open local solution file + official website link
  const openCmd = vscode.commands.registerCommand(
    'autogit-dsa.openProblem',
    async (arg?: DsaProblem | ProblemNode) => {
      const problem = extractProblem(arg);
      if (!problem) {
        return;
      }
      await openProblemWorkspace(context, problem, true);
    }
  );

  // Command 2: Open website link only (inline globe button)
  const openExtCmd = vscode.commands.registerCommand(
    'autogit-dsa.openExternal',
    async (arg?: DsaProblem | ProblemNode) => {
      const problem = extractProblem(arg);
      if (!problem) {
        return;
      }
      await vscode.env.openExternal(vscode.Uri.parse(problem.url));
    }
  );

  // Command 3: Cycle problem status (todo -> solved -> revise -> todo)
  const toggleCmd = vscode.commands.registerCommand(
    'autogit-dsa.toggleStatus',
    async (arg?: DsaProblem | ProblemNode) => {
      const problem = extractProblem(arg);
      if (!problem) {
        return;
      }
      const statuses = { ...treeProvider.getStatuses() };
      const current = statuses[problem.id] || 'todo';
      const next: ProblemStatus =
        current === 'todo' ? 'solved' : current === 'solved' ? 'revise' : 'todo';
      statuses[problem.id] = next;
      await context.globalState.update(STATUS_KEY, statuses);
      treeProvider.refresh();
      vscode.window.showInformationMessage(`${problem.title} marked as ${next.toUpperCase()}.`);
    }
  );

  // Command 4: Add any custom problem URL (LeetCode, GFG, HackerRank, College Labs)
  const addCustomCmd = vscode.commands.registerCommand('autogit-dsa.addCustom', async () => {
    const title = await vscode.window.showInputBox({
      prompt: 'Enter problem title (e.g., Merge Intervals)'
    });
    if (!title) {
      return;
    }

    const url = await vscode.window.showInputBox({
      prompt: 'Paste the official problem URL (https://...)'
    });
    if (!url || !url.startsWith('http')) {
      vscode.window.showErrorMessage('Please enter a valid URL starting with http:// or https://');
      return;
    }

    const topic =
      (await vscode.window.showInputBox({
        prompt: 'Enter DSA topic folder name',
        value: 'Custom Practice'
      })) || 'Custom Practice';

    const platform = url.includes('leetcode.com')
      ? 'LeetCode'
      : url.includes('geeksforgeeks.org')
        ? 'GeeksforGeeks'
        : url.includes('hackerrank.com')
          ? 'HackerRank'
          : 'Custom';

    const newProblem: DsaProblem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      topic: topic.trim(),
      platform,
      difficulty: 'Medium',
      url: url.trim()
    };

    const existing = context.globalState.get<DsaProblem[]>(CUSTOM_KEY, []);
    await context.globalState.update(CUSTOM_KEY, [...existing, newProblem]);
    treeProvider.refresh();
    await openProblemWorkspace(context, newProblem, false);
  });

  // Command 5: Choose default coding language
  const setLangCmd = vscode.commands.registerCommand('autogit-dsa.setLanguage', async () => {
    const picked = await vscode.window.showQuickPick(
      [
        { label: 'Python (.py)', value: 'py' as LangKey },
        { label: 'C++ (.cpp)', value: 'cpp' as LangKey },
        { label: 'Java (.java)', value: 'java' as LangKey },
        { label: 'JavaScript (.js)', value: 'js' as LangKey },
        { label: 'TypeScript (.ts)', value: 'ts' as LangKey }
      ],
      { placeHolder: 'Select default language for new DSA solution files' }
    );
    if (!picked) {
      return;
    }
    await context.globalState.update(LANG_KEY, picked.value);
    vscode.window.showInformationMessage(`AutoGit DSA default language set to ${picked.label}`);
  });

  // Built-in hook for Step 2 (Browser Extension -> vscode://AkshayKumarKN.autogit-dsa/open?...)
  const uriHandler = vscode.window.registerUriHandler({
    async handleUri(uri: vscode.Uri) {
      if (uri.path !== '/open') {
        return;
      }
      const params = new URLSearchParams(uri.query);
      const title = params.get('title');
      const url = params.get('url');
      if (!title || !url) {
        return;
      }
      const topic = params.get('topic') || 'Browser Imports';
      const platform = url.includes('leetcode.com')
        ? 'LeetCode'
        : url.includes('geeksforgeeks.org')
          ? 'GeeksforGeeks'
          : url.includes('hackerrank.com')
            ? 'HackerRank'
            : 'Custom';

      const imported: DsaProblem = {
        id: `uri-${slugify(title)}`,
        title,
        topic,
        platform,
        difficulty: 'Medium',
        url
      };

      const existing = context.globalState.get<DsaProblem[]>(CUSTOM_KEY, []);
      if (!existing.some((p) => p.url === imported.url)) {
        await context.globalState.update(CUSTOM_KEY, [...existing, imported]);
        treeProvider.refresh();
      }
      await openProblemWorkspace(context, imported, false);
    }
  });

  context.subscriptions.push(
    treeView,
    openCmd,
    openExtCmd,
    toggleCmd,
    addCustomCmd,
    setLangCmd,
    uriHandler
  );
}

export function deactivate() {}