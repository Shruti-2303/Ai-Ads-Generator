import React from 'react'
import AiToolsList from './components/AiToolsList'
import UsersAdsList from './components/UsersAdsList'

function Dashboard() {
    return (
        <div>
            <AiToolsList />
            <UsersAdsList/>
        </div>
    )
}

export default Dashboard