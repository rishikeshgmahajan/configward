# Publishing ConfigWard

Publishing is intentionally manual. Do not enable automatic releases until the publishing setup has been tested. The package name is `rossellforge-configward`; verify its availability on PyPI before creating a publisher.

## One-time owner setup

1. Sign in to your own PyPI account, verify its email, and enable two-factor authentication.
2. Go to [Publishing](https://pypi.org/manage/account/publishing/) and add a pending GitHub Trusted Publisher.
3. Enter these exact values:

| Field | Value |
| --- | --- |
| PyPI project name | rossellforge-configward |
| GitHub owner | rossell93d-star |
| Repository | configward |
| Workflow name | publish.yml |
| Environment | pypi |

4. In GitHub repository Settings > Environments, create `pypi` and restrict deployment to the main branch. Where available, require an independent reviewer. Never paste passwords or access tokens into a GitHub file or issue.

## First publication

Open the [Publish to PyPI workflow](https://github.com/rossell93d-star/configward/actions/workflows/publish.yml), choose Run workflow on main, and select the existing release tag v0.2.0. Leave publish unchecked for the first run; the build job tests, builds and validates the package and uploads an Actions artifact. Review the result.

Only after the build succeeds and the Trusted Publisher is registered, run the workflow again with publish checked. It builds from the chosen release tag, not the current development branch. The separate upload job uses short-lived OIDC authentication. A PyPI name is not reserved until its first successful publication.

Verify the actual PyPI listing and installation in a clean virtual environment before updating the README. Never overwrite an existing PyPI version; create a new tested release and add its tag to the workflow choices for future versions.

References: [Creating a Trusted Publisher](https://docs.pypi.org/trusted-publishers/creating-a-project-through-oidc/) and [Publishing with a Trusted Publisher](https://docs.pypi.org/trusted-publishers/using-a-publisher/).
