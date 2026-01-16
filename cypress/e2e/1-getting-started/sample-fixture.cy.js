/// <reference types="cypress" />

/*
Example Credentials for Testing
Email: testpw20250728@example.com
Password: Password123 
*/

describe('Automation Exercise - Contact Us Form', () => {
    beforeEach(() => {
        cy.visit('https://automationexercise.com/contact_us')
    })

    it('should fill contact form using data from fixture', () => {
        cy.fixture('contact_us').then((data) => {
            // Menampilkan data di Terminal (Server side logging)
            // cy.task('log', 'Data dari Fixture: ' + JSON.stringify(data))

            cy.log('Data dari Fixture:', JSON.stringify(data))
            // 2. Muncul di DevTools Console (Inspect Element -> Console)
            console.log('Data dari Fixture:', data)

            cy.get('.contact-form').should('be.visible')
            cy.get('h2.title').should('contain', 'Get In Touch')

            // Contoh menggunakan selector placeholder
            cy.get('[placeholder="Name"]').type(data.name)

            cy.get('[data-qa="email"]').type(data.email)
            cy.get('[data-qa="subject"]').type(data.subject)
            cy.get('[data-qa="message"]').type(data.message)

            cy.get('[data-qa="name"]').should('have.value', data.name)
            cy.get('[data-qa="email"]').should('have.value', data.email)
            cy.get('[data-qa="subject"]').should('have.value', data.subject)
            cy.get('[data-qa="message"]').should('have.value', data.message)

            cy.get('[data-qa="submit-button"]').click()

            cy.on('window:confirm', () => true)

            cy.get('.status').should('have.text', 'Success! Your details have been submitted successfully.')
        })
    })
})