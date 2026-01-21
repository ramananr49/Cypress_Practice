export const getWorkSpaceTab = () => {
    return cy.get('a[routerlink="/test"][class="navbar-item"]')
}

export const getLetCodeWithKoushikTitle = () => {
    return cy.get('h1.title')
}

export const getEditFooter = () => {
    return cy.get('a[href="/edit"]')
}

export const getClickFooter = () => {
    return cy.get('a[href="/button"]')
}

export const getDropdownFooter = () => {
    return cy.get('a[href="/dropdowns"]')
}