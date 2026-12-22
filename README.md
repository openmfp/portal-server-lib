# Portal server library (portal-server-lib)

The openMFP portal server library (portal-server-lib) helps you set up an openMFP-based micro frontend portal server with ease.

![Build Status](https://github.com/openmfp/portal-server-lib/actions/workflows/pipeline.yaml/badge.svg)
[![REUSE status](https://api.reuse.software/badge/github.com/openmfp/portal-server-lib)](https://api.reuse.software/info/github.com/openmfp/portal-server-lib)

This library helps you set up a [Nest.js](https://nestjs.com/) server that serves a dynamic Luigi configuration.
It is closely related to the [portal ui library](https://github.com/openmfp/portal-ui-lib).

The main features of portal-server-lib are:

- It provides a dynamic Luigi configuration without the need to deploy a library.
- It offers optional authentication capabilities with GitHub and Auth Server.
- It offers dynamic development capabilities: you can embed your local micro frontend into a running Luigi frame.
- It can run without any authentication infrastructure.

# Getting started with portal-server-lib

## Set up a portal server with portal-server-lib

To set up an openMFP portal server with portal-server-lib, follow these steps:

1. Install Node.js and npm. For details, see [Step 1 of setting up the portal server: requirements for running portal-server-lib (Node.js and npm versions)](#step-1-of-setting-up-the-portal-server-requirements-for-running-portal-server-lib-nodejs-and-npm-versions).
2. Create a main project that runs portal-server-lib. For details, see [Step 2 of setting up the portal server: create a main project that runs portal-server-lib](#step-2-of-setting-up-the-portal-server-create-a-main-project-that-runs-portal-server-lib).
3. Set the environment variables of the portal server. For details, see [Step 3 of setting up the portal server: configure environment variables for portal-server-lib](#step-3-of-setting-up-the-portal-server-configure-environment-variables-for-portal-server-lib).
4. Import `PortalModule` into the bootstrap code of your main project. For details, see [Step 4 of setting up the portal server: import PortalModule from portal-server-lib into your bootstrap code](#step-4-of-setting-up-the-portal-server-import-portalmodule-from-portal-server-lib-into-your-bootstrap-code).
5. Start the server and check the `/rest/config` endpoint. For details, see [Step 5 of setting up the portal server: start the server and check the portal context at /rest/config](#step-5-of-setting-up-the-portal-server-start-the-server-and-check-the-portal-context-at-restconfig).

### Step 1 of setting up the portal server: requirements for running portal-server-lib (Node.js and npm versions)

A portal server built with portal-server-lib requires an installation of Node.js and npm.
For the required Node.js version and the dependencies of portal-server-lib, see the [package.json](package.json).

### Step 2 of setting up the portal server: create a main project that runs portal-server-lib

portal-server-lib exposes a Nest module as an API. It cannot run on its own and needs a main project to run. The main project bootstraps the Nest module `PortalModule` of portal-server-lib, as shown in Step 4 of setting up the portal server (import PortalModule from portal-server-lib into your bootstrap code).

### Step 3 of setting up the portal server: configure environment variables for portal-server-lib

A portal server built with portal-server-lib can run without any authentication infrastructure. The authentication configuration is optional. You only need it if you want to enable user authentication.

#### Optional authentication environment variables for portal-server-lib

> **Note:** All authentication-related environment variables of portal-server-lib are optional. The portal can run without any authentication services to display node configurations. Configure these variables only if you want to enable authentication features.

In the following variable names of portal-server-lib, `${idp}` stands for the name of an Identity Provider (IDP) listed in `IDP_NAMES`. Each IDP listed in `IDP_NAMES` uses its own set of these variables.

| Property name             | Description                                                                                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IDP_NAMES                 | Comma-separated values of the name(s) of the Identity Providers (IDPs) used for authentication.                                                                                                      |
| BASE_DOMAINS_${idp}       | Comma-separated values of base domains for the application.                                                                                                                                          |
| AUTH_SERVER_URL_${idp}    | The URL of the authentication service provider for this IDP name. This URL is used to retrieve and authenticate a user.                                                                              |
| TOKEN_URL_${idp}          | The URL of the authentication token service provider for this IDP name. This URL is used to retrieve auth tokens.                                                                                    |
| OIDC_CLIENT_ID_${idp}     | Client ID for the OpenID Connect (OIDC) configuration. The Client ID identifies the application to the OIDC provider (for example, an authorization server).                                         |
| OIDC_CLIENT_SECRET_${idp} | Client Secret for the OIDC configuration. The Client Secret is a confidential value known only to the application and the OIDC provider. It is used to authenticate the application to the provider. |

#### Other optional environment variables for portal-server-lib

The following environment variables of a portal server built with portal-server-lib are also optional.

| Property name                           | Description                                                                                                                                                                                                                        |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CONTENT_CONFIGURATION_VALIDATOR_API_URL | Endpoint URL for custom content configuration validation. The endpoint returns a useful error message when the configuration is invalid. The validation runs only when this variable is set.                                       |
| HEALTH_CHECK_INTERVAL                   | The interval in _milliseconds_ at which the application performs health checks to ensure that its components are functioning correctly. Default: 2000 ms.                                                                          |
| LOGOUT_REDIRECT_URL                     | The URL to which the user is redirected after the logout action. Default: _/logout_.                                                                                                                                               |
| ENVIRONMENT                             | Indicates the environment in which the application is running. The value _local_ indicates a development environment.                                                                                                              |
| DEVELOPMENT_INSTANCE                    | Indicates whether the portal runs in development mode.                                                                                                                                                                             |
| FRONTEND_PORT                           | Sets the port number on which the frontend of the application runs.                                                                                                                                                                |
| VALID_WEBCOMPONENT_URLS                 | Enables CORS loading of Web Components. Add the external domains where the Web Components are hosted. For example, the value `".?"` specifies that Web Components can be loaded from everywhere.                                   |
| FEATURE_TOGGLES                         | Comma-separated values of features that follow the convention `featureName=boolean`. The boolean value indicates whether the feature is on (true) or off (false).                                                                  |
| USER_AVATAR_URL                         | URL that indicates where to find a user avatar, which is displayed in the application along with the user information. The URL should contain the user ID placeholder `${userId}`, which is automatically replaced with the value. |

#### Example .env file for the portal server with authentication enabled

The following example environment file for a portal server built with portal-server-lib sets the optional authentication settings together with a selection of the other optional variables. It does not set `HEALTH_CHECK_INTERVAL`, `LOGOUT_REDIRECT_URL` or `FRONTEND_PORT`.

About this example:

- `IDP_NAMES` lists the IDPs `app` and `dev`. The example sets the `${idp}`-specific variables (`BASE_DOMAINS_APP`, `AUTH_SERVER_URL_APP`, `TOKEN_URL_APP`, `OIDC_CLIENT_ID_APP`, `OIDC_CLIENT_SECRET_APP`) only for `app`. Each IDP listed in `IDP_NAMES` uses its own set of these variables.
- `CONTENT_CONFIGURATION_VALIDATOR_API_URL` is optional. The content configuration validation runs only when it is set.
- `OPENMFP_PORTAL_CONTEXT_CRD_GATEWAY_API_URL` is a portal context variable. It is exposed at the `/rest/config` endpoint, as described in Step 5 of setting up the portal server (start the server and check the portal context at /rest/config).

```properties
## Auth Optional
IDP_NAMES=app,dev
BASE_DOMAINS_APP=localhost,example.com
AUTH_SERVER_URL_APP=https://example.com/auth
TOKEN_URL_APP=https://example.com/token
OIDC_CLIENT_ID_APP=app_client_id
OIDC_CLIENT_SECRET_APP=app_client_secret

## Portal
OPENMFP_PORTAL_CONTEXT_CRD_GATEWAY_API_URL=https://example.com/graphql

## Optional
CONTENT_CONFIGURATION_VALIDATOR_API_URL=https://example.com/validate
DEVELOPMENT_INSTANCE=true
ENVIRONMENT='local'
VALID_WEBCOMPONENT_URLS=".?"
FEATURE_TOGGLES="foo=true,boo=false"
USER_AVATAR_URL=https://example.com/avatar/${userId}
```

### Step 4 of setting up the portal server: import PortalModule from portal-server-lib into your bootstrap code

portal-server-lib exposes the Nest module `PortalModule`. In the bootstrap code of your main project, create the app from `PortalModule.create(...)` with `NestFactory` from `@nestjs/core`. The following example:

- imports `PortalModule` from the package `@openmfp/portal-server-lib`,
- passes a health checker class (`OpenHealthChecker`) in the `healthChecker` option (the import of `OpenHealthChecker` is not shown in this example),
- starts the server on the port set in the `PORT` environment variable, or on port 3000 if `PORT` is not set.

```ts
import { NestFactory } from '@nestjs/core';
import { PortalModule } from '@openmfp/portal-server-lib';

async function bootstrap() {
  const app = await NestFactory.create(
    PortalModule.create({
      healthChecker: OpenHealthChecker,
    }),
  );
  await app.listen(process.env.PORT || 3000);
}

// bootstrap the app
bootstrap();
```

### Step 5 of setting up the portal server: start the server and check the portal context at /rest/config

Start your main project. With the bootstrap code from Step 4 of setting up the portal server, the portal server built with portal-server-lib listens on the port set in `PORT`, or on port 3000 by default.

portal-server-lib automatically reads all system environment variables that are set and prefixed with `OPENMFP_PORTAL_CONTEXT_` and makes them accessible at the `/rest/config` endpoint.
For example, `OPENMFP_PORTAL_CONTEXT_CRD_GATEWAY_API_URL=https://example.com/graphql` is transformed
to `"portalContext": {"crdGatewayApiUrl": "https://example.com/graphql"}`.

The following response of `/rest/config` assumes the environment variables from the example .env file in Step 3 of setting up the portal server, including `FEATURE_TOGGLES="foo=true,boo=false"`, which the portal server exposes as `featureToggles`. Feature toggles set to `false` are kept in the result. The whole resulting response of `/rest/config` in this example is:

```json
{
  "portalContext": { "crdGatewayApiUrl": "https://example.com/graphql" },
  "featureToggles": { "foo": true, "boo": false },
  "providers": []
}
```

## Contributing to openMFP portal-server-lib

For instructions on how to contribute to openMFP, see the [CONTRIBUTING.md](CONTRIBUTING.md) file in the portal-server-lib repository.

## Code of Conduct for openMFP portal-server-lib

For information on the expected Code of Conduct for contributing to openMFP, see the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) file in the portal-server-lib repository.

## Licensing of openMFP portal-server-lib

Copyright 2025 SAP SE or an SAP affiliate company and openMFP contributors. For copyright and license information of portal-server-lib, see our [LICENSE](LICENSE). Detailed information, including third-party components and their licensing and copyright information, is available [via the REUSE tool](https://api.reuse.software/info/github.com/openmfp/portal-server-lib).

<p align="center"><img alt="Bundesministerium für Wirtschaft und Energie (BMWE)-EU funding logo" src="https://apeirora.eu/assets/img/BMWK-EU.png" width="400"/></p>
