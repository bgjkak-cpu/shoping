import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import users from '../data/users.json'

 
interface SingInForm {
    username: string
    password: string
}

const SignIn = () => {
     const [formData, setFormData] = useState<SingInForm>({
        username: '',
        password: '',
     })

     const [loginResult,  setLoginResult] = useState<string>('')

     const navigate = useNavigate();
      
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target
      setFormData({ ...formData, [name]: value})
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { username, password } = formData

        if (!username || !password){
            alert('아이디와 비밀번호를 모두 입력 해주세요')
            return
        }

        const user = users.find(user => 
             user.username === username && user.password === password)
          if(!user) {
            alert('아이디 또는 비밀번호가 올바르지 않습니다')
            setLoginResult('fail')
            return
          }
          console.log('로그인 시도', formData)
        
        if( user.role === 'admin'){
             setLoginResult('success')
             navigate('/dashbord', { state: { username: user.username, role: user.role}})
        } else {
            setLoginResult('success')
            navigate('/products')
        }
    }
      return (
         <div className="signin">
            <h2>로그인</h2>
            <br></br>
            <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="username">아 이 디 </label>
                  <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="아이디를 입력하세요"
                  value={formData.username}
                  onChange={handleChange} />
                </div>
                
                <div>
                    <label htmlFor="password">비밀번호 </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="비밀번호를 입력하세요"
                      value={formData.password}
                      onChange={handleChange} />
                </div>
                <br></br>
                <button type="submit">로그인</button>
            </form>
            {loginResult === 'fail'  && <p className="erroe">  로그인 실패 다시</p>}
         </div>
      )
}

export default SignIn


