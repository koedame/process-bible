# Pipeline check map

Service:

| Stage | Check | Tool and configuration file | Blocks or reports | Who reads the result |
|---|---|---|---|---|
| Editor | static analysis while writing | | | |
| Pull request | composition analysis of dependencies | | | |
| Build | static analysis | | | |
| Test environment | dynamic analysis | | | |
| Release | who may release, and what is recorded | | | |
| Production | monitoring and alerts | | | |

Who can change the pipeline definition and its secrets:

## Next

One check to add, report-only first:
