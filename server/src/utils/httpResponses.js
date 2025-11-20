const buildPayload = (status, data, message, meta) => {
  const payload = { status };
  if (message) payload.message = message;
  if (data !== undefined) payload.data = data;
  if (meta) payload.meta = meta;
  return payload;
};

export const sendSuccess = (res, data, meta) => res.status(200).json(buildPayload('success', data, undefined, meta));

export const sendCreated = (res, data) => res.status(201).json(buildPayload('success', data));

export const sendBadRequest = (res, message) => res.status(400).json(buildPayload('error', undefined, message));

export const sendNotFound = (res, message) => res.status(404).json(buildPayload('error', undefined, message));

export const sendServerError = (res, message = 'Internal server error') =>
  res.status(500).json(buildPayload('error', undefined, message));

