'use client'

import {useDocumentOperation} from 'sanity'
import type {DocumentActionComponent, DocumentActionProps} from 'sanity'

export const DeleteGalleryAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const {delete: deleteOperation} = useDocumentOperation(props.id, props.type)

  if (props.type !== 'gallery') return null

  return {
    label: 'Eliminar galería',
    tone: 'critical',
    title: 'Eliminar esta galería de Sanity',
    disabled: Boolean(deleteOperation.disabled),
    dialog: {
      type: 'confirm',
      tone: 'critical',
      message:
        'Esta acción eliminará la galería seleccionada. Úsala solo para galerías de prueba o contenido que ya no debe existir.',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Sí, eliminar galería',
      onConfirm: () => {
        deleteOperation.execute()
        props.onComplete()
      },
      onCancel: props.onComplete
    }
  }
}

DeleteGalleryAction.action = 'delete'
DeleteGalleryAction.displayName = 'DeleteGalleryAction'
