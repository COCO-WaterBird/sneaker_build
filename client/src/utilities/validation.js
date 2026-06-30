export const validateCustomItem = (item) => {
  if (item.shoe_type === 'Slip-On' && item.addon === 'Custom Laces') {
    return 'Slip-On shoes cannot have Custom Laces.'
  }

  return ''
}
