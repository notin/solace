
import {Advocate} from "@/interfaces/Advocate";

export function isAdvocate(obj: any): obj is Advocate {
    if (!obj || typeof obj !== 'object') return false;
    
    return (
        (obj.id === undefined || typeof obj.id === 'number') &&
        typeof obj.firstName === 'string' &&
        typeof obj.lastName === 'string' &&
        typeof obj.city === 'string' &&
        typeof obj.degree === 'string' &&
        Array.isArray(obj.specialties) &&
        obj.specialties.every((s: any) => typeof s === 'string') &&
        typeof obj.yearsOfExperience === 'number' &&
        typeof obj.phoneNumber === 'number' &&
        (obj.createdAt === undefined || obj.createdAt instanceof Date || typeof obj.createdAt === 'string')
    );
}
