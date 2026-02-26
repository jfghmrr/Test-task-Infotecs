export const API_BASE = "https://dummyjson.com";

export const PAGE_SIZE_OPTIONS = [10, 20, 30];

export const GENDER_MAP = {
  male: "Мужской",
  female: "Женский",
};

export const COLUMNS = [
  {
    key: "lastName",
    label: "Фамилия",
    sortable: true,
    filterable: true,
    defaultWidth: 130,
  },
  {
    key: "firstName",
    label: "Имя",
    sortable: true,
    filterable: true,
    defaultWidth: 120,
  },
  {
    key: "maidenName",
    label: "Отчество",
    sortable: false,
    filterable: true,
    defaultWidth: 130,
  },
  {
    key: "age",
    label: "Возраст",
    sortable: true,
    filterable: false,
    defaultWidth: 90,
  },
  {
    key: "gender",
    label: "Пол",
    sortable: true,
    filterable: true,
    defaultWidth: 90,
  },
  {
    key: "phone",
    label: "Телефон",
    sortable: true,
    filterable: true,
    defaultWidth: 160,
  },
  {
    key: "email",
    label: "Email",
    sortable: false,
    filterable: true,
    defaultWidth: 200,
  },
  {
    key: "country",
    label: "Страна",
    sortable: false,
    filterable: true,
    defaultWidth: 130,
  },
  {
    key: "city",
    label: "Город",
    sortable: false,
    filterable: true,
    defaultWidth: 130,
  },
];

export const API_SELECT_FIELDS =
  "id,firstName,lastName,maidenName,age,gender,phone,email,address,height,weight,image";
