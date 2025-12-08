
import {Advocate} from "@/interfaces/Advocate";

export function isAdvocate(obj: any): obj is Advocate {
    if (!obj || typeof obj !== 'object') return false;
    
    return (
        typeof obj.id === 'number' &&
        typeof obj.firstName === 'string' &&
        typeof obj.lastName === 'string' &&
        typeof obj.city === 'string' &&
        typeof obj.degree === 'string' &&
        Array.isArray(obj.specialties) &&
        typeof obj.yearsOfExperience === 'number' &&
        typeof obj.phoneNumber === 'number'
    );
}
