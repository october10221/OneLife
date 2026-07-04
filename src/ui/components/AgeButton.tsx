type AgeButtonProps = {
  disabled: boolean
  onAgeUp: () => void
}

export function AgeButton({ disabled, onAgeUp }: AgeButtonProps) {
  return (
    <button className="primary-button" type="button" disabled={disabled} onClick={onAgeUp}>
      Age +1
    </button>
  )
}
