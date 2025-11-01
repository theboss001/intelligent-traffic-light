import { TraficLight } from "./TrafficLight";

const trafic = new TraficLight();
trafic.setConfig = {duration: 25000, transition: 6000, greenduration: 20000};
trafic.identify = {lastName : "Maurice", firstName: "Albert", sex: "Male", age: 44};
trafic.identify = {lastName : "Durand", firstName: "Sophie", sex: "Female", age: 30};
trafic.identify = {lastName : "Lemoine", firstName: "Chloe", sex: "Female", age: 25};
trafic.identify = {lastName : "Bernard", firstName: "Antoine", sex: "Male", age: 35};