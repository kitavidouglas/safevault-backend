// Simulating a pg-pool for demonstration
const mockDb = {
    query: async (text, params) => {
        console.log('Executing Secure Query:', text, 'with params:', params);
        return { rows: [{ id: 1, secret_data: 'MIT_PROJECT_FINAL_GRADES', owner: 'admin' }] };
    }
};

exports.findSecretById = async (id, userId) => {
    // Parameterized Query: The ,  syntax prevents SQL Injection
    const query = 'SELECT * FROM secrets WHERE id = $1 AND owner_id = $2';
    const values = [id, userId];
    return await mockDb.query(query, values);
};
