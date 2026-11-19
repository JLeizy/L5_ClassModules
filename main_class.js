export class Teacher
{
    #name = "";
    #age = 1;
    #isClassTeacher = false;

    get Name()
    {
        return this.#name;
    }

    set Name(value)
    {
        if(typeof value === 'string')
        {
            this.#name = value;
        }
        else
        {
            throw new Error ("Некорректность");
        }
    }
    
    get Age()
    {
        return this.#age;
    }

    set Age(value)
    {
        if(Number.isInteger(value) && value >= 0 && value <= 120)
        {
            this.#age = value;
        }
        else
        {
            throw new Error ("Некорректность");
        }
    }

    get IsClassTeacher()
    {
        return this.#isClassTeacher;
    }

    set IsClassTeacher(value)
    {
        if(typeof value === 'boolean')
        {
            this.#isClassTeacher = value;
        }
        else
        {
            throw new Error ("Некорректность");
        }
    }

    constructor(n, a, is)
    {
        this.Name = n;
        this.Age = a;
        this.IsClassTeacher = is;
    }

    show()
    {
        return `Имя: ${this.Name}, Возраст: ${this.Age}, Является ли классным руководителем: ${this.IsClassTeacher} `;
    }

    delete()
    {
        this.#name = undefined;
        this.#age = undefined;
        this.#isClassTeacher = undefined;
        Object.setPrototypeOf(this, null);
        Object.freeze(this);
    }
    
    copy()
    {
        return this;
    }

    _goToClassTeacher()
    {
        if(this.IsClassTeacher === true)
        {
            return "Уже классный руководитель";
        }
        if(this.Age >= 21 && this.IsClassTeacher === false)
        {
            this.IsClassTeacher = true;
            return "Все хорошо. Назначение применилось";
        }
        else
        {
            return "Пока еще рано";
        }
    }

    static clone(teacher)
    {
        return new Teacher(teacher.Name, teacher.Age, teacher.IsClassTeacher);
    }
}