import Cl_controlador from "./Cl_controlador.js";
import Cl_mRegistro from "./Cl_mRegistro.js";
import Cl_vRegistro from "./Cl_vRegistro.js";

export default class Cl_index {
  public modelo: Cl_mRegistro;
  public vista: Cl_vRegistro;
  constructor() {
    this.modelo = new Cl_mRegistro();
    this.vista = new Cl_vRegistro();
    let controlador = new Cl_controlador(this.modelo, this.vista);
    this.vista.controlador = controlador;
    this.vista.refresh();
  }
}