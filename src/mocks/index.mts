import { type Mock } from "@forsakringskassan/apimock-express";
import catApiMocks from "./cat-api/index.mts";

const mocks: Mock[] = [...catApiMocks];

export default mocks;
