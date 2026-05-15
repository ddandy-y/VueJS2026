<template>
  <nav>
    <RouterLink to="/">Все задачи</RouterLink>
    <RouterLink to="/add">Добавить</RouterLink>
  </nav>
  <RouterView />
</template>

<style>
body {
  font-family: Arial, sans-serif;
  max-width: 500px;
  margin: 30px auto;
}
nav a {
  margin-right: 15px;
  text-decoration: none;
  color: blue;
}
nav a.router-link-active {
  font-weight: bold;
  text-decoration: underline;
}
</style>