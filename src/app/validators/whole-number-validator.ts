export class WholeNumberValidator{
    validate(value: unknown): boolean {
        return value === 'number' && Number.isInteger(value);
    }
}