<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
 
// Platzhalter: zeigt vorerst nur die ID aus der URL
const route = useRoute()
</script>
 
<template>
  <section>
    <RouterLink to="/">← Zur Übersicht</RouterLink>
    <h1>Kursdetails</h1>
    <p>Kurs-ID: {{ route.params.id }}</p>
    <p>Diese Seite folgt in einem der nächsten Schritte.</p>
  </section>
</template>
 