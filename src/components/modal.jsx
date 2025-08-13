import { useMemo, useState } from "react";

const ModalPage = ({ data, cancel }) => {
    const [id, setId] = useState(1);

    let realPl = useMemo(() => {
        return data[id].price - data[id].price * (data[id].discount / 100);
    }, [data[id].price, data[id].discount]);

    function func(e) {
        e.stopPropagation();
    }

    const handleAddToCart = () => {
        alert(`maxsulot "${data[id].title}" savatga qoshildi!`);
        
    };


    return (
        <>
            <div className='modal-content' onClick={() => cancel()}>
                <div className='modal-main' onClick={(e) => func(e)}>
                    <div className='close'>
                        <svg
                            onClick={() => cancel()}
                            data-v-8770f10c=''
                            width='28'
                            height='28'
                            viewBox='0 0 24 24'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <rect
                                width='24'
                                height='24'
                                rx='12'
                                fill='#DFE0E2'></rect>
                            <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M8.28033 7.21967C7.98744 6.92678 7.51256 6.92678 7.21967 7.21967C6.92678 7.51256 6.92678 7.98744 7.21967 8.28033L10.9393 12L7.21967 15.7197C6.92678 16.0126 6.92678 16.4874 7.21967 16.7803C7.51256 17.0732 7.98744 17.0732 8.28033 16.7803L12 13.0607L15.7197 16.7803C16.0126 17.0732 16.4874 17.0732 16.7803 16.7803C17.0732 16.4874 17.0732 16.0126 16.7803 15.7197L13.0607 12L16.7803 8.28033C17.0732 7.98744 17.0732 7.51256 16.7803 7.21967C16.4874 6.92678 16.0126 6.92678 15.7197 7.21967L12 10.9393L8.28033 7.21967Z'
                                fill='#4E5155'></path>
                        </svg>
                    </div>

                    <div className='modal-all'>
                        <div className='modal-img'>
                            <img src={data[id].img} alt={data[id].title} />
                        </div>
                        <div className='modal-info'>
                            <p className='modal-info__text'>{data[id].title}</p>
                            <p className='color'>{data[id].color}</p>
                            <div className='btn-group'>
                                {data.map((item) => (
                                    <button
                                        className='select-btn'
                                        key={item.id}
                                        onClick={() => setId(item.id - 1)}>
                                        <img src={item.img} alt={item.title} />
                                    </button>
                                ))}
                            </div>
                            <div className='all-price'>
                                <p>{realPl}</p>
                                <p>{data[id].price}</p>
                            </div>
                            <p>Satuvda {data[id].count} ta bor</p>
                             <button 
                                className='main-btn' 
                                onClick={handleAddToCart} 
                            >
                                Savatga qo'shish
                            </button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ModalPage;
