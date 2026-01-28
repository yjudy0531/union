flowchart TD
%% Phase 1 - Foundation (MVP)

A[Login] --> B[Main - Subject List]

B --> C[Create Subject]
B --> D[Select Subject]

D --> E[Folder List]
E --> F[Select Folder]

F --> G[PDF List]
G --> H[Upload PDF]
G --> I[View PDF]
G --> J[Delete PDF]

B --> K[Today To-Do]
K --> L[Add To-Do]
K --> M[Complete / Uncomplete To-Do]
K --> N[Delete To-Do]

%% Phase 2 - AI Features

B --> O[AI Tools]

O --> P[Text Input for Summary]
P --> Q[AI Summary Result]

O --> R[Problem Text Input]
R --> S[AI Problem Solving Result]