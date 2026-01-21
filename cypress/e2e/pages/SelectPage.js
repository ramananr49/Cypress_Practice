export const getFruitDropdown = () => {
    return cy.get('select#fruits');
}

export const getFruitSelectText = () => {
    return cy.get('p[class="subtitle"]')
}