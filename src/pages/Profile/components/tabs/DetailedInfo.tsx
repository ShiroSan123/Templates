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
  const { isEditMode } = useEditMode();
  
  const [editedMember, setEditedMember] = useState<TeamMember>(() => member);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>('contact');
  const [editingData, setEditingData] = useState<any>(null);

  const openModal = (type: 'experience' | 'education' | 'contact', data: any = null) => {
    setModalType(type);
    setEditingData(data);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingData(null);
  };

  const handleSave = (type: ModalType, data: any) => {
    setEditedMember(prev => {
      const updated = { ...prev };
      
      if (data.id) {
        // Редактирование существующего
        if (type === 'experience') {
          updated.experience = updated.experience.map(item => 
            item.id === data.id ? data : item
          );
        } else if (type === 'education') {
          updated.education = updated.education.map(item => 
            item.id === data.id ? data : item
          );
        } else if (type === 'contact') {
          updated.contact = (updated.contact || []).map(item => 
            item.id === data.id ? data : item
          );
        }
      } else {
        // Добавление нового
        if (type === 'experience') {
          updated.experience = [...updated.experience, { ...data, id: Date.now() }];
        } else if (type === 'education') {
          updated.education = [...updated.education, { ...data, id: Date.now() }];
        } else if (type === 'contact') {
          updated.contact = [...(updated.contact || []), { ...data, id: Date.now().toString() }];
        }
      }
      
      return updated;
    });
  };

  const handleDelete = (type: ModalType, id: string | number) => {
    setEditedMember(prev => {
      const updated = { ...prev };
      if (type === 'experience') {
        updated.experience = updated.experience.filter(item => item.id !== id);
      } else if (type === 'education') {
        updated.education = updated.education.filter(item => item.id !== id);
      } else if (type === 'contact') {
        updated.contact = (updated.contact || []).filter(item => item.id !== id);
      }
      return updated;
    });
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="space-y-16">
        <Section title="Опыт работы" onAdd={() => openModal('experience')} isEditMode={isEditMode}>
          <div className="space-y-6">
            {editedMember.experience.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={index}
                onSave={(updatedExp) => handleSave('experience', updatedExp)}
                onDelete={() => handleDelete('experience', exp.id)}
                isEditMode={isEditMode}
              />
            ))}
          </div>
        </Section>

        <Section title="Образование" onAdd={() => openModal('education')} isEditMode={isEditMode}>
          <div className="grid gap-6">
            {editedMember.education.map((edu, index) => (
              <EducationCard
                key={edu.id}
                edu={edu}
                onSave={(updatedEdu) => handleSave('education', updatedEdu)}
                onDelete={() => handleDelete('education', edu.id)}
                isEditMode={isEditMode}
              />
            ))}
          </div>
        </Section>

        <Section title="Контакты и ссылки" isEditMode={isEditMode}>
          <div className="flex flex-wrap gap-4">
            {(editedMember.contact || []).map((contact) => (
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