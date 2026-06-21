<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-app-bar-title>SoccerStat ⚽</v-app-bar-title>
      <v-spacer />
      <span class="text mr-4">
        Дышим футболом. Живём игрой.
      </span>
    </v-app-bar>
    <v-main class="bg-background">
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>
