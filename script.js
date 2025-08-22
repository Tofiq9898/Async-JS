async function fetchUsers() {
            const response = await fetch('https://northwind.vercel.app/api/suppliers');
            const data = await response.json();
            displayUsers(data);
        }
        function displayUsers(users) {
            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = '';

            users.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.companyName}</td>
                    <td>${user.contactName}</td>
                    <td>${user.contactTitle}</td>
                    <td></td>
                `;
                row.cells[4].appendChild(Object.assign(document.createElement('button'), { textContent: 'Sil', className: 'danger-button', onclick: async () => { 
                    const response = await fetch(`https://northwind.vercel.app/api/suppliers/${user.id}`, { method: 'DELETE' });
                    if (response.ok) row.remove();
                } }));
                tableBody.appendChild(row);
            });
        }

        fetchUsers();