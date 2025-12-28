# Contributing to CreatorHub

Thank you for considering contributing to CreatorHub! 🎉

## 📋 Table of Contents
- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Messages](#commit-messages)

## 📜 Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please be respectful and constructive in all interactions.

## 🤝 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case and benefits**
- **Possible implementation** (if you have ideas)
- **Mockups or examples** (if applicable)

### Adding New Creators

To add a new creator to the platform:

1. Add creator profile image to `public/images/creators/`
2. Update `public/data/creators.json` with creator details
3. Ensure all required fields are filled
4. Submit a pull request with "Add Creator: [Name]" as the title

### Code Contributions

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🛠 Development Setup

### Prerequisites
- Node.js 16.x or higher
- npm 8.x or higher
- Git

### Setup Steps

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/creatorhub-app.git
   cd creatorhub-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Run in another terminal (if needed)**
   ```bash
   npm run build  # Build for production
   npm run preview # Preview production build
   ```

### Project Structure

```
src/
├── components/    # Reusable UI components
├── pages/         # Page components
├── stores/        # State management (Zustand)
├── types/         # TypeScript type definitions
└── utils/         # Utility functions
```

## 🔄 Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Update tests** if applicable
3. **Follow the coding standards** outlined below
4. **Ensure the build passes**: `npm run build`
5. **Write clear commit messages** (see below)
6. **Update the README.md** if needed
7. **Request review** from maintainers

### Pull Request Checklist

- [ ] Code follows the style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
- [ ] Changes are focused and atomic

## 💻 Coding Standards

### TypeScript

- Use **TypeScript** for all new files
- Define proper types/interfaces
- Avoid `any` type when possible
- Use meaningful variable names

### React

- Use **functional components** with hooks
- Follow React best practices
- Keep components small and focused
- Use proper prop types

### Styling

- Use **Tailwind CSS** utility classes
- Follow existing color scheme
- Ensure responsive design (mobile-first)
- Test on multiple screen sizes

### File Naming

- Components: `PascalCase.tsx` (e.g., `CreatorCard.tsx`)
- Utils: `camelCase.ts` (e.g., `formatDate.ts`)
- Types: `camelCase.ts` (e.g., `creator.ts`)

### Code Style

```typescript
// ✅ Good
interface CreatorProps {
  id: string;
  name: string;
  onSelect?: (id: string) => void;
}

export function CreatorCard({ id, name, onSelect }: CreatorProps) {
  const handleClick = () => {
    onSelect?.(id);
  };

  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-lg font-bold">{name}</h3>
      <button onClick={handleClick}>Select</button>
    </div>
  );
}

// ❌ Bad
export function CreatorCard(props: any) {
  return <div><h3>{props.name}</h3></div>;
}
```

## 📝 Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Adding/updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(creators): add filtering by country

Add dropdown to filter creators by their country.
Includes UI updates and store logic.

Closes #123

---

fix(search): resolve case-sensitive search issue

Search now works correctly regardless of case.

---

docs(readme): update installation instructions

Add troubleshooting section for common issues.
```

## 🧪 Testing

Before submitting:

1. **Manual testing**: Test your changes in the browser
2. **Responsive testing**: Check mobile, tablet, desktop
3. **Browser testing**: Test in Chrome, Firefox, Safari
4. **Build testing**: Ensure `npm run build` succeeds

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## ❓ Questions?

Feel free to:
- Open an issue for questions
- Start a discussion in GitHub Discussions
- Reach out to maintainers

## 🎉 Thank You!

Your contributions make CreatorHub better for everyone! 🚀

---

**Happy Contributing!** ✨

