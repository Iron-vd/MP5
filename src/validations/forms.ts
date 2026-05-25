export interface ValidationError {
  field: string;
  message: string;
}

export const validations = {
  validateAdhesionForm: (data: {
    prenomNom: string;
    email: string;
    motivations: string;
    objectifsDeclares: string;
  }): ValidationError[] => {
    const errors: ValidationError[] = [];

    if (!data.prenomNom || data.prenomNom.trim().length < 3) {
      errors.push({ field: 'prenomNom', message: 'Le prénom et nom doivent contenir au moins 3 caractères.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      errors.push({ field: 'email', message: 'Veuillez renseigner une adresse email d\'excellence valide.' });
    }

    if (!data.motivations || data.motivations.trim().length < 20) {
      errors.push({ field: 'motivations', message: 'Veuillez préciser vos motivations de façon circonstanciée (minimum 20 caractères).' });
    }

    if (!data.objectifsDeclares || data.objectifsDeclares.trim().length < 15) {
      errors.push({ field: 'objectifsDeclares', message: 'Veuillez détailler au moins un objectif de gouvernance (minimum 15 caractères).' });
    }

    return errors;
  },

  validateLoginForm: (email: string): ValidationError[] => {
    const errors: ValidationError[] = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      errors.push({ field: 'email', message: 'Le format de l\'adresse email est incorrect.' });
    }

    return errors;
  }
};
