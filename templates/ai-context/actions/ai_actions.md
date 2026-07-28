# AI Actions

## ia.openai_gpt

Send requests to the Marvin assistant using the OpenAI-compatible API.

**Best practices:**
- Use `gpt-4o` for complex tasks that require greater precision and reasoning
- Use simpler models like `gpt-3.5-turbo` for more basic and faster tasks
- Always access the response using `$chatbot_response` after execution
- When generating Word files, check the returned `$file_path`
- Handle exceptions for `UnsupportedMidiaType` when working with files
- Validate the response content before using in critical operations

## ia.langchain_openai

LangChain wrapper action for supported models.

**Best practices:**
- Use when you need more control over the conversation with multiple messages
- Structure messages with clear types: "SYSTEM" for instructions, "HUMAN" for questions
- Adjust `temperature` based on need: 0 for deterministic responses, higher values for creativity
- Always access the response using `$chatbot_response` after execution
- Validate if the model is in the supported list before using
- Handle exceptions for `UnsupportedModelException` and `UnsupportedMidiaType`
