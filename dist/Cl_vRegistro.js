import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
export default class Cl_vRegistro extends Cl_vGeneral {
    constructor() {
        super({ formName: "registro" });
        this.btAgregarPaciente = this.crearHTMLButtonElement("btAgregarPaciente", {
            onclick: () => this.agregarPaciente(),
        });
        this.divPacientes = this.crearHTMLElement("divPacientes", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarPacientesRegistrados(),
        });
    }
    mostrarPacientesRegistrados() {
        var _a;
        this.divPacientes.innerHTML = "";
        let registro = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.pacientesRegistrados();
        if (!registro)
            return;
        registro.forEach((paciente) => {
            this.divPacientes.innerHTML += `<tr>
            <td>${paciente.nombre}</td>
            <td>${paciente.cedula}</td>
            <td>${paciente.especialidad}</td>
            <td>${paciente.pagoRealizado}</td>
            </tr>`;
        });
    }
    agregarPaciente() {
        var _a;
        let nombre = prompt("Ingrese el nombre del paciente");
        if (!nombre)
            return;
        let cedula = prompt("Ingrese la cedula del paciente");
        if (!cedula)
            return;
        let especialidad = prompt("Ingrese la especialidad del paciente");
        if (!especialidad)
            return;
        let pagoRealizado = prompt("Ingrese el pago realizado del paciente");
        if (!pagoRealizado)
            return;
        (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.agregarPaciente({
            pacienteData: {
                nombre: nombre,
                cedula: cedula,
                especialidad: especialidad,
                pagoRealizado: pagoRealizado,
            },
            callback: (error) => {
                if (error)
                    alert(error);
                this.refresh();
            },
        });
    }
}
