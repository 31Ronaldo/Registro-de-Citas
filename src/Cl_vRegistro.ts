import { iPaciente } from "./Cl_mPaciente.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vRegistro extends Cl_vGeneral {
    private btAgregarPaciente: HTMLButtonElement;
    private divPacientes: HTMLDivElement;

    constructor() {
        super({ formName: "registro" });
        this.btAgregarPaciente = this.crearHTMLButtonElement("btAgregarPaciente", {
      onclick: () => this.agregarPaciente(),
    });
       this.divPacientes = this.crearHTMLElement(
      "divPacientes",
            {
                type: tHTMLElement.CONTAINER,
                refresh: () => this.mostrarPacientesRegistrados(),
            }

        ) as HTMLDivElement;
    }

    mostrarPacientesRegistrados() {
        this.divPacientes.innerHTML = "";
        let registro = this.controlador?.pacientesRegistrados();
        if (!registro) return;
        registro.forEach((paciente: iPaciente) => {
            this.divPacientes.innerHTML += `<tr>
            <td>${paciente.nombre}</td>
            <td>${paciente.cedula}</td>
            <td>${paciente.especialidad}</td>
            <td>${paciente.pagoRealizado}</td>
            </tr>`;

        })
    }

    agregarPaciente() {
        let nombre = prompt("Ingrese el nombre del paciente");
        if (!nombre) return;
        let cedula = prompt("Ingrese la cedula del paciente");
        if (!cedula) return;
        let especialidad = prompt("Ingrese la especialidad del paciente");
        if (!especialidad) return;
        let pagoRealizado = prompt("Ingrese el pago realizado del paciente");
        if (!pagoRealizado) return;
        this.controlador?.agregarPaciente({ 
            pacienteData: {
                nombre: nombre,
                cedula: cedula,
                especialidad: especialidad,
                pagoRealizado: pagoRealizado,
            },
            callback: (error: string | false) => {
                if (error) alert(error);
                this.refresh();
            },
        });
    }
}