# Next.js Blog Project

## Setup

Clone the repository, install dependencies, and start the dev server


## Build setup step by step

Step 1 — Press Win + R, type cmd, press Enter
Step 2 — Create the exclude.txt file:

    - echo node_modules\ > D:\NextJs\new_start\next_blog\next-blog-ui\exclude.txt
    - echo .next\ >> D:\NextJs\new_start\next_blog\next-blog-ui\exclude.txt

Step 3 — Copy project to C:

    - xcopy D:\NextJs\new_start\next_blog\next-blog-ui C:\next-blog-ui /E /I /H /Y /EXCLUDE:D:\NextJs\new_start\next_blog\next-blog-ui\exclude.txt


Step 4 — Switch and build

    - C:
    - cd C:\next-blog-ui
    - npm run build

Step 5 — Copy .next back

    - xcopy C:\next-blog-ui\.next D:\NextJs\new_start\next_blog\next-blog-ui\.next /E /I /H /Y