import { useEffect, useState } from 'react';
import Modal from '../../components/UI/Modal/Modal';
import Input from '../../components/UI/Input/Input';
import Button from '../../components/UI/Button/Button';
import styles from './UserRoleModal.module.scss';
import type { User } from '../../mock/users';

type Props = {
  open: boolean;
  user: User | null;
  onClose: () => void;
  onSave: (user: User) => void;
};

const roleOptions: User['role'][] = ['Менеджер', 'Преподаватель', 'Пользователь'];

export default function UserRoleModal({ open, user, onClose, onSave }: Props) {
  const [selectedRole, setSelectedRole] = useState<User['role']>('Пользователь');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (user) setSelectedRole(user.role);
  }, [user]);

  if (!user) {
    return <Modal open={open} onClose={onClose} />;
  }

  return (
    <Modal open={open} title="Изменить роль" onClose={onClose}>
      <div className={styles.fields}>
        <Input label="ФИО" value={user.fullName} readOnly />
        <Input label="Логин" value={user.login} readOnly />
        <Input label="Телефон" value={user.phone} readOnly />
      </div>
      <div className={styles.roles}>
        <button
          type="button"
          className={styles.dropdown}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{selectedRole}</span>
          <span className={styles.plus}>+</span>
        </button>
        {menuOpen && (
          <div className={styles.dropdownMenu}>
            {roleOptions.map((role) => (
              <button
                key={role}
                type="button"
                className={
                  role === selectedRole
                    ? `${styles.roleItem} ${styles.active}`
                    : styles.roleItem
                }
                onClick={() => {
                  setSelectedRole(role);
                  setMenuOpen(false);
                }}
              >
                <span>{role}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => onSave({ ...user, role: selectedRole })}>
          Сохранить
        </Button>
        <Button variant="primary" onClick={onClose}>
          Отмена
        </Button>
      </div>
    </Modal>
  );
}
