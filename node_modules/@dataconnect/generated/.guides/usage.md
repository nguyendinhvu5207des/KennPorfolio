# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, getPortfolioByUser, createProject, updateSectionOrder } from '@dataconnect/generated';


// Operation CreateUser:  For variables, look at type CreateUserVars in ../index.d.ts
const { data } = await CreateUser(dataConnect, createUserVars);

// Operation GetPortfolioByUser:  For variables, look at type GetPortfolioByUserVars in ../index.d.ts
const { data } = await GetPortfolioByUser(dataConnect, getPortfolioByUserVars);

// Operation CreateProject:  For variables, look at type CreateProjectVars in ../index.d.ts
const { data } = await CreateProject(dataConnect, createProjectVars);

// Operation UpdateSectionOrder:  For variables, look at type UpdateSectionOrderVars in ../index.d.ts
const { data } = await UpdateSectionOrder(dataConnect, updateSectionOrderVars);


```