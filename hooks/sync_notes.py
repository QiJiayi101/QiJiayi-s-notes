"""Refresh reviewed local notes before builds; clones use committed docs."""
import importlib.util
import json
from pathlib import Path

def on_pre_build(config):
    root = Path(config.config_file_path).resolve().parent
    spec = importlib.util.spec_from_file_location('note_publication_sync', root/'scripts/sync_notes.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    module.sync(root)

def on_serve(server, config, builder):
    root = Path(config.config_file_path).resolve().parent
    manifest = json.loads((root/'publish-manifest.json').read_text(encoding='utf-8'))
    parents = {(root/n['source']).parent for n in manifest['notes'] if (root/n['source']).is_file()}
    for parent in sorted(parents):
        server.watch(str(parent), recursive=False)
    server.watch(str(root/'scripts'), recursive=False)
    return server
