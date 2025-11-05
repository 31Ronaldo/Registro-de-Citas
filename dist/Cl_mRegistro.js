export default class Cl_mRegistro {
    constructor() {
        this.registro = [];
    }
    agregarPaciente({ paciente, callback, }) {
        // validar el paciente
        let error = paciente.error();
        if (error) {
            callback(error);
            return;
        }
        // validar que no se repita la cedula
        let existe = this.registro.find((p) => p.cedula === paciente.cedula);
        if (existe) {
            callback("La cedula ya existe");
            return;
        }
        this.registro.push(paciente);
        callback(false);
    }
    listar() {
        let lista = [];
        this.registro.forEach((paciente) => {
            lista.push(paciente.toJOSON());
        });
        return lista;
    }
}
