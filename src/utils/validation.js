export function validateFirstName(value) {
    if (!value || value.trim() === '') {
        return 'First Name is required.';
    }
    if (!/^[a-zA-Z]{2,}$/.test(value.trim())) {
        return 'First Name must contain only letters and be at least 2 characters.';
    }
    return '';
}

export function validateLastName(value) {
    if (!value || value.trim() === '') {
        return 'Last Name is required.';
    }
    if (!/^[a-zA-Z0-9]{2,}$/.test(value.trim())) {
        return 'Last Name must contain only letters and be at least 2 characters.';
    }
    return '';
}

export function validatePassportId(value) {
    if (!value || value.trim() === '') {
        return 'Passport ID is required.';
    }
    if (!/^[a-zA-Z0-9]{6,9}$/.test(value.trim())) {
        return 'Passport ID must be alphanumeric and 6–9 characters long.';
    }
    return '';
}

export function validateFlightNumber(value) {
    if (!value || value.trim() === '') {
        return 'Flight Number is required.';
    }
    if (!/^[A-Z]{2}\d{3,4}$/.test(value.trim())) {
        return 'Flight Number must be 2 uppercase letters followed by 3–4 digits (e.g. PS1234).';
    }
    return '';
}

export function validateBaggageWeight(value) {
    if (!value || value.trim() === '') {
        return 'Baggage Weight is required.';
    }
    if (!/^-?\d+(\.\d{1,2})?$/.test(value.trim())) {
        return 'Baggage Weight must be a valid number (up to 2 decimal places).';
    }
    const weight = parseFloat(value.trim());
    if (weight > 50) {
        return 'Baggage Weight must not exceed 50 kg.';
    }
    return '';
}

export function validateCounterNumber(value) {
    if (!value || value.trim() === '') {
        return 'Counter Number is required.';
    }
    return '';
}

export function validateAll(fields) {
    return {
        firstName: validateFirstName(fields.firstName),
        lastName: validateLastName(fields.lastName),
        passportId: validatePassportId(fields.passportId),
        flightNumber: validateFlightNumber(fields.flightNumber),
        baggageWeight: validateBaggageWeight(fields.baggageWeight),
        counterNumber: validateCounterNumber(fields.counterNumber),
    };
}
