import { Global } from "@/Global";
import axios from "axios";

export default class DepartamentoService {
  getDepartamentos() {
    return new Promise(function (resolve) {
      let request = "api/Departamentos";
      let departamentos = [];
      let url = Global.api;

      axios.get(url + request).then((response) => {
        departamentos = response.data;
        resolve(departamentos);
      });
    });
  }
  searchDepartamento(id) {
    return new Promise(function (resolve) {
      let request = "api/Departamentos/" + id;
      let departamento = null;
      let url = Global.api;

      axios.get(url + request).then((response) => {
        departamento = response.data;
        resolve(departamento);
      });
    });
  }
  insertDepartamento(departamento) {
    return new Promise(function (resolve) {
      let request = "api/Departamentos";
      let url = Global.api + request;

      axios.post(url, departamento).then(() => {
        resolve();
      });
    });
  }
  deleteDepartamento(id) {
    return new Promise(function (resolve) {
      let request = "api/Departamentos/" + id;
      let url = Global.api;

      axios.delete(url + request).then(() => {
        resolve();
      })
    });
  }
  updateDepartamento(departamento) {
    return new Promise(function(resolve){
        let request = 'api/Departamentos'
        let url = Global.api
        axios.put(url+request, departamento).then(()=> {
            resolve();
        })
    })
  }
}
