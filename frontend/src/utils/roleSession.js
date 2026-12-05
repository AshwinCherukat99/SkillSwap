const ROLE_STORAGE_KEYS={
    user:[
        'acess_token',
        'refresh_token',
        'user'
    ],
    mentor:[
        'mentor_access_token',
        'mentor_refresh_token',
        'mentor'
    ],
    admin:[
        'admin_access_token',
        'admin_refresh_token',
        'admin_user'
    ]
}

export const clearOtherRoleSessions=(activeRole)=>{
    Object.entries(ROLE_STORAGE_KEYS).forEach(([role,keys])=>{
        if (role===activeRole) return
        keys.forEach((key)=>{
            localStorage.removeItem(key)
        })
    })
}