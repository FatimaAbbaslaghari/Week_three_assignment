function ListItem({color}){
    return <li style= {{color:color}}>{color}</li>
}

export default function ColorList({colors}){
    return (
        <ul> 
            {colors.map((color)=>(<ListItem key={color} color= {color}/>))}
        </ul>
    );
}