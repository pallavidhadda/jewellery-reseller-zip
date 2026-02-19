---
description: Branching and Pull Request Workflow
---

To ensure deployment stability, follow these steps for every change:

1. **Create a new branch** for the feature or fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Commmit and push** changes to the new branch:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Verify the build** (run tests, check CI/CD status if applicable).

4. **Create a Pull Request (PR)** once verification is complete:
   - Use the GitHub CLI or web interface to create a PR from your branch to `main`.
   - Ensure the PR is reviewed/approved before merging.

5. **NEVER push directly to `main`**.
