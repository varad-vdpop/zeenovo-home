Hi team,

To deploy the new ZeeNovo website, we need one IAM role in your AWS account. We've attached a CloudFormation template that creates it, so you don't have to set up the permissions by hand.

**Steps (about 2 minutes):**
1. Open CloudFormation in **ca-central-1** (Canada Central)
2. Create stack → Upload a template file → choose `zeenovo-deploy-role.yaml`
3. Fill in:
   - `DeveloperAccountId`: `<YOUR_AWS_ACCOUNT_ID>`
   - `GitHubRepository`: `<org/repo>`
   - `CreateGitHubOidcProvider`: `true` (use `false` if IAM → Identity providers already lists `token.actions.githubusercontent.com`)
4. Tick "I acknowledge that AWS CloudFormation might create IAM resources with custom names" and create the stack
5. Send us the **RoleArn** from the stack's Outputs tab

**What the role can do:**
- It isn't an admin role. It can create and manage the website's own resources (names starting with `zeenovo-home-`): servers, database, storage, CDN and email.
- Every role it creates carries the `zeenovo-home-boundary` permissions boundary from the template, so nothing it creates can ever do more than the website needs. It cannot create roles without that boundary, remove it, or touch IAM users.
- Network, database and email permissions are limited to the Canada region, but within it they aren't limited by name, because AWS can't scope most of those actions that way. CloudFront and DNS permissions are account-wide for the same reason.
- Only our GitHub repository and our AWS account can use it, and no long-lived access keys are involved.

Thanks!
