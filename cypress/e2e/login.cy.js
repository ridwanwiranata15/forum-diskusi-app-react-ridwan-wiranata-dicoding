
describe('Login E2E Test', () => {
  const mockUser = {
    id: 'user-123',
    name: 'Ridwan',
    email: 'ridwan@example.com',
    avatar: 'https://example.com/avatar.png',
  };

beforeEach(() => {
  let profileRequestCount = 0;

  cy.intercept('GET', '**/v1/users/me', (req) => {
    profileRequestCount += 1;

    if (profileRequestCount === 1) {
      req.reply({
        statusCode: 401,
        body: {
          status: 'fail',
          message: 'Token tidak valid',
        },
      });
    } else {
      req.reply({
        statusCode: 200,
        body: {
          status: 'success',
          data: {
            user: mockUser,
          },
        },
      });
    }
  }).as('getOwnProfile');

  cy.intercept('POST', '**/v1/login', {
    statusCode: 200,
    body: {
      status: 'success',
      message: 'Login berhasil',
      data: {
        token: 'mock-access-token',
      },
    },
  }).as('login');

  cy.visit('/login');

  // Pastikan request preload sudah selesai.
  cy.wait('@getOwnProfile').then((interception) => {
    expect(interception.response.statusCode).to.equal(401);
  });
});

  it('should display login page', () => {
    cy.contains('h1', 'Masuk').should('be.visible');

    cy.get('#email').should('be.visible');
    cy.get('#password').should('be.visible');

    cy.contains('button', 'Masuk').should('be.visible');
  });

  it('should login successfully with valid credentials', () => {
    cy.get('#email')
      .type('ridwan@example.com');

    cy.get('#password')
      .type('password123');

    cy.contains('button', 'Masuk').click();

    // Memastikan API login dipanggil.
    cy.wait('@login').then((interception) => {
      expect(interception.request.body).to.deep.equal({
        email: 'ridwan@example.com',
        password: 'password123',
      });

      expect(interception.response.statusCode).to.equal(200);
    });

    // Memastikan profil pengguna berhasil diambil.
    cy.wait('@getOwnProfile').then((interception) => {
      expect(interception.response.statusCode).to.equal(200);
      expect(interception.response.body.data.user.name)
        .to.equal('Ridwan');
    });

    // Memastikan pengguna diarahkan ke halaman utama.
    cy.location('pathname').should('equal', '/');
  });
});
