import Cl_mPaciente, { iPaciente } from "./Cl_mPaciente.js";
import Cl_mRegistro from "./Cl_mRegistro.js";
import Cl_vRegistro from "./Cl_vRegistro.js";

export default class Cl_controlador {
  public modelo: Cl_mRegistro;
  public vista: Cl_vRegistro;
  constructor(modelo: Cl_mRegistro, vista: Cl_vRegistro) {
    this.modelo = modelo;
    this.vista = vista;
  }
  agregarPaciente({
    pacienteData,
    callback,
  }: {
    pacienteData: iPaciente;
    callback: Function;
  }): void {
    this.modelo.agregarPaciente({
      paciente: new Cl_mPaciente(pacienteData),
      callback: (error: string | false) => {
        callback(error);
      },
    });
  }
  pacientesRegistrados(): iPaciente[] {
    return this.modelo.listar();
  }
}
