import api from "./api";

// Add Download
export const addDownload = async (data) => {
  const response = await api.post("/downloads/", data);
  return response.data;
};

// Get Downloads
export const getDownloads = async (userId) => {
  const response = await api.get(`/downloads/${userId}`);
  return response.data;
};

// Update Download Status
export const updateDownloadStatus = async (
  downloadId,
  status
) => {
  const response = await api.put(
    `/downloads/${downloadId}/${status}`
  );
  return response.data;
};

// Delete Download
export const deleteDownload = async (
  downloadId
) => {
  const response = await api.delete(
    `/downloads/${downloadId}`
  );
  return response.data;
};