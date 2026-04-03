import { useState } from 'react';

export function Form() {
    const [form, setForm] = useState({ login: 'qeee', password: 'q', email: '', tell: '' });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        alert(`Submitted:\nLogin: ${form.login}\nPassword: ${form.password}\nEmail: ${form.email}\nTel: ${form.tell}`);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Login</label>
                <input
                    type="text"
                    name="login"
                    value={form.login}
                    onChange={handleChange}
                    placeholder="Login"
                    style={{background: '#99bbff' }}
                />
            </div>

            <div>
                <label>Password</label>
                <input
                    type="text"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    style={{background: '#ff9999' }}
                />
            </div>

            <div>
                <label>email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    style={{border: '2px solid #f00' }}
                />
            </div>

            <div>
                <label>tell</label>
                <input
                    type="tel"
                    name="tell"
                    value={form.tell}
                    onChange={handleChange}
                    placeholder="Tell"
                    style={{border: '2px solid #f00' }}
                />
            </div>

            <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
                Ok
            </button>
        </form>
    );
}