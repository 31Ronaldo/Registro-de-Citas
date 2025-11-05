import Cl_mPaciente from "./Cl_mPaciente.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarPaciente({ pacienteData, callback, }) {
        this.modelo.agregarPaciente({
            paciente: new Cl_mPaciente(pacienteData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    pacientesRegistrados() {
        return this.modelo.listar();
    }
}
