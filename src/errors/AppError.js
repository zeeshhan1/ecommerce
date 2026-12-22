//Responsible for defining error classes and their properties

export class AppError extends Error {
  constructor(message, type, options = {}) {
    super(message, options);
    this.name = this.constructor.name;
    this.type = type;
  }
}

export class NetworkError extends AppError {
  constructor(message = "Unable to connect to the server", options = {}) {
    super(message, "NETWORK_ERROR", options);
  }
}

export class HttpError extends AppError {
  constructor(message, status, options = {}) {
    super(message, "HTTP_ERROR", options);
    this.status = status;
  }
}
