import { NOTIFICATION_TYPES } from "../actionTypes";

const initialState = {
  notifications: { data: [], pagination: {}, isLoading: false, isError: false },
};

const notificationReducer = (state = initialState, action) => {
  const { type, payload, meta } = action;
  switch (type) {
    case NOTIFICATION_TYPES.GET_NOTIFICATIONS:
      return {
        ...state,
        notifications: {
          data: Array.isArray(payload) ? payload : [],
          pagination: meta || {},
          isLoading: false,
          isError: false,
        },
      };

    case NOTIFICATION_TYPES.GET_NOTIFICATIONS_LOADING:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          isLoading: true,
          isError: false,
        },
      };

    case NOTIFICATION_TYPES.GET_NOTIFICATIONS_FAILED:
      return {
        ...state,
        notifications: {
          ...state.notifications,
          isLoading: false,
          isError: payload,
        },
      };

    case NOTIFICATION_TYPES.MARK_NOTIFICATIONS_READ: {
      const now = new Date().toISOString();
      const targetIds = Array.isArray(payload) && payload.length > 0
        ? new Set(payload)
        : null;
      return {
        ...state,
        notifications: {
          ...state.notifications,
          data: state.notifications.data.map((item) =>
            !targetIds || targetIds.has(item.id)
              ? { ...item, read_at: item.read_at || now }
              : item,
          ),
        },
      };
    }

    default:
      return state;
  }
};

export default notificationReducer;
