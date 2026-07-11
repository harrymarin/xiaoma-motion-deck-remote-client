#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: ./install.sh <codex|claude|gemini|cursor> [--dry-run]"
}

host="${1:-}"
mode="${2:-}"
if [[ -z "$host" || ( -n "$mode" && "$mode" != "--dry-run" ) ]]; then
  usage
  exit 2
fi

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source_dir="$root/client/skills/xiaoma-motion-deck"

case "$host" in
  codex)
    destination="${CODEX_HOME:-$HOME/.codex}/skills/xiaoma-motion-deck"
    config="$root/client/configs/codex.config.toml"
    ;;
  claude)
    destination="$HOME/.claude/skills/xiaoma-motion-deck"
    config="$root/client/configs/claude.mcp.json"
    ;;
  gemini)
    destination="$HOME/.gemini/skills/xiaoma-motion-deck"
    config="$root/client/configs/gemini.settings.template.json"
    ;;
  cursor)
    destination="$HOME/.cursor/skills/xiaoma-motion-deck"
    config="$root/client/configs/cursor.mcp.json"
    ;;
  *)
    usage
    exit 2
    ;;
esac

if [[ "$mode" == "--dry-run" ]]; then
  printf 'Skill source: %s\nSkill destination: %s\nMCP template: %s\n' "$source_dir" "$destination" "$config"
  exit 0
fi

if [[ -e "$destination" ]]; then
  if diff -qr "$source_dir" "$destination" >/dev/null; then
    echo "Skill is already installed and identical: $destination"
  else
    echo "Refusing to overwrite a different existing Skill: $destination" >&2
    echo "Back it up or remove it explicitly, then run this installer again." >&2
    exit 1
  fi
else
  mkdir -p "$(dirname "$destination")"
  cp -R "$source_dir" "$destination"
  echo "Installed Skill: $destination"
fi

echo "Review and merge this MCP template without replacing your full config:"
echo "$config"
echo "Set XIAOMA_HTTP_BEARER_TOKEN privately, then start a new AI task."

