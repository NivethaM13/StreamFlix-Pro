import api from "./api";

export const getAudioSubtitles = async (contentId) => {
  const response = await api.get(
    `/audio-subtitles/content/${contentId}`
  );
  return response.data;
};

export const createAudioSubtitle = async (data) => {
  const response = await api.post(
    "/audio-subtitles/",
    data
  );
  return response.data;
};

export const updateAudioSubtitle = async (id, data) => {
  const response = await api.put(
    `/audio-subtitles/${id}`,
    data
  );
  return response.data;
};

export const deleteAudioSubtitle = async (id) => {
  const response = await api.delete(
    `/audio-subtitles/${id}`
  );
  return response.data;
};