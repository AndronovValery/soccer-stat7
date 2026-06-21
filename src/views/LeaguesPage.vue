<template>
  <v-container>
    <v-text-field
      v-model="search"
      label="Поиск лиги"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      clearable
      class="mb-4"
    >
  </v-text-field>
      <div v-if="loading">Загрузка...</div>
      <div v-else-if="error">Ошибка</div>
    <v-row>
      <v-col
        v-for="league in filteredParticipants"
        :key="league.id"
        cols="12"
        sm="6"
        md="4"
        >
        <v-card
          class="league-item"
          elevation="2"
          hover
          color="#fafafa"
          @click="goToLeague(league.id)"
        >
          <v-card-item>
            <img
              :src="league.image_base64"
              :alt="league.name"
              style="width: 50px"
            >
            <v-card-title class="my-title font-weight-bold">
              {{ league.name }}
            </v-card-title>
            <v-card-subtitle class="mt-1">
              <v-icon icon="mdi-stadium" size="small" class="mr-1" color="#9933ff"></v-icon>
              {{ league.stadium }}
            </v-card-subtitle>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
const router = useRouter()

const search = ref('')

const participants = ref([])
const error = ref()
const loading = ref(true)

const filteredParticipants = computed(() => {
  // Если search.value равен null или undefined, используем пустую строку
const query = (search.value || '').toLowerCase()
  
return participants.value.filter((l) =>
    l.name.toLowerCase().startsWith(query)
  )
})

const goToLeague = (id) => {
  console.log(id);
  router.push(`/match/${id}`) // Переходим на маршрут /Match/:id
}

const fetchParticipants = async () => {
  loading.value = true
  try {
    const response = await axios.get('/leagues.json')
    participants.value = response.data
  } catch (err) {
    console.log(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchParticipants()
})
</script>

<style scoped>
.league-card {
  transition: transform 0.2s ease-in-out;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.league-card:hover {
  transform: translateY(-4px);
}
.my-title {
  color: #33aaff;
}
</style>

