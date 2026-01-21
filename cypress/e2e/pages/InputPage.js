export const getFullNameField = () => {
    return cy.get('#fullName')
}

export const getAppendField = () => {
    return cy.get('input#join')
}

export const getInsideField = () => {
    return cy.get('input#getMe')
}

export const getClearMeField = () => {
    return cy.get('input#clearMe')
}

export const getDisableField = () => {
    return cy.get('input#noEdit')
}

export const getReadOnlyField = () => {
    return cy.get('input#dontwrite')
}