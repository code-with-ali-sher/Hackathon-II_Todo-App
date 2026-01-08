// @specs/1-frontend-phase-ii/spec.md - EditTaskModal component
// User Story 5: Edit existing task

'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Task } from '@/types/task';
import { Modal } from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import { TextArea } from '@/components/common/TextArea';
import { Button } from '@/components/common/Button';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { useTasks } from '@/hooks/useTasks';
import { validateCreateTaskForm } from '@/lib/validation';

interface EditTaskFormData {
  title: string;
  description?: string;
}

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task;
}

/**
 * EditTaskModal component - modal for editing existing tasks
 * References: @specs/1-frontend-phase-ii/spec.md scenarios 1-5
 */
export const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, task }) => {
  const { updateTask } = useTasks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EditTaskFormData>({
    mode: 'onBlur',
    defaultValues: {
      title: task.title,
      description: task.description,
    },
  });

  // Update default values when task changes
  useEffect(() => {
    if (isOpen) {
      reset({
        title: task.title,
        description: task.description,
      });
    }
  }, [task, isOpen, reset]);

  const onSubmit = async (data: EditTaskFormData) => {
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

      // Update task
      await updateTask(task.id, {
        title: data.title.trim(),
        description: data.description?.trim(),
      });

      // Close modal
      onClose();
    } catch (error: any) {
      const message = error?.message || 'Failed to update task';

      if (error?.status === 403) {
        setServerError('You do not have permission to edit this task');
      } else {
        setServerError(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Edit Task"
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
            loadingText="Saving..."
            disabled={isSubmitting}
          >
            Save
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

EditTaskModal.displayName = 'EditTaskModal';
