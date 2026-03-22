<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";

const obj = reactive({
  name: "John Doe",
  status: ref("inactive"),
  tasks: ["Task one", "Task two", "task three"],
});

const newTask = ref("");

function toggleStatus() {
  if (obj.status === "active") {
    obj.status = "pending";
  } else if (obj.status === "pending") {
    obj.status = "inactive";
  } else {
    obj.status = "active";
  }
}

const addTask = () => {
  if (newTask.value.trim() !== "") {
    obj.tasks.push(newTask.value);
    newTask.value = "";
  }
};

const deleteTask = (idx: number) => {
  obj.tasks.splice(idx, 1);
};

onMounted(async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    obj.tasks = data.map((task: string) => task.title);
  } catch (err) {
    console.log("Error fetching tasks", err);
  }
});

// const reactieveArr = reactive([1, 2, 3]);
// const refArr = ref([1, 2, 3]);

// reactieveArr.push(4);
// refArr.value.push(4);
</script>

<template>
  <h1>{{ obj.name }}</h1>
  <p v-if="obj.status === 'active'" class="active">User is active</p>
  <p v-else-if="obj.status === 'inactive'" class="pending">User is pending</p>
  <p v-else class="inactive">User is inactive</p>

  <h3>Task:</h3>
  <ul>
    <li v-for="(task, idx) in obj.tasks" :key="task">
      <span>
        {{ task }}
      </span>
      <button @click="deleteTask(idx)">Delete</button>
    </li>
  </ul>
  <br />
  <button @click="toggleStatus">Change Status</button>
  <form @submit.prevent="addTask">
    <label for="">Add Task</label>
    <br />
    <input type="text" name="newTask" v-model="newTask" id="" />
    <br />
    <button type="submit">Submit</button>
  </form>
</template>

<style scoped>
.active {
  color: green;
}
.pending {
  color: blue;
}

.inactive {
  color: red;
}
</style>
