import { Button , Card as CardAntd} from "antd";
import "./card.css"
export const Card = ({title , name , img , id}) => {
    const click = () => {
        console.log(`id: ${id}  name: ${name}`);
    }
    return (

        <>
            <CardAntd title={title} autoFocus={true} className="CardAntd">
                <div className="cardItem">
                    <div className="cardnegr">
                        <h1>{name}</h1>
                        <img src={img} alt=""/>

                        <Button type={"primary"} onClick={click}>Buy now</Button>
                    </div>
                </div>
            </CardAntd>
        </>
    )
}


