export default function SidePanel ({unit, onClose}) {
if (!unit) {
    return (
        <div>
            <p>Select a state or FCT to view details.</p>
        </div>
    );
} 
{
    return (
        <div>
            <h3>{unit.name}</h3>
            <p>Type: {unit.admin_type}</p>
            <p>Zone: {unit.zone}</p>
            <p>Capital: {unit.capital}</p>
            <button onClick={onClose}>Close</button>     
        </div>
    );
}
}