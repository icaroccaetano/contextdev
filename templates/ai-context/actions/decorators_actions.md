# Decorators Actions

Decorators Actions allow you to integrate custom functions with the Marvin RPA execution framework. They enable functions to be executed as Marvin Actions without modifying the source code of the framework.

## decorators.robotaction

Decorator to wrap a function and integrate it with the Marvin execution framework.

**Best practices:**
- Use this decorator to make custom Python functions available as Marvin Actions
- The decorator automatically handles process variables and execution logging
- Apply the decorator directly above the function definition using `@decorators.robotaction`
- The wrapper function returns the original function result after executing within the Marvin framework
- Return values are automatically exposed as state variables that can be accessed with `$` prefix
- Handle exceptions appropriately - the decorator propagates any exceptions raised by the decorated function
- Functions decorated with this will appear in the Marvin action list
- Use for functions that need to integrate with the Marvin execution flow
- Ensure function parameters and return values follow Marvin conventions
