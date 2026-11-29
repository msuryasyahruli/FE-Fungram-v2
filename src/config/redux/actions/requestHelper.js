import Toast from "../../toast";

export const runMutation = async ({
  request,
  expectedStatus = 200,
  successMessage,
  warningMessage,
  mapSuccess = () => true,
  failureValue = false,
}) => {
  try {
    const { data } = await request();
    if (data.statusCode === expectedStatus) {
      Toast.fire({
        icon: "success",
        title: data.message || successMessage,
      });
      return mapSuccess(data);
    }
    Toast.fire({
      icon: "warning",
      title: data.message || warningMessage,
    });
    return failureValue;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: error.response?.data?.message || "Server error!",
    });
    return failureValue;
  }
};
