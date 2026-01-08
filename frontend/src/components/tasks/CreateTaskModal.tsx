// @specs/1-frontend-phase-ii/spec.md - CreateTaskModal component
// User Story 4: Create new task

'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { TextArea } from '@/components/common/TextArea';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useTasks } from '@/hooks/useTasks';
import { validateCreateTaskForm } from '@/lib/validation';

interface CreateTaskFormData {
  title: string;
  description?: string;
}

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * CreateTaskModal component - modal for creating new tasks
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 1-6
 */
export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ isOpen, onClose }) => {
  const { createTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateTaskFormData>({
    mode: 'onBlur',
  });

  const onSubmit = async (data: CreateTaskFormData) => {
    setServerError(null);
    setIsSubmitting(true);

    try {
      // Client-side validation
      const validation = validateCreateTaskForm(data.title, data.description);
      if (!validation.valid) {
        setServerError('Please fix the errors above');
        setIsSubmitting(false);
        return;
      }

      // Create task
      await createTask({
        title: data.title.trim(),
        description: data.description?.trim(),
      });

      // Reset form and close modal
      reset();
      onClose();
    } catch (error: any) {
      const message = error?.message || 'Failed to create task';
      setServerError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      reset();
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Task"
      size="md"
      closeOnBackdropClick={!isSubmitting}
      closeOnEsc={!isSubmitting}
      footer={
        <>
          <Button
            onClick={handleClose}
            variant="secondary"
            size="md"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            loadingText="Creating..."
            disabled={isSubmitting}
          >
            Create
          </Button>
        </>
      }
    >
      <form className="space-y-4">
        {/* Server error */}
        {serverError && <ErrorMessage message={serverError} dismissible onDismiss={() => setServerError(null)} />}

        {/* Title field */}
        <Input
          {...register('title', {
            required: 'Task title is required',
            validate: (value) => {
              const trimmed = value.trim();
              if (!trimmed) return 'Task title cannot be empty';
              if (trimmed.length > 255) return 'Task title must be 255 characters or less';
              return true;
            },
          })}
          label="Task Title"
          type="text"
          placeholder="What needs to be done?"
          error={errors.title?.message}
          required
          disabled={isSubmitting}
          autoFocus
        />

        {/* Description field */}
        <TextArea
          {...register('description', {
            validate: (value) => {
              if (!value) return true;
              if (value.length > 2000) {
                return 'Description must be 2000 characters or less';
              }
              return true;
            },
          })}
          label="Description (optional)"
          placeholder="Add more details about this task..."
          error={errors.description?.message}
          showCharCount
          maxLength={2000}
          disabled={isSubmitting}
          rows={4}
        />
      </form>
    </Modal>
  );
};

CreateTaskModal.displayName = 'CreateTaskModal';
