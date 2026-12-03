export interface ConsultationInput {
  name: string;
  email: string;
  scope: string;
  location: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationInput, string>>;
}

export function cycleGalleryIndex(current: number, direction: 'prev' | 'next', total: number): number {
  if (total <= 0) return 0;
  const normalized = ((current % total) + total) % total;
  return direction === 'next'
    ? (normalized + 1) % total
    : (normalized - 1 + total) % total;
}

export function filterGalleryByCategory<T extends { category: string }>(
  items: T[],
  category: string,
): T[] {
  if (!category || category === 'All') {
    return items;
  }
  return items.filter((item) => item.category.toLowerCase() === category.toLowerCase());
}

export function formatStudioTime(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return '12:00 PM';
  }
}

export function validateConsultationForm(input: ConsultationInput): ValidationResult {
  const errors: Partial<Record<keyof ConsultationInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!input.scope.trim()) {
    errors.scope = 'Please select a design scope.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please share brief project details (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
