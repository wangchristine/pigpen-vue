import { defineStore } from "pinia";
import { ref } from "vue";
import { apiDeleteLottery, apiGetLotteries, apiGetLottery, apiPostAsk, apiPostLottery, apiPutLottery } from "@/apis";
import { parseDate } from "@/utils/date";

export const useLotteryStore = defineStore("lottery", () => {
  const lotteryList = ref([]);
  const lotteryPagination = ref({
    page: 1,
    perPage: 10,
    total: 0,
    totalPages: 1,
  });
  const initData = ref({
    title: "",
    link: "",
    startDate: null,
    endDate: null,
    award: "",
    description: "",
    announceDates: [],
    announceLocations: [],
  });
  const formData = ref({ ...initData.value });

  const normalizeLotteryFormData = (data) => ({
    ...data,
    startDate: parseDate(data.startDate),
    endDate: parseDate(data.endDate),
    announceDates: (data.announceDates ?? []).map((date) => parseDate(date)),
  });

  const getLotteries = async (params = {}) => {
    return await apiGetLotteries(params).then((res) => {
      const { data, page, perPage, total, totalPages } = res.data;

      lotteryList.value = data.map((item) => ({
        ...normalizeLotteryFormData(item),
        createdAt: parseDate(item.createdAt),
        updatedAt: parseDate(item.updatedAt),
      }));

      lotteryPagination.value = {
        page: Number(page),
        perPage: Number(perPage),
        total: Number(total),
        totalPages: Number(totalPages),
      };

      return res;
    });
  };

  const addLottery = async (data) => {
    return await apiPostLottery(data);
  };

  const getLottery = async (id) => {
    return await apiGetLottery(id).then((res) => ({ ...res, data: normalizeLotteryFormData(res.data) }));
  };

  const editLottery = async (data, id) => {
    return await apiPutLottery(data, id);
  };

  const deleteLottery = async (id) => {
    return await apiDeleteLottery(id);
  };

  const updateLotteryStatus = (id, statusKey, status) => {
    let lotteryIndex = lotteryList.value.findIndex((lottery) => lottery.id == id);

    if (lotteryIndex != -1) {
      let statusIndex = lotteryList.value[lotteryIndex].status.findIndex((status, key) => key == statusKey);

      if (statusIndex != -1) {
        lotteryList.value[lotteryIndex].status[statusIndex] = status;
      }
    }
  };

  const askAI = async (data) => {
    return await apiPostAsk(data).then((res) => {
      formData.value = normalizeLotteryFormData({
        title: res.data.response.title,
        link: "",
        startDate: res.data.response.startDate,
        endDate: res.data.response.endDate,
        award: res.data.response.award,
        description: res.data.response.description,
        announceDates: res.data.response.announceDates,
        announceLocations: res.data.response.announceLocations,
      });
      return res.data.response;
    });
  };

  return {
    lotteryList,
    lotteryPagination,
    initData,
    formData,

    getLotteries,
    addLottery,
    getLottery,
    editLottery,
    deleteLottery,
    updateLotteryStatus,
    askAI,
  };
});
