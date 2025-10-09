import Alpine, { type Alpine as AlpineType } from "alpinejs";
import calculator from "./data/calculator";
import "./style.css";

declare global {
  var Alpine: AlpineType;
}

Alpine.data("calculator", calculator);

Alpine.start();
