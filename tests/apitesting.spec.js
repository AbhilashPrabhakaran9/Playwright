import {test,expect} from '@playwright/test'

//GET REQUEST
test('@api GET request - fetch users', async ({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    console.log(body);
    expect(body.length).toBeGreaterThan(0);
});

//POST REQUEST
test('@api POST request - Create User', async ({request}) => {
    
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: {
            name:'John Doe',
            email: 'john@example.com'
        }
    });

    //validate status code
    expect(response.status()).toBe(201);

    //validate response body
    const responseBody = await response.json();
    console.log(responseBody);

    expect(responseBody.name).toBe('John Doe');
});

//PATCH REQUEST
test('PATCH request - update user', async({request}) => {
    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/users/1',
        {
            data: {
                email: 'updatedjohn@example.com'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.email).toBe('updatedjohn@example.com');
});

//PUT REQUEST
test('PUT request - update entire user', async({request}) => {
    const response =await request.put(
        'https://jsonplaceholder.typicode.com/users/1',
        {
            data: {
                name: 'John Doe Updated',
                email: 'johnupdated@example.com'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.name).toBe('John Doe Updated');
    expect(responseBody.email).toBe('johnupdated@example.com');
});

//DELETE REQUEST
test('DELETE request - delete user', async ({request}) => {
    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect (response.status()).toBe(200);
    //APIs return 204 (No content) for successful delete
});