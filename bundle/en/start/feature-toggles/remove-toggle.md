# Remove toggle: <name>

Owner:
Remove by:

- [ ] The feature has run in production long enough that we will not switch back
- [ ] Set the final value everywhere it is configured
- [ ] Delete each check of the flag in the code
- [ ] Delete the path that is no longer used
- [ ] Delete tests that only cover the removed path
- [ ] Delete the configuration entry
- [ ] Delete the row in the toggle register
- [ ] Search the repository for the flag's name and find nothing
