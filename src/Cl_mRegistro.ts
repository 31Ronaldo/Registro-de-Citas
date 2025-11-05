import Cl_mPaciente, {iPaciente} from "./Cl_mPaciente.js";

    export default class Cl_mRegistro {
        private registro: Cl_mPaciente[] = [];

        agregarPaciente({
            paciente,
            callback,
        }: {
            paciente: Cl_mPaciente;
            callback: (error: string | false) => void;
    }): void {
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

        listar(): iPaciente[] {
            let lista: iPaciente[] = [];
            this.registro.forEach((paciente) => {
                lista.push(paciente.toJOSON());
            })
            return lista;
        }
    }