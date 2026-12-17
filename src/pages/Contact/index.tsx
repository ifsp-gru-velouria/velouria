import { useForm, SubmitHandler } from 'react-hook-form';

import styled, { css } from 'styled-components';

import { RootLayout } from '../../components/Layout';

interface FormData {
    body: string;
    from: string;
    name: string;
    subject: string;
}

const DESTINATION_EMAIL = 'giselemedeirosti@gmail.com';

export default function Page() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>();

    const onSubmit: SubmitHandler<FormData> = ({ name, from, subject, body }) => {
        const emailBody = `Nome: ${name}\nE-mail: ${from}\n\n${body}`;
        const mailtoUrl =
            `mailto:${DESTINATION_EMAIL}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(emailBody)}`;

        window.location.href = mailtoUrl;
    };

    return (
        <RootLayout>
            <PageWrapper>
                <HeaderBlock>
                    <Title>Fale Conosco</Title>
                    <Subtitle>
                        Alô? Alô? Nos mande um e-mail para discutirmos sobre como podemos te ajudar.
                    </Subtitle>
                </HeaderBlock>

                <FormCard onSubmit={handleSubmit(onSubmit)} noValidate>
                    <FormGrid>
                        <StyledInputGroup>
                            <FieldWrapper>
                                <StyledLabel htmlFor="contact-name">Nome *</StyledLabel>
                                <StyledInput
                                    id="contact-name"
                                    placeholder="Seu nome completo"
                                    type="text"
                                    $hasError={Boolean(errors.name)}
                                    {...register('name', {
                                        required: 'Informe seu nome.',
                                    })}
                                />
                                {errors.name && <ErrorText>{errors.name.message}</ErrorText>}
                            </FieldWrapper>

                            <FieldWrapper>
                                <StyledLabel htmlFor="contact-email">E-mail *</StyledLabel>
                                <StyledInput
                                    id="contact-email"
                                    placeholder="voce@exemplo.com"
                                    type="email"
                                    $hasError={Boolean(errors.from)}
                                    {...register('from', {
                                        required: 'Informe seu e-mail.',
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: 'Informe um e-mail válido.',
                                        },
                                    })}
                                />
                                {errors.from && <ErrorText>{errors.from.message}</ErrorText>}
                            </FieldWrapper>

                            <FieldWrapper>
                                <StyledLabel htmlFor="contact-subject">Assunto</StyledLabel>
                                <StyledSelect
                                    id="contact-subject"
                                    {...register('subject', { required: true })}
                                >
                                    <option value="Consultoria">Consultoria</option>
                                    <option value="Capacitação">Capacitação</option>
                                    <option value="Projetos de Engenharia">Projetos de Engenharia</option>
                                    <option value="Prestação de Serviços">Prestação de Serviços</option>
                                    <option value="Outros assuntos">Outros assuntos</option>
                                </StyledSelect>
                            </FieldWrapper>
                        </StyledInputGroup>

                        <MessageWrapper>
                            <StyledLabel htmlFor="contact-body">Mensagem *</StyledLabel>
                            <StyledTextarea
                                id="contact-body"
                                placeholder="Como podemos ajudar no seu projeto?"
                                $hasError={Boolean(errors.body)}
                                {...register('body', {
                                    required: 'Escreva sua mensagem.',
                                })}
                            />
                            {errors.body && <ErrorText>{errors.body.message}</ErrorText>}
                        </MessageWrapper>
                    </FormGrid>

                    <FooterRow>
                        <StyledButton type="submit">Enviar</StyledButton>
                        <HelperHint>
                            Abre seu aplicativo de e-mail padrão para{' '}
                            <DirectLink href={`mailto:${DESTINATION_EMAIL}`}>
                                {DESTINATION_EMAIL}
                            </DirectLink>
                        </HelperHint>
                    </FooterRow>
                </FormCard>
            </PageWrapper>
        </RootLayout>
    );
}

const PageWrapper = styled.section`
    margin: 0 auto;
    max-width: 820px;
    padding: 2rem 1rem 3.5rem;
`;

const HeaderBlock = styled.header`
    margin-bottom: 1.75rem;
`;

const Title = styled.h3`
    font-size: clamp(1.75rem, 3vw, 2.25rem);
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin: 0 0 0.5rem;
`;

const Subtitle = styled.p`
    color: white;
    font-size: 1rem;
    line-height: 1.6;
    margin: 0;
    max-width: 60ch;
`;

const FormCard = styled.form`
    background: #fafafa;
    border: 1px solid #e4e4e7;
    border-radius: 1.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2rem;

    @media (max-width: 640px) {
        border-radius: 1.25rem;
        padding: 1.25rem;
    }
`;

const FormGrid = styled.div`
    display: grid;
    gap: 1.25rem;
    grid-template-columns: minmax(240px, 310px) 1fr;

    @media (max-width: 720px) {
        grid-template-columns: 1fr;
    }
`;

const StyledInputGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const FieldWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
`;

const MessageWrapper = styled(FieldWrapper)`
    height: 100%;
`;

const StyledLabel = styled.label`
    color: #27272a;
    font-size: 0.875rem;
    font-weight: 600;
`;

const fieldBase = css<{ $hasError?: boolean }>`
    background: #ffffff;
    border: 1.5px solid ${({ $hasError }) => ($hasError ? '#dc2626' : '#d4d4d8')};
    border-radius: 0.875rem;
    color: #18181b;
    font-family: inherit;
    font-size: 0.95rem;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
    width: 100%;

    &::placeholder {
        color: #a1a1aa;
    }

    &:focus {
        border-color: ${({ $hasError }) => ($hasError ? '#dc2626' : '#18181b')};
        box-shadow: 0 0 0 3px
            ${({ $hasError }) =>
                $hasError ? 'rgba(220, 38, 38, 0.14)' : 'rgba(24, 24, 27, 0.08)'};
        outline: none;
    }
`;

const StyledInput = styled.input<{ $hasError?: boolean }>`
    ${fieldBase}
    height: 46px;
    padding: 0 0.9rem;
`;

const StyledSelect = styled.select<{ $hasError?: boolean }>`
    ${fieldBase}
    cursor: pointer;
    height: 46px;
    padding: 0 0.9rem;
`;

const StyledTextarea = styled.textarea<{ $hasError?: boolean }>`
    ${fieldBase}
    flex: 1;
    line-height: 1.55;
    min-height: 180px;
    padding: 0.85rem 0.9rem;
    resize: vertical;
`;

const ErrorText = styled.span`
    color: #dc2626;
    font-size: 0.8125rem;
    font-weight: 500;
`;

const FooterRow = styled.div`
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: space-between;
    padding-top: 0.25rem;
`;

const StyledButton = styled.button`
    background: #18181b;
    border: none;
    border-radius: 9999px;
    color: #ffffff;
    cursor: pointer;
    font-size: 0.95rem;
    font-weight: 600;
    height: 48px;
    min-width: 156px;
    padding: 0 1.5rem;
    transition: background-color 0.15s ease, transform 0.1s ease;

    &:hover {
        background: #27272a;
    }

    &:active {
        transform: scale(0.99);
    }

    &:focus-visible {
        box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.25);
        outline: none;
    }
`;

const HelperHint = styled.p`
    color: #71717a;
    font-size: 0.85rem;
    margin: 0;
`;

const DirectLink = styled.a`
    color: #18181b;
    font-weight: 500;
    text-underline-offset: 3px;
`;

