import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    const disposable = vscode.commands.registerCommand('git-commit-ai.helloWorld', async () => {
        const gitExtension = vscode.extensions.getExtension('vscode.git')?.exports;
        if (!gitExtension) {
            vscode.window.showErrorMessage('Git extension not found');
            return;
        }

        const git = gitExtension.getAPI(1);
		const repository = git.repositories[0];
		
		if (!repository) {
			vscode.window.showErrorMessage('No Git repository found');
			return;
		}

		// Get the changes
		const changes = await repository.diff(true);
		
	
		

        // Mostramos en el commit box
        repository.inputBox.value = changes;
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
