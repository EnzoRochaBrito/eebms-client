export type FormErrType = "required" | "email" | "minlength" | "maxlength"

export type FormErrMessage = {
  [err in FormErrType]?: string | number;
};

export type FormErrObj = Record<string, FormErrMessage>;
