export interface iPaciente {
    nombre: string;
    cedula: string;
    especialidad: string;
    pagoRealizado: string;
}

export default class Cl_mPaciente {
    private _nombre: string = "";
    private _cedula: string = "";
    private _especialidad: string = "";
    private _pagoRealizado: string = "";

    constructor({
        nombre,
        cedula,
        especialidad,
        pagoRealizado,
    }: {
        nombre: string;
        cedula: string;
        especialidad: string;
        pagoRealizado: string;
    }) {
        this.nombre = nombre;
        this.cedula = cedula;
        this.especialidad = especialidad;
        this.pagoRealizado = pagoRealizado;
    }

    set nombre(nombre: string) {
    this._nombre = nombre.trim().toUpperCase();
    }

    get nombre(): string {
        return this._nombre;
    }

    set cedula(cedula: string) {
    this._cedula = cedula.trim().toUpperCase();
    }

    get cedula(): string {
        return this._cedula;
    }

    set especialidad(especialidad: string) {
    this._especialidad = especialidad.trim().toUpperCase();
    }

    get especialidad(): string {
        return this._especialidad;
    }

    set pagoRealizado(pagoRealizado: string) {
    this._pagoRealizado = pagoRealizado.trim().toUpperCase();
    }

    get pagoRealizado(): string {
        return this._pagoRealizado;
    }

    error(): string | false {
        //Validar Nombre
        if (this._nombre.length === 0) return "El nombre no puede estar vacío.";
        //Validar Cedula
        if (this._cedula.length === 0) return "La cedula no puede estar vacío.";
        //Validar Especialidad
        if (this._especialidad.length === 0) return "La especialidad no puede estar vacío.";
        //Validar Pago Realizado
        if (this._pagoRealizado.length === 0) return "El pago realizado no puede estar vacío.";
        return false;
        
    }

    toJOSON(): iPaciente {
        return {
            nombre: this._nombre,
            cedula: this._cedula,
            especialidad: this._especialidad,
            pagoRealizado: this._pagoRealizado,
        };
    }
}