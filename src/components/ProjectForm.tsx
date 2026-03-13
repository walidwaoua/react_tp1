import { useState } from 'react';
import styles from './ProjectForm.module.css';
interface ProjectFormProps {
 initialName?: string;
 initialColor?: string;
 onSubmit: (name: string, color: string) => Promise<void> | void;
 onCancel: () => void;
 submitLabel: string;
 saving?: boolean;
}
export default function ProjectForm({
 initialName = '', initialColor = '#3498db',
 onSubmit, onCancel, submitLabel, saving = false
}: ProjectFormProps) {
 const [name, setName] = useState(initialName);
 const [color, setColor] = useState(initialColor);
 async function handleSubmit(e: React.FormEvent) {
 e.preventDefault();
 await onSubmit(name, color);
 }
 return (
 <form className={styles.form} onSubmit={handleSubmit}>
 <input value={name} onChange={e => setName(e.target.value)}
 placeholder="Nom du projet" className={styles.input} required />
 <input type="color" value={color}
 onChange={e => setColor(e.target.value)} className={styles.colorPicker} />
 <button type="submit" className={styles.submit} disabled={saving}>
 {saving ? 'Enregistrement...' : submitLabel}
 </button>
 <button type="button" onClick={onCancel} className={styles.cancel}>Annuler</button>
 </form>
 );
}
