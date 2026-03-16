import React, { useState } from 'react';
import { validateAll } from '../utils/validation';
import { generateTagNumber } from '../utils/tagGenerator';
import './BaggageForm.css';

function BaggageForm({ onTagGenerated }) {
    const [fields, setFields] = useState({
        firstName: '',
        lastName: '',
        passportId: '',
        flightNumber: '',
        baggageWeight: '',
        counterNumber: '',
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;
        setFields((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validateAll(fields);
        setErrors(validationErrors);

        const hasErrors = Object.values(validationErrors).some((msg) => msg !== '');
        if (!hasErrors) {
            const passengerName = `${fields.lastName.trim().toUpperCase()} / ${fields.firstName.trim().toUpperCase()}`;
            const tagNumber = generateTagNumber();
            onTagGenerated({
                passengerName,
                flightNumber: fields.flightNumber.trim(),
                tagNumber,
            });
        }
    }

    return (
        <div className="form-panel">
            <h2 className="form-title">Baggage Information Form</h2>
            <form data-testid="baggage-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="firstName">First Name <span className="required">*</span></label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className={errors.firstName ? 'input-error' : ''}
                        data-testid="input-first-name"
                        value={fields.firstName}
                        onChange={handleChange}
                    />
                    {errors.firstName && (
                        <span className="error-message" data-testid="error-first-name">
                            {errors.firstName}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">Last Name <span className="required">*</span></label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className={errors.lastName ? 'input-error' : ''}
                        data-testid="input-last-name"
                        value={fields.lastName}
                        onChange={handleChange}
                    />
                    {errors.lastName && (
                        <span className="error-message" data-testid="error-last-name">
                            {errors.lastName}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="passportId">Passport ID <span className="required">*</span></label>
                    <input
                        type="text"
                        id="passportId"
                        name="passportId"
                        className={errors.passportId ? 'input-error' : ''}
                        data-testid="input-passport-id"
                        value={fields.passportId}
                        onChange={handleChange}
                    />
                    {errors.passportId && (
                        <span className="error-message" data-testid="error-passport-id">
                            {errors.passportId}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="flightNumber">Flight Number <span className="required">*</span></label>
                    <input
                        type="text"
                        id="flightNumber"
                        name="flightNumber"
                        className={errors.flightNumber ? 'input-error' : ''}
                        data-testid="input-flight-number"
                        value={fields.flightNumber}
                        onChange={handleChange}
                    />
                    {errors.flightNumber && (
                        <span className="error-message" data-testid="error-flight-number">
                            {errors.flightNumber}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="baggageWeight">Baggage Weight (kg) <span className="required">*</span></label>
                    <input
                        type="text"
                        id="baggageWeight"
                        name="baggageWeight"
                        className={errors.baggageWeight ? 'input-error' : ''}
                        data-testid="input-baggage-weight"
                        value={fields.baggageWeight}
                        onChange={handleChange}
                    />
                    {errors.baggageWeight && (
                        <span className="error-message" data-testid="error-baggage-weight">
                            {errors.baggageWeight}
                        </span>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="counterNumber">Counter Number <span className="required">*</span></label>
                    <input
                        type="text"
                        id="counterNumber"
                        name="counterNumber"
                        className={errors.counterNumber ? 'input-error' : ''}
                        data-testid="input-counter-number"
                        value={fields.counterNumber}
                        onChange={handleChange}
                    />
                    {errors.counterNumber && (
                        <span className="error-message" data-testid="error-counter-number">
                            {errors.counterNumber}
                        </span>
                    )}
                </div>

                <button
                    type="submit"
                    className="generate-button"
                    data-testid="generate-tag-button"
                >
                    Generate Tag
                </button>
            </form>
        </div>
    );
}

export default BaggageForm;
