import { useState } from "react"
import { useNavigate } from "react-router-dom"


interface FormData {
    name: string
    price: number
    description: string
    image: File | null
}

const AddProduct = () => {
    const navigate = useNavigate()
  
    const [formData,  setFormData] = useState<FormData>({
        name: '',
        price: 0,
        description:'',
        image: null
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
         const { name, value, files } = e.target
         if (name == 'image' && files) {
            setFormData({ ...formData, image: files[0]})
         } else {
            setFormData({ ...formData, [name]: value})
         }
    }

    const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();

          if (!formData.name || !formData.price || !formData.description  ){
              alert('모든 필드를 입력하세요');
              return;
          }

          if (formData.price <= 0 ){
            alert('가격은 0보다 커야 합니다.');
            return;
          }
          navigate(`/products`);
    }

    return(
      <div className="add-product">
        <h2> 상품등록</h2>
          <form onSubmit={handleSubmit}>
             <div>
                <label htmlFor="name">상품명</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="상품명을 입력하세요"
                  value={formData.name}
                  onChange={handleChange}
                  />
                  </div>
                        <div>
                           <label htmlFor="price">가격</label>
                           <input
                             type="number"
                             id="price"
                             name="price"
                             placeholder="가격을 입력하세요"
                             value={formData.price}
                             onChange={handleChange}
                             />
                        </div>
                   
                        <div>
                     <label htmlFor="description">설명</label>
                     <input
                       type="text"
                       id="description"
                       name="description"
                       placeholder="설명을 입력하세요"
                       value={formData.description}
                       onChange={handleChange}
                       />
                  </div>
                <div>
                    <label htmlFor="image">이미지</label>
                    <input
                      type="file"
                      id="image"
                      name="image"
                      onChange={handleChange}
                    />
                </div>
            <button type='submit'>등록</button>
          </form>
      </div>
    )
  }
  

export default AddProduct