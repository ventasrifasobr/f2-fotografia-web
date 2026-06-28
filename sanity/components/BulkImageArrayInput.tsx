'use client'

import {useRef, useState} from 'react'
import {Button, Card, Flex, Stack, Text, useToast} from '@sanity/ui'
import {PatchEvent, insert, setIfMissing, useClient} from 'sanity'
import type {ArrayOfObjectsInputProps} from 'sanity'

type UploadedImageAsset = {
  _id: string
}

const ACCEPTED_IMAGE_TYPES = 'image/jpeg,image/png,image/webp,image/gif'

function createKey() {
  return Math.random().toString(36).slice(2, 12)
}

function fileListToImages(fileList: FileList | null) {
  return Array.from(fileList || []).filter((file) => file.type.startsWith('image/'))
}

export function BulkImageArrayInput(props: ArrayOfObjectsInputProps) {
  const client = useClient({apiVersion: '2024-06-01'})
  const toast = useToast()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadCount, setUploadCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  async function uploadFiles(files: File[]) {
    if (!files.length) {
      toast.push({status: 'warning', title: 'Selecciona imágenes válidas.'})
      return
    }

    setIsUploading(true)
    setUploadCount(0)
    setTotalCount(files.length)

    try {
      const uploadedItems = []

      for (const file of files) {
        const asset = (await client.assets.upload('image', file, {
          filename: file.name
        })) as UploadedImageAsset

        uploadedItems.push({
          _type: 'image',
          _key: createKey(),
          asset: {
            _type: 'reference',
            _ref: asset._id
          }
        })

        setUploadCount((current) => current + 1)
      }

      props.onChange(
        PatchEvent.from([setIfMissing([]), insert(uploadedItems, 'after', [-1])])
      )

      toast.push({
        status: 'success',
        title: `${uploadedItems.length} imagen${uploadedItems.length === 1 ? '' : 'es'} agregada${uploadedItems.length === 1 ? '' : 's'} a la galería.`
      })
    } catch (error) {
      console.error(error)
      toast.push({
        status: 'error',
        title: 'No se pudieron cargar todas las imágenes.',
        description: 'Intenta de nuevo o súbelas en grupos más pequeños.'
      })
    } finally {
      setIsUploading(false)
      setUploadCount(0)
      setTotalCount(0)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  return (
    <Stack space={3}>
      <Card border radius={2} padding={3} tone="primary">
        <Flex align="center" justify="space-between" gap={3} wrap="wrap">
          <Stack space={2}>
            <Text size={1} weight="semibold">
              Carga masiva de fotos
            </Text>
            <Text muted size={1}>
              Puedes seleccionar varias imágenes al mismo tiempo. Se agregarán al final de la galería.
            </Text>
            {isUploading ? (
              <Text muted size={1}>
                Subiendo {uploadCount} de {totalCount} imágenes...
              </Text>
            ) : null}
          </Stack>

          <Button
            disabled={isUploading}
            mode="ghost"
            tone="primary"
            text={isUploading ? 'Subiendo...' : 'Seleccionar varias fotos'}
            onClick={() => fileInputRef.current?.click()}
          />
        </Flex>

        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES}
          multiple
          hidden
          onChange={(event) => uploadFiles(fileListToImages(event.currentTarget.files))}
        />
      </Card>

      {props.renderDefault(props)}
    </Stack>
  )
}
