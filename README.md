# Obsidian Unique Note Plugin

노트 이름 중복을 방지하고 중복 시 알림을 표시하는 Obsidian 플러그인입니다.

An Obsidian plugin that prevents duplicate note names and displays notifications when duplicates are detected.

## Features / 기능

- **중복 감지 (Duplicate Detection)**: 새로운 노트를 생성하거나 기존 노트의 이름을 변경할 때 자동으로 중복 여부를 확인합니다.
- **즉시 알림 (Instant Notification)**: 중복된 노트 이름이 발견되면 경고 메시지와 함께 중복된 파일의 경로를 표시합니다.
- **실시간 모니터링 (Real-time Monitoring)**: vault 내의 모든 마크다운 파일을 실시간으로 모니터링합니다.

## Installation / 설치

### Manual Installation / 수동 설치

1. 이 저장소를 클론하거나 다운로드합니다.
2. `npm install`을 실행하여 의존성을 설치합니다.
3. `npm run build`를 실행하여 플러그인을 빌드합니다.
4. `main.js`와 `manifest.json` 파일을 Obsidian vault의 `.obsidian/plugins/obsidian-unique-note-plugin/` 폴더에 복사합니다.
5. Obsidian 설정에서 플러그인을 활성화합니다.

```bash
npm install
npm run build
```

## Usage / 사용법

플러그인을 활성화하면 자동으로 작동합니다. 별도의 설정이 필요하지 않습니다.

Once the plugin is enabled, it works automatically. No additional configuration is required.

- 새로운 노트를 생성하거나 기존 노트의 이름을 변경할 때, 동일한 이름의 노트가 이미 존재하면 알림이 표시됩니다.
- 알림에는 중복된 노트의 전체 경로가 포함됩니다.

## Development / 개발

```bash
# 개발 모드로 실행 (파일 변경 감지)
npm run dev

# 프로덕션 빌드
npm run build
```

## License

MIT

## Author

User
