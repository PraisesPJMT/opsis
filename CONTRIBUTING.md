# 🤝 Contributing to Opsis

Thanks for helping improve **Opsis** 🚀

Before contributing, please read this guide carefully.

---

## 📌 First Steps

```bash id="setup1"
git clone https://github.com/praisespjmt/opsis.git
cd opsis
npm install
npm run dev
```

---

## 🛠 Issue First Workflow (Important)

Before starting work:

👉 Check existing issues
👉 Or create one:

* 🐛 Bug report → [`Bug Report`](./.github/ISSUE_TEMPLATE/bug.md)
* 💡 Feature request → [`Feature Request`](./.github/ISSUE_TEMPLATE/feature.md)

This helps avoid duplicate work.

---

## 🌿 Branching Strategy

Use descriptive prefixes:

* `feat/...` → new features
* `fix/...` → bug fixes
* `ref/...` → refactoring
* `docs/...` → documentation

### Example:

```bash id="branch1"
feat/add-analog-clock
fix/dropdown-outside-click
ref/clean-search-bar
```

---

## 📝 Commit Convention

We use **Conventional Commits**:

```bash id="commit1"
feat: add compact date style
fix: resolve dropdown close bug
ref: simplify clock logic
docs: update README
```

### Types:

* `feat:` new feature
* `fix:` bug fix
* `ref:` refactor
* `docs:` documentation
* `chore:` maintenance

---

## 📦 Pull Requests

Before opening a PR:

### ✅ Requirements

* Link related issue (if applicable)
* Ensure build passes (`npm run build`)
* Follow commit conventions
* Add screenshots for UI changes

---

### 🔗 PR Template (auto-applied)

See: [`PULL_REQUEST_TEMPLATE.md`](./.github/PULL_REQUEST_TEMPLATE.md)

---

## 🎯 Code Standards

* TypeScript first
* Functional React components only
* TailwindCSS for styling
* Keep components small and reusable
* Avoid unnecessary re-renders

---

## 🧪 Testing Checklist

Before submitting:

* [ ] Works in Chrome
* [ ] Works in Firefox
* [ ] No console errors
* [ ] Settings persist correctly
* [ ] UI responsive

---

## 💡 Suggestions & Ideas

Open an issue:

* 🧠 Feature ideas
* 🎨 UI/UX improvements
* ⚡ Performance optimizations

---

## 🔐 Security Issues

Do NOT open public issues for security problems.

See [`SECURITY.md`](./SECURITY.md)

---

Thanks for contributing to **Opsis** ✨
