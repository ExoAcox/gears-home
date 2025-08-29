# GEARS

### Features :

-   Framework : [Next.js 14](https://nextjs.org) (use App Dir)
-   State Management : [Zustand](https://zustand-demo.pmnd.rs)
-   Data Fetching : [Tanstack React Query](https://tanstack.com/query)
-   CSS Styling : [Tailwind CSS](https://tailwindcss.com)
-   Authentication : [Next Auth](https://next-auth.js.org)
-   Unit Testing : [Vitest](https://vitest.dev)

### Folder Structure :

![alt text](/public/screenshot.png)

### Features Folder Guide :

https://codewithandrea.com/articles/flutter-project-structure/

When we focus on the UI, we're likely to think of a feature as a single page or screen in the app. Do not attempt to apply a feature-first approach by looking at the UI. This will result in an "unbalanced" project structure that will bite you later on.

So I took a step back and asked myself: "what is a feature"?
And I realized it's not about what the user sees, but what the user does:

    authenticate
    manage the shopping cart
    checkout
    view all past orders
    leave a review

In other words, a feature is a functional requirement that helps the user complete a given task.
