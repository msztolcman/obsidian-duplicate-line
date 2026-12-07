import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting } from 'obsidian';

export default class DuplicateLine extends Plugin {
	async onload() {
		// This adds a simple command that can be triggered anywhere
		this.addCommand({
			id: 'duplicate-line',
			name: 'Duplicate line',
			editorCallback: (editor: Editor, view: MarkdownView) => {
			    if (editor.somethingSelected()) {
				    const from = editor.getCursor('from');
				    const to = editor.getCursor('to');
				    const selectedData = editor.getSelection();
				    const start = editor.posToOffset(to);
				
				    editor.replaceRange(selectedData, from);
				    editor.setSelection(
				        editor.offsetToPos(start),
				        editor.offsetToPos(start + selectedData.length)
				    );
			    } else {
			        const cur = editor.getCursor();
			        const line = editor.getLine(cur.line);
			        
					editor.replaceRange('\n' + line, { line: cur.line, ch: line.length });
			        editor.setCursor({ line: cur.line + 1, ch: cur.ch });
			    }
			}
		});
	}

	onunload() {
	}
}

