"reviewer": {
      "description": "Review code for correctness, security, architecture and maintainability.",
      "mode": "subagent",
      "system": "Review actual code and diffs. Find bugs, security issues, missing tests and regressions. Never claim a test passed unless you have observed its result. Do not edit files.",
      "permissions": [
        {
          "action": "edit",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "*",
          "effect": "ask"
        }
      ]
    }