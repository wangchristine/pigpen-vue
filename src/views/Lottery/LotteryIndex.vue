<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed, onMounted, ref } from "vue";
import LotteryDeleteDialog from "@/components/Lottery/LotteryDeleteDialog.vue";
import LotteryListItem from "@/components/Lottery/LotteryListItem.vue";
import LotteryStatusDialog from "@/components/Lottery/LotteryStatusDialog.vue";
import router from "@/router";
import { useLotteryStore } from "@/store/lottery";

const lotteryStore = useLotteryStore();
const { lotteryList, lotteryPagination } = storeToRefs(lotteryStore);
const activeTab = ref("inProcess");
const page = ref(1);
const perPage = 10;
const sortBy = ref("createdAt");
const orderBy = ref("desc");
const statusDialog = ref(false);
const selectLotteryId = ref(null);
const selectLotteryStatusKey = ref(null);
const deleteDialog = ref(false);
const selectDeleteLotteryId = ref(null);
const isLoading = ref(false);

const sortItems = [
  { title: "標題", value: "title" },
  { title: "開始日期", value: "startDate" },
  { title: "結束日期", value: "endDate" },
  { title: "建立日期", value: "createdAt" },
  { title: "更新日期", value: "updatedAt" },
];

const loadLotteries = async () => {
  isLoading.value = true;
  try {
    await lotteryStore.getLotteries({
      page: page.value,
      perPage,
      sortBy: sortBy.value,
      orderBy: orderBy.value,
    });
  } finally {
    isLoading.value = false;
  }
};

onMounted(loadLotteries);

const inProcessLottery = computed(() =>
  lotteryList.value.filter((lottery) => lottery.status.some((status) => status == 0)),
);
const historyLottery = computed(() =>
  lotteryList.value.filter((lottery) => !lottery.status.some((status) => status == 0)),
);
const activeLotteryList = computed(() =>
  activeTab.value === "inProcess" ? inProcessLottery.value : historyLottery.value,
);
const activeSectionTitle = computed(() => (activeTab.value === "inProcess" ? "進行中" : "歷史紀錄"));
const isInProcessTab = computed(() => activeTab.value === "inProcess");

const openStatusDialog = (id, statusKey) => {
  statusDialog.value = true;
  selectLotteryId.value = id;
  selectLotteryStatusKey.value = statusKey;
};

const deleteLottery = async (id) => {
  await lotteryStore.deleteLottery(id);
  await loadLotteries();
};

const confirmDeleteLottery = async (id) => {
  selectDeleteLotteryId.value = id;
  deleteDialog.value = true;
};

const deleteSelectedLottery = async () => {
  await deleteLottery(selectDeleteLotteryId.value);
};

const changeSort = () => {
  page.value = 1;
  loadLotteries();
};

const toggleOrder = () => {
  orderBy.value = orderBy.value === "asc" ? "desc" : "asc";
  changeSort();
};
</script>

<template>
  <v-app-bar color="surface" flat>
    <v-app-bar-title>Lottery</v-app-bar-title>
    <template #append>
      <v-btn
        prepend-icon="mdi-plus"
        variant="flat"
        color="primary"
        class="mr-2"
        @click="router.push({ name: 'LotteryCreate' })"
      >
        新增
      </v-btn>
    </template>
  </v-app-bar>
  <v-container class="page-container index-container pt-0 pb-4 pb-sm-8 px-4 px-sm-6" fluid>
    <v-tabs v-model="activeTab" color="primary" height="56" class="lottery-tabs">
      <v-tab value="inProcess">進行中</v-tab>
      <v-tab value="history">歷史紀錄</v-tab>
    </v-tabs>

    <div class="list-toolbar">
      <v-select
        v-model="sortBy"
        :items="sortItems"
        label="排序欄位"
        variant="outlined"
        density="compact"
        hide-details
        @update:model-value="changeSort"
      ></v-select>
      <v-btn
        variant="outlined"
        color="primary"
        :prepend-icon="orderBy === 'asc' ? 'mdi-sort-ascending' : 'mdi-sort-descending'"
        @click="toggleOrder"
      >
        {{ orderBy === "asc" ? "升冪" : "降冪" }}
      </v-btn>
    </div>

    <v-progress-linear v-if="isLoading" color="primary" indeterminate class="mb-4" />
    <v-card v-else class="lottery-section" variant="outlined">
      <v-card-title class="section-title">{{ activeSectionTitle }}</v-card-title>
      <v-list v-if="activeLotteryList.length" class="py-0">
        <template v-for="(lottery, key) in activeLotteryList" :key="lottery.id">
          <LotteryListItem
            :lottery="lottery"
            :is-in-process="isInProcessTab"
            @open-status="openStatusDialog"
            @edit="router.push({ name: 'LotteryEdit', params: { id: $event } })"
            @delete="confirmDeleteLottery"
          />
          <v-divider v-if="key !== activeLotteryList.length - 1" />
        </template>
      </v-list>
      <div v-else class="empty-state">
        <v-icon size="36" color="primary">
          {{ isInProcessTab ? "mdi-ticket-confirmation-outline" : "mdi-history" }}
        </v-icon>
        <div class="text-body-1 mt-2">
          {{ isInProcessTab ? "目前沒有進行中的抽獎活動" : "目前沒有歷史紀錄" }}
        </div>
        <v-btn
          v-if="isInProcessTab"
          prepend-icon="mdi-plus"
          variant="flat"
          color="primary"
          class="mt-4"
          @click="router.push({ name: 'LotteryCreate' })"
        >
          新增
        </v-btn>
      </div>
    </v-card>

    <v-pagination
      v-model="page"
      :length="Math.max(1, lotteryPagination.totalPages)"
      :total-visible="7"
      show-first-last-page
      class="mt-6"
      @update:model-value="loadLotteries"
    />
  </v-container>
  <LotteryStatusDialog
    :open-dialog="statusDialog"
    :select-lottery-id="selectLotteryId"
    :select-lottery-status-key="selectLotteryStatusKey"
    @update:open-dialog="statusDialog = $event"
  />
  <LotteryDeleteDialog
    :open-dialog="deleteDialog"
    @update:open-dialog="deleteDialog = $event"
    @confirm="deleteSelectedLottery"
  />
</template>

<style scoped>
.lottery-section {
  background-color: rgb(var(--v-theme-surface));
}

.lottery-tabs {
  width: 100%;
  margin-bottom: 20px;
}

.lottery-tabs :deep(.v-slide-group__content) {
  width: 100%;
}

.lottery-tabs :deep(.v-tab) {
  flex: 1 1 0;
  max-width: none;
  min-width: 0;
}

.section-title {
  padding: 18px 20px;
  font-size: 18px;
  font-weight: 500;
}

.list-toolbar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.list-toolbar .v-select {
  max-width: 220px;
}

.list-toolbar .v-btn {
  min-width: 112px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  padding: 24px;
  background-color: rgb(var(--v-theme-surface));
  color: rgba(235, 235, 235, 0.68);
  text-align: center;
}

@media (max-width: 599px) {
  .list-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .list-toolbar .v-select,
  .list-toolbar .v-btn {
    max-width: none;
    width: 100%;
  }
}
</style>
