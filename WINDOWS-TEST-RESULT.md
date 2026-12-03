# Windows compatibility test — 2026-12-02

Host: `IEASY-DEV` (Windows 10.0.26300.9974), user `iEasy`  
Location: `C:\Users\iEasy\Documents\skynet\prompt`  
Python: `C:\Users\iEasy\AppData\Local\Programs\Python\Python312\python.exe` 3.12.10  
Dependencies: `prompt_toolkit 3.0.53`, `rich 15.0.0`

## Results

| Check | Command | Result |
|---|---|---|
| Unit tests | `python tests\run.py` | **33/33 passed**, exit 0 |
| Selftest | `python psup selftest` | ok, 69 prompts, 9 scenes, 50 official |
| CLI list | `python psup list --limit 3` | passed, Chinese output intact |
| CLI show | `python psup show fx-outcome-01` | passed, full text/author/source |
| Windows wrapper | `psup.cmd selftest` | passed, exit 0 |
| Windows wrapper | `psup.cmd list --limit 2` | passed |

## Notes

- The plain `python` command in this SSH session points to the Microsoft Store
  alias, not the installed interpreter. `psup.cmd` resolves
  `%LOCALAPPDATA%\Programs\Python\Python312\python.exe` directly.
- `py` launcher is not installed; do not rely on `py -3`.
- Interactive TUI selector was not exercised over a non-TTY SSH session. Run
  `psup.cmd` in Windows Terminal for that check.
- Adapter tests (opencode/DSH) are outside this run.
