.PHONY: setup format check test build run clean

# Pastikan binary di ~/.bun/bin selalu terbaca di semua target & step GitHub Actions
export PATH := $(HOME)/.bun/bin:$(PATH)

# 1. Deteksi stack runtime otomatis berdasarkan file manifest di root
DETECTED_STACK := $(shell \
	if [ -f "go.mod" ]; then echo "go"; \
	elif [ -f "Cargo.toml" ]; then echo "rust"; \
	elif [ -f "bun.lock" ] || [ -f "bun.lockb" ]; then echo "bun"; \
	elif [ -f "pnpm-lock.yaml" ]; then echo "pnpm"; \
	elif [ -f "pyproject.toml" ] || [ -f "requirements.txt" ]; then echo "python"; \
	elif [ -f "package.json" ]; then echo "node"; \
	else echo "unknown"; fi)

# 2. Variable Override (bisa ditimpa via environment atau argumen: make check STACK=go)
STACK ?= $(DETECTED_STACK)

setup:
	@echo "📦 Menyiapkan dependensi untuk stack: $(STACK)..."
	@case "$(STACK)" in \
		"go") go mod download ;; \
		"rust") cargo fetch ;; \
		"bun") \
			if ! command -v bun >/dev/null 2>&1; then \
				curl -fsSL https://bun.sh/install | bash; \
			fi; \
			bun install --frozen-lockfile ;; \
		"pnpm") \
			if ! command -v pnpm >/dev/null 2>&1; then npm i -g pnpm; fi; \
			pnpm install --frozen-lockfile ;; \
		"node") npm ci ;; \
		"python") pip install -r requirements.txt ;; \
		*) echo "⚠️ Stack belum dikenali atau konfigurasi custom diperlukan." ;; \
	esac

format:
	@echo "✨ Memformat kode sumber ($(STACK))..."
	@case "$(STACK)" in \
		"go") gofmt -s -w . ;; \
		"rust") cargo fmt ;; \
		"bun") bun run format ;; \
		"pnpm") pnpm format ;; \
		"node") npm run format ;; \
		"python") ruff format . ;; \
		*) echo "❌ Formatter tidak ditemukan untuk stack $(STACK)." && exit 1 ;; \
	esac

check:
	@echo "🔍 Menjalankan lint & typecheck ($(STACK))..."
	@case "$(STACK)" in \
		"go") go vet ./... ;; \
		"rust") cargo clippy --all-targets -- -D warnings ;; \
		"bun") bun run check ;; \
		"pnpm") pnpm check ;; \
		"node") npm run check ;; \
		"python") ruff check . ;; \
		*) echo "❌ Linter/typechecker tidak ditemukan untuk stack $(STACK)." && exit 1 ;; \
	esac

test:
	@echo "🧪 Menjalankan pengujian standar ($(STACK))..."
	@case "$(STACK)" in \
		"go") go test -v ./... ;; \
		"rust") cargo test ;; \
		"bun") bun run test ;; \
		"pnpm") pnpm test ;; \
		"node") npm test ;; \
		"python") pytest ;; \
		*) echo "❌ Runner pengujian tidak ditemukan." && exit 1 ;; \
	esac

build:
	@echo "🏗️ Membangun artefak produksi ($(STACK))..."
	@case "$(STACK)" in \
		"go") go build -o bin/app . ;; \
		"rust") cargo build --release ;; \
		"bun") bun run build ;; \
		"pnpm") pnpm build ;; \
		"node") npm run build ;; \
		"python") python -m compileall . ;; \
		*) echo "❌ Perintah build tidak ditemukan." && exit 1 ;; \
	esac

run:
	@case "$(STACK)" in \
		"go") go run . ;; \
		"rust") cargo run ;; \
		"bun") bun run dev ;; \
		"pnpm") pnpm dev ;; \
		"node") npm run dev ;; \
		"python") python main.py ;; \
	esac

clean:
	@case "$(STACK)" in \
		"go") rm -rf bin/ ;; \
		"rust") cargo clean ;; \
		"bun"|"pnpm"|"node") rm -rf dist dist-ui .cache node_modules/.cache ;; \
		"python") rm -rf __pycache__ .pytest_cache dist build ;; \
	esac