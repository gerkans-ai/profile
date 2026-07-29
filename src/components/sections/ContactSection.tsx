import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Mail, Link as Linkedin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { EMAIL, LINKEDIN_URL } from '@/data'
import { sendContactEmail } from '@/services/contact'
import { cn } from '@/utils'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    description: 'Drop me an email anytime',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'gerard-kanters',
    href: LINKEDIN_URL,
    description: 'Connect professionally',
  },
]

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (_data: ContactFormData) => {
    setErrorMessage(null)
    setStatus('loading')

    try {
      await sendContactEmail(_data)
      setStatus('success')
      reset()
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong while sending your message.')
    }
  }

  return (
    <section id="contact" className="py-24">
      <Container>
        <div className="text-center mb-14">
          <SectionTitle
            eyebrow="Get In Touch"
            title="Let's Work"
            titleHighlight="Together"
            subtitle="Planning a social campaign, content project, or brand collaboration? I'd love to hear about it."
            centered
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card border border-[#1E293B] rounded-2xl p-6 mb-6">
              <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center mb-4">
                <Send className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC] light:text-slate-900 mb-2">Open to Work</h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                I'm open to social media roles, freelance content projects, and brand collaborations in Jakarta or hybrid settings.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="text-xs text-[#10B981] font-medium">Available for hire</span>
              </div>
            </div>

            {contactLinks.map(({ icon: Icon, label, value, href, description }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group flex items-center gap-4 glass-card border border-[#1E293B] hover:border-[#3B82F6]/40 rounded-xl p-4 transition-all duration-300 card-glow"
              >
                <span className="w-10 h-10 rounded-xl bg-[#1E293B] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3B82F6]/10 transition-colors">
                  <Icon className="w-4 h-4 text-[#94A3B8] group-hover:text-[#3B82F6] transition-colors" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] text-[#64748B] uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-slate-900 light:text-slate-900 dark:text-[#F8FAFC] truncate">{value}</p>
                  <p className="text-[11px] text-[#64748B]">{description}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right - Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-card border border-[#1E293B] rounded-2xl p-6 md:p-8 relative overflow-hidden">
              {/* Gradient decoration */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#06B6D4]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC] light:text-slate-900 mb-6">Send a Message</h3>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-[#10B981]" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-[#F8FAFC] mb-2">Message Sent!</h4>
                    <p className="text-sm text-[#94A3B8]">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    {status === 'error' && errorMessage && (
                      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}
                    {/* Name & Email row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        label="Name"
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        required
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <FormField
                        label="Email"
                        id="contact-email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        error={errors.email?.message}
                        {...register('email')}
                      />
                    </div>

                    <FormField
                      label="Subject"
                      id="contact-subject"
                      type="text"
                      placeholder="What's this about?"
                      required
                      error={errors.subject?.message}
                      {...register('subject')}
                    />

                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="block text-xs font-medium text-[#94A3B8]">
                        Message <span className="text-[#3B82F6]" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell me about your campaign, brand, or content idea..."
                        {...register('message')}
                        className={cn(
                          'w-full bg-white dark:bg-[#0F172A] border text-slate-900 dark:text-[#F8FAFC] text-sm rounded-xl px-4 py-3 placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-none',
                          'focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all duration-200',
                          errors.message ? 'border-red-500/50' : 'border-[#1E293B] hover:border-[#334155]'
                        )}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={status === 'loading'}
                      className="w-full justify-center"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  required?: boolean
}

const FormField = ({ label, id, error, required, ...props }: FormFieldProps) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="block text-xs font-medium text-[#94A3B8]">
      {label} {required && <span className="text-[#3B82F6]" aria-hidden="true">*</span>}
    </label>
    <input
      id={id}
      {...props}
      className={cn(
        'w-full bg-white dark:bg-[#0F172A] border text-slate-900 dark:text-[#F8FAFC] text-sm rounded-xl px-4 py-3 placeholder:text-slate-500 dark:placeholder:text-slate-400',
        'focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all duration-200',
        error ? 'border-red-500/50' : 'border-[#1E293B] hover:border-[#334155]'
      )}
    />
    {error && (
      <p className="text-xs text-red-400 flex items-center gap-1">
        <AlertCircle className="w-3 h-3" />
        {error}
      </p>
    )}
  </div>
)
