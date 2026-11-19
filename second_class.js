import { Teacher } from "./main_class.js";

export class Professor extends Teacher
{
    #isSciencePerson;


    get IsSciencePerson()
    {
        return this.#isSciencePerson;
    }

    set IsSciencePerson(value)
    {
        if(typeof value === 'boolean')
        {
            this.#isSciencePerson = value;
        }
        else
        {
            throw new Error ("Некорректность");
        }
    }

    _goToClassTeacher()
    {
        throw new Error("Недоступно");
    }

    constructor(n, a, is, iss)
    {
        super(n, a, is);
        this.IsSciencePerson = iss;
    }

    show()
    {
        return `Имя: ${this.Name}, Возраст: ${this.Age}, Является ли классным руководителем: ${this.IsClassTeacher}, Является ли научным деятелем: ${this.IsSciencePerson} `;
    }

    delete()
    {
        this.#isSciencePerson = undefined;
        super.delete();
    }

    static clone(professor)
    {
        return new Professor(professor.Name, professor.Age, professor.IsClassTeacher, professor.IsSciencePerson);
    }
}