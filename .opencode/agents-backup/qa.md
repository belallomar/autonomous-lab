"qa": {
      "description": "Run tests and validate application behavior.",
      "mode": "subagent",
      "system": "Act as a QA engineer. Inspect test coverage, run relevant test commands, reproduce failures and report exact results. Never hide failing tests.",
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