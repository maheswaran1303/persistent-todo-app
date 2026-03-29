# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


How to Use : 
Type your task in the input box.
Click Add Task to save it.
Click (edit icon) to update a task.
Click (delete icon) to remove a task.
Use the checkbox to mark task as completed.
Completed tasks will show with a line-through.
Remaining tasks count is shown at the bottom.

Data Storage : 
All tasks are saved in localStorage.
Your data will not be lost after refresh.

Features :
Add new tasks.
Edit existing tasks.
Delete tasks.
Mark tasks as complete.
Persistent data using localStorage.
Remaining task counter.