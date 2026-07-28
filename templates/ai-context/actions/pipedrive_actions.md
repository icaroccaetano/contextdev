# Pipedrive Actions

**Important:** All Pipedrive actions require a connection instance created by pipedrive.create or pipedrive.create_with_api_token. Never call actions without a previously created connection.

## pipedrive.create

Creates Pipedrive connection via OAuth Client.

**Best practices:**
- Use for marketplace applications or multi-tenant scenarios
- **After creating, you'll need 3 more actions:** pipedrive.authorization_url, pipedrive.exchange_code and pipedrive.set_access_token
- Access the instance using `$pipedrive`
- Store the instance to use in other actions

## pipedrive.create_with_api_token

Creates Pipedrive connection via API Token.

**Best practices:**
- Use for internal automations or single-account usage
- Simpler than OAuth - doesn't require authorization flow
- Access the instance using `$pipedrive`
- Store the instance to use in other actions

## pipedrive.authorization_url

Generates the authorization URL for OAuth flow.

**Best practices:**
- Use only with connection created via pipedrive.create (OAuth)
- Access the URL using `$url`
- Open this URL in the browser to authorize the application

## pipedrive.exchange_code

Generates the Authorization Token from the OAuth code.

**Best practices:**
- Use only with connection created via pipedrive.create (OAuth)
- Use after user authorizes and receives the code
- Access the token using `$token`
- Use this token in pipedrive.set_access_token

## pipedrive.set_access_token

Sets the authentication token for future connections.

**Best practices:**
- Use only with connection created via pipedrive.create (OAuth)
- Use the token returned by pipedrive.exchange_code
- After this, the connection will be ready to use

## pipedrive.refresh_token

Resets the duration of the Authorization Token.

**Best practices:**
- Use when the token is about to expire
- Access the new token using `$token`
- Use to keep the connection active

## pipedrive.get_all_persons

Returns all persons.

**Best practices:**
- **Never assume optional fields** - validate before using
- Access the response using `$response`
- Validate if the response is not empty before processing

## pipedrive.get_all_organizations

Returns all organizations.

**Best practices:**
- **Never assume optional fields** - validate before using
- Access the response using `$response`
- Validate if the response is not empty before processing

## pipedrive.get_all_activities

Returns all activities.

**Best practices:**
- **Never assume optional fields** - validate before using
- Access the response using `$response`
- Validate if the response is not empty before processing

## pipedrive.create_person

Create a new person.

**Best practices:**
- **Always validate required fields** before creating
- **data/params must follow the Pipedrive API contract** - consult the documentation
- Access the response using `$response`
- Validate the response status to confirm creation

## pipedrive.create_deal

Create a new deal.

**Best practices:**
- **Always validate required fields** before creating
- **data/params must follow the Pipedrive API contract** - consult the documentation
- Access the response using `$response`
- Validate the response status to confirm creation

## pipedrive.create_activity

Create a new activity.

**Best practices:**
- **Always validate required fields** before creating
- **data/params must follow the Pipedrive API contract** - consult the documentation
- Access the response using `$response`
- Validate the response status to confirm creation

## pipedrive.search_persons

Searches for all people that match the params.

**Best practices:**
- **params must follow the Pipedrive API contract**
- Access the response using `$response`
- Validate if people were found before processing

## pipedrive.search_organizations

Search for all organizations that match the params.

**Best practices:**
- **params must follow the Pipedrive API contract**
- Access the response using `$response`
- Validate if organizations were found before processing

## pipedrive.get_person_deals

List the deals related to a certain person.

**Best practices:**
- **params must follow the Pipedrive API contract**
- Access the response using `$response`
- Validate if deals were found before processing

## pipedrive.get_person_activities

Lists all activities related to a certain person.

**Best practices:**
- Access the response using `$response`
- Validate if activities were found before processing
