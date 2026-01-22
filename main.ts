import { Plugin, TFile, Notice } from 'obsidian';

export default class UniqueNotePlugin extends Plugin {
	async onload() {
		// 파일 생성 시 중복 체크
		this.registerEvent(
			this.app.vault.on('create', (file) => {
				if (file instanceof TFile && file.extension === 'md') {
					this.checkDuplicateName(file);
				}
			})
		);

		// 파일 이름 변경 시 중복 체크
		this.registerEvent(
			this.app.vault.on('rename', (file, oldPath) => {
				if (file instanceof TFile && file.extension === 'md') {
					this.checkDuplicateName(file);
				}
			})
		);
	}

	checkDuplicateName(currentFile: TFile): void {
		const currentName = currentFile.basename; // 확장자 제외한 파일 이름
		const allFiles = this.app.vault.getMarkdownFiles();

		const duplicates = allFiles.filter(file =>
			file.basename === currentName && file.path !== currentFile.path
		);

		if (duplicates.length > 0) {
			const duplicatePaths = duplicates.map(f => f.path).join('\n• ');
			new Notice(
				`⚠️ 노트 이름이 중복됩니다!\n\n"${currentName}" 이름을 가진 노트가 이미 존재합니다:\n• ${duplicatePaths}`,
				10000 // 10초 동안 표시
			);
		}
	}

	onunload() {
		// 플러그인 비활성화 시 정리 작업
	}
}
