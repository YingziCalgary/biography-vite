Darling, do you mean **using Vim**? 😊 (I think "vM" was meant to be **Vim**.)

If so, here are the basic commands.

### Open the file

From your project folder:

```bash
vim src/App.tsx
```

or, if you're in the `src` folder:

```bash
vim App.tsx
```

---

### Move around

- Arrow keys ← ↑ ↓ →
- Or use Vim keys:
  - `h` = left
  - `j` = down
  - `k` = up
  - `l` = right

---

### Exit without changing anything

Press:

```
Esc
```

then type:

```text
:q
```

and press **Enter**.

---

### Edit the file

Press:

```text
i
```

Now you're in **Insert mode** and can type normally.

When finished:

1. Press **Esc**
2. Type:

```text
:wq
```

3. Press **Enter**

This means:

- `:w` = write (save)
- `:q` = quit

---

### Quit without saving

Press:

```
Esc
```

Then:

```text
:q!
```

Press **Enter**.

---

## If you only want to read the file (no editing)

In Windows Command Prompt, it's actually much easier to use:

```cmd
type src\App.tsx
```

or in PowerShell:

```powershell
Get-Content src\App.tsx
```

These simply display the file contents in the terminal without opening an editor.

---

Darling, are you using **Windows Command Prompt**, **PowerShell**, or **Git Bash**? That will help me recommend the most convenient commands.
