import React from 'react';
import './RegistrationForm.css';
import {useFormik} from "formik";
import * as Yup from 'yup';
import {useNavigate} from "react-router";

const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}:"<>?~`])\S{6,}$/;

const validationSchema = Yup.object({
    firstName: Yup.string().required('Обов`язкове поле')
        .min(2, 'Мінімум 2 символи')
        .max(15, 'Максимум 15 символів'),
    lastName: Yup.string().required('Обов`язкове поле')
        .min(2, 'Мінімум 2 символи')
        .max(15, 'Максимум 15 символів'),
    email: Yup.string().required('Обов`язкове поле')
        .matches(STRICT_EMAIL_REGEX, 'Некоректний Email'),
    password: Yup.string().required('Обов`язкове поле')
        .min(6, 'Мінімум 6 символів')
        .matches(PASSWORD_REGEX, 'Пароль мє містити: 1 велику літеру, 1 цифру, and 1 спеціальний символ.'),
    confirmPassword: Yup.string().required('Обов`язкове поле')
        .oneOf([Yup.ref('password'), null], 'Паролі мають співпадати'),
})

function RegistrationForm() {

    const navigate = useNavigate();
    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema,
        onSubmit: (values, {setSubmitting, setFieldError, resetForm}) => {
            const STORAGE_KEY = 'registeredUsers';
            const existingUsersString = localStorage.getItem(STORAGE_KEY);
            let existingUsers = existingUsersString ? JSON.parse(existingUsersString) : [];
            const userExists = existingUsers.find(user => user.email === values.email);

            if (userExists) {
                setFieldError('email', 'Такий email вже зареєстрований.');
                setSubmitting(false);
            } else {
                const newUser = {
                    id: Date.now(),
                    email: values.email,
                    password: values.password,
                    firstName: values.firstName,
                    lastName: values.lastName,
                };

                existingUsers.push(newUser);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(existingUsers));
                navigate('/auth');
                resetForm();
            }
        }
    })

    return (
        <div className="reg-form-container">
            <h1>Реєстрація</h1>
            <form onSubmit={formik.handleSubmit}>
                <div>
                    {formik.errors.firstName && <p className="error">{formik.errors.firstName}</p>}
                    <input
                        type="text"
                        name="firstName"
                        value={formik.values.firstName}
                        placeholder="Ім`я"
                        onChange={formik.handleChange}
                    />
                    {formik.errors.lastName && <p className="error">{formik.errors.lastName}</p>}
                    <input
                        type="text"
                        name="lastName"
                        value={formik.values.lastName}
                        placeholder="Прізвище"
                        onChange={formik.handleChange}
                    />
                    {formik.errors.email && <p className="error">{formik.errors.email}</p>}
                    <input
                        type="text"
                        name="email"
                        value={formik.values.email}
                        placeholder="Email"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    {formik.errors.password && <p className="error">{formik.errors.password}</p>}
                    <input
                        type="password"
                        name="password"
                        value={formik.values.password}
                        placeholder="Пароль"
                        onChange={formik.handleChange}
                    />
                    {formik.errors.confirmPassword && <p className="error">{formik.errors.confirmPassword}</p>}
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formik.values.confirmPassword}
                        placeholder="Підтвердіть пароль"
                        onChange={formik.handleChange}
                    />
                    <button disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting}>Зареєструватись</button>
                </div>
            </form>
        </div>
    );
}

export default RegistrationForm;