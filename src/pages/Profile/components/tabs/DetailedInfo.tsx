// src/components/ProfilePage/profile/tabs/DetailedInfo.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';
import { useEditMode } from '../../EditModeContext';
import { ExperienceCard } from './ExperienceCard';
import { EducationCard } from './EducationCard';
import { ContactCard } from './ContactCard';
import { EditModal } from './EditModal';
import { Section } from './Section';

interface DetailedInfoProps {
  member: TeamMember;
}

type ModalType = 'experience' | 'education' | 'contact';

export const DetailedInfo: React.FC<DetailedInfoProps> = ({ member }) => {
  const { isEditMode, editedMember, setEditedMember } = useEditMode();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>('experience');
  const [editingData, setEditingData] = useState<any>(null);

  const openModal = (type: ModalType, data?: any) => {
    setModalType(type);
    setEditingData(data || null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingData(null);
  };

  const handleSave = (type: ModalType, data: any) => {
    const newItem = { ...data, id: data.id ?? Date.now() };
    const updated: TeamMember = { ...(editedMember || member) };

    if (type === 'experience') {
      if (data.id) {
        updated.experience = updated.experience.map(it =>
          it.id === data.id ? newItem : it
        );
      } else {
        updated.experience = [...updated.experience, newItem];
      }
    } else if (type === 'education') {
      if (data.id) {
        updated.education = updated.education.map(it =>
          it.id === data.id ? newItem : it
        );
      } else {
        updated.education = [...updated.education, newItem];
      }
    } else if (type === 'contact') {
      if (data.id) {
        updated.contact = (updated.contact || []).map(it =>
          it.id === data.id ? newItem : it
        );
      } else {
        updated.contact = [...(updated.contact || []), newItem];
      }
    }
    
    setEditedMember(updated);
  };

  const handleDelete = (type: ModalType, id: string | number) => {
    const updated: TeamMember = { ...(editedMember || member) };
    
    if (type === 'experience') {
      updated.experience = updated.experience.filter(it => it.id !== id);
    } else if (type === 'education') {
      updated.education = updated.education.filter(it => it.id !== id);
    } else if (type === 'contact') {
      updated.contact = (updated.contact || []).filter(it => it.id !== id);
    }
    
    setEditedMember(updated);
  };

  // Используем editedMember из контекста, fallback на member
  const displayMember = editedMember || member;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="space-y-16">
        {/* Опыт работы */}
        <Section
          title="Опыт работы"
          onAdd={() => openModal('experience')}
          isEditMode={isEditMode}
        >
          <div className="space-y-6">
            {displayMember.experience.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={index}
                onSave={(updated) => handleSave('experience', updated)}
                onDelete={() => handleDelete('experience', exp.id)}
                isEditMode={isEditMode}
              />
            ))}
          </div>
        </Section>

        {/* Образование */}
        <Section
          title="Образование"
          onAdd={() => openModal('education')}
          isEditMode={isEditMode}
        >
          <div className="grid gap-6">
            {displayMember.education.map((edu, index) => (
              <EducationCard
                key={edu.id}
                edu={edu}
                onSave={(updated) => handleSave('education', updated)}
                onDelete={() => handleDelete('education', edu.id)}
                isEditMode={isEditMode}
              />
            ))}
          </div>
        </Section>

        {/* Контакты */}
        <Section title="Контакты и ссылки" isEditMode={isEditMode}>
          <div className="flex flex-wrap gap-4">
            {(displayMember.contact || []).map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                isEditMode={isEditMode}
                onSave={(data) => handleSave('contact', data)}
                onDelete={(id) => handleDelete('contact', id)}
              />
            ))}
          </div>
        </Section>
      </div>

      {/* Модальное окно */}
      <EditModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSave={(data) => handleSave(modalType, data)}
        data={editingData}
        type={modalType}
      />
    </div>
  );
};