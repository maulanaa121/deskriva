
import React, { useEffect, useRef, useState } from 'react'
import {
  Clock,
  CircleHelp,
  CheckCircle2,
  XCircle,
  Trophy,
  LoaderCircle,
  ArrowRight,
  RotateCcw,
  UserRound,
  BookOpen,
} from 'lucide-react'

import {
  getSoalQuiz,
  mulaiQuiz,
  jawabQuiz,
  selesaikanQuiz,
} from '../../services/soalService'


// ==========================================
// DATA SOAL QUIZ
// ==========================================


// ==========================================
// KOMPONEN HERO QUIZ
// ==========================================

const HeroQuiz = () => {
 const [phase, setPhase] = useState('loading')

  const [name, setName] = useState(() => {
    return localStorage.getItem('deskriva_quiz_name') || ''
  })

  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(600)

  const [feedback, setFeedback] = useState(null)
  const [checkingAnswer, setCheckingAnswer] = useState(false)
  const [loadingError, setLoadingError] = useState('')
  const [answerError, setAnswerError] = useState('')


  const [hasilQuizId, setHasilQuizId] = useState(null)
  const [hasilAkhir, setHasilAkhir] = useState(null)
  const [finishError, setFinishError] = useState('')
  const [isFinishing, setIsFinishing] = useState(false)

  // Mencegah proses penyelesaian Quiz dipanggil berkali-kali
  const finishStartedRef = useRef(false)


  // ==========================================
  // LOADING SCREEN
  // ==========================================


useEffect(() => {
  let isMounted = true

  const fetchQuiz = async () => {
    try {
      setPhase('loading')
      setLoadingError('')

      console.log('Mulai mengambil soal dari Supabase...')

      const data = await getSoalQuiz()

      console.log('Data soal dari Supabase:', data)

      if (!data || data.length === 0) {
        throw new Error('Belum ada soal aktif yang tersedia.')
      }

      const formattedQuestions = data.map((item) => ({
        id: item.id,
        question: item.pertanyaan,
        options: ['A', 'B', 'C', 'D'].map(
          (huruf) => item.pilihan?.[huruf] || ''
        ),
      }))

      if (isMounted) {
        setQuestions(formattedQuestions)

        // Menampilkan loading minimal 1 detik
        await new Promise((resolve) => setTimeout(resolve, 1000))

        setPhase('name')
      }
    } catch (error) {
      console.error('Gagal mengambil soal:', error)

      if (isMounted) {
        setLoadingError(
          error.message || 'Gagal mengambil soal dari Supabase.'
        )
        setPhase('error')
      }
    }
  }

  fetchQuiz()

  return () => {
    isMounted = false
  }
}, [])


const finishQuiz = async (waktuHabis = false) => {
  if (!hasilQuizId || finishStartedRef.current) return

  finishStartedRef.current = true
  setIsFinishing(true)
  setFinishError('')

  try {
    const hasil = await selesaikanQuiz(
      hasilQuizId,
      waktuHabis
    )

    // Nilai dari Supabase menjadi sumber hasil akhir
    setHasilAkhir(hasil)
    setScore(hasil.jumlah_benar)

    setPhase('result')
  } catch (error) {
    console.error('Gagal menyimpan hasil Quiz:', error)

    setFinishError(
      error.message || 'Gagal menyimpan hasil Quiz.'
    )

    // Izinkan pengguna mencoba menyimpan kembali
    finishStartedRef.current = false
  } finally {
    setIsFinishing(false)
  }
}


  // ==========================================
  // TIMER QUIZ (10 MENIT)
  // ==========================================


useEffect(() => {
  if (phase !== 'quiz') return

  const interval = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) return 0
      return prev - 1
    })
  }, 1000)

  return () => clearInterval(interval)
}, [phase])

// Otomatis menyimpan hasil ketika waktu habis
useEffect(() => {
  if (phase === 'quiz' && timeLeft === 0) {
    finishQuiz(true)
  }
}, [timeLeft, phase])


  // ==========================================
  // FORMAT WAKTU
  // ==========================================

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`
  }

  // ==========================================
  // MULAI QUIZ
  // ==========================================


const startQuiz = async (e) => {
  e.preventDefault()

  const trimmedName = name.trim()

  if (!trimmedName || questions.length === 0) return

  try {
    setPhase('loading')
    setLoadingError('')
    setFinishError('')

    finishStartedRef.current = false

    // Membuat sesi Quiz dan menyimpan nama peserta
    const id = await mulaiQuiz(
      trimmedName,
      questions.map((item) => item.id)
    )

    setHasilQuizId(id)
    setHasilAkhir(null)

    localStorage.setItem('deskriva_quiz_name', trimmedName)

    setName(trimmedName)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setAnswered(false)
    setScore(0)
    setFeedback(null)
    setAnswerError('')
    setTimeLeft(600)

    setPhase('quiz')
  } catch (error) {
    console.error('Gagal memulai Quiz:', error)

    setLoadingError(
      error.message || 'Gagal memulai Quiz. Silakan coba lagi.'
    )

    setPhase('error')
  }
}


  // ==========================================
  // PILIH JAWABAN
  // ==========================================


const handleAnswer = async (index) => {
  if (
    answered ||
    checkingAnswer ||
    phase !== 'quiz' ||
    !hasilQuizId
  ) return

  setSelectedAnswer(index)
  setCheckingAnswer(true)
  setAnswerError('')

  try {
    const hurufJawaban = ['A', 'B', 'C', 'D'][index]

    const hasil = await jawabQuiz(
      hasilQuizId,
      questions[currentQuestion].id,
      hurufJawaban
    )

    setFeedback(hasil)
    setAnswered(true)

    if (hasil.benar) {
      setScore((prev) => prev + 1)
    }
  } catch (error) {
    console.error('Gagal memeriksa jawaban:', error)

    setAnswerError(
      error.message || 'Gagal memeriksa jawaban. Silakan coba kembali.'
    )

    setSelectedAnswer(null)
  } finally {
    setCheckingAnswer(false)
  }
}

  // ==========================================
  // SOAL BERIKUTNYA
  // ==========================================

const nextQuestion = () => {
  if (!answered) return

  if (currentQuestion === questions.length - 1) {
    finishQuiz(false)
    return
  }

  setCurrentQuestion((prev) => prev + 1)
  setSelectedAnswer(null)
  setAnswered(false)
  setFeedback(null)
  setAnswerError('')
}


  // ==========================================
  // ULANGI QUIZ
  // ==========================================


const restartQuiz = () => {
  setCurrentQuestion(0)
  setSelectedAnswer(null)
  setAnswered(false)
  setFeedback(null)
  setAnswerError('')
  setScore(0)
  setTimeLeft(600)

  setHasilQuizId(null)
  setHasilAkhir(null)
  setFinishError('')
  setIsFinishing(false)

  finishStartedRef.current = false

  setPhase('name')
}


  // ==========================================
  // DATA SOAL AKTIF
  // ==========================================
const activeQuestion = questions[currentQuestion]

const isCorrect = feedback?.benar === true

const progress = questions.length > 0
  ? ((currentQuestion + 1) / questions.length) * 100
  : 0


const nilaiAkhir = hasilAkhir?.nilai ?? 0

const jumlahSalah = hasilAkhir?.jumlah_salah ?? 0

  // ==========================================
  // LOADING SCREEN
  // ==========================================

if (phase === 'loading') {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#28A98A] to-[#DDF5EB] px-4">
      <div className="text-center">
        <LoaderCircle
          size={48}
          className="mx-auto animate-spin text-[#25A783]"
        />

        <h2 className="mt-5 text-xl font-bold text-gray-800">
          Menyiapkan Quiz...
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Sedang mengambil soal dari database.
        </p>
      </div>
    </section>
  )
}

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#28A98A] via-[#A5DEC9] to-[#F0FAF5] px-4 pb-16 pt-28 font-poppins sm:px-6 sm:pt-32">

      {/* Dekorasi Background */}
      <div className="pointer-events-none absolute -left-20 top-40 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#25A783]/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-180px)] max-w-4xl items-center justify-center">

        {/* ================================== */}
        {/* FORM NAMA */}
        {/* ================================== */}

        {phase === 'name' && (

          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-[0_12px_35px_rgba(0,0,0,0.15)] sm:p-10">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#DDF5EB] text-[#25A783]">
              <UserRound size={32} />
            </div>

            <div className="text-center">
              <span className="rounded-full bg-[#E4F7EF] px-4 py-2 text-xs font-semibold text-[#25A783]">
                QUIZ DESKRIVA
              </span>

              <h1 className="mt-5 text-2xl font-bold text-gray-800 sm:text-3xl">
                Siap Menguji Pengetahuanmu?
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                Sebelum memulai petualangan belajar, silakan
                masukkan namamu terlebih dahulu.
              </p>
            </div>

            <form onSubmit={startQuiz} className="mt-8">

              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Nama Lengkap
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama kamu..."
                maxLength={50}
                required
                className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#25A783] focus:bg-white"
              />

              <div className="mt-5 grid grid-cols-2 gap-3">

                <div className="rounded-xl bg-[#F0FAF5] p-4 text-center">
                  <Clock className="mx-auto mb-2 text-[#25A783]" size={23} />
                  <p className="text-xs text-gray-500">Waktu</p>
                  <p className="font-bold text-gray-800">10 Menit</p>
                </div>

                <div className="rounded-xl bg-[#F0FAF5] p-4 text-center">
                  <BookOpen className="mx-auto mb-2 text-[#25A783]" size={23} />
                  <p className="text-xs text-gray-500">Jumlah Soal</p>
                  <p className="font-bold text-gray-800">{questions.length} Soal</p>
                </div>

              </div>

              <button
                type="submit"
                disabled={!name.trim()}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#36B994] to-[#168568] px-5 py-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                Mulai Quiz
                <ArrowRight size={19} />
              </button>

            </form>

          </div>
        )}

        {/* ================================== */}
        {/* HALAMAN QUIZ */}
        {/* ================================== */}

        {phase === 'quiz' && (

          <div className="w-full rounded-3xl bg-white p-5 shadow-[0_12px_35px_rgba(0,0,0,0.15)] sm:p-8 md:p-10">

            {/* Header Quiz */}
            <div className="mb-7 flex flex-wrap items-center justify-center gap-3">

              <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#36B994] to-[#168568] px-6 py-3 text-white shadow-md">
                <CircleHelp size={23} />
                <span className="text-sm font-semibold sm:text-base">
                  Quiz Teks Deskripsi
                </span>
              </div>

            </div>

            {/* Progress dan Timer */}
            <div className="mb-7 flex items-center gap-3 sm:gap-5">

              <div className="flex flex-1 items-center">

                {questions.map((item, index) => (
                  <React.Fragment key={item.id}>

                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition sm:h-9 sm:w-9 sm:text-sm ${
                        index <= currentQuestion
                          ? 'bg-[#25A783] text-white'
                          : 'bg-[#C7DAD3] text-white'
                      }`}
                    >
                      {index + 1}
                    </div>

                    {index !== questions.length - 1 && (
                      <div className={`h-1 flex-1 ${
                        index < currentQuestion
                          ? 'bg-[#25A783]'
                          : 'bg-[#C7DAD3]'
                      }`} />
                    )}

                  </React.Fragment>
                ))}

              </div>

              <div className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-white ${
                timeLeft <= 60 ? 'bg-red-500' : 'bg-[#53B79D]'
              }`}>
                <Clock size={17} />
                <div>
                  <p className="text-[10px]">Waktu</p>
                  <p className="font-mono text-sm font-bold">
                    {formatTime(timeLeft)}
                  </p>
                </div>
              </div>

            </div>

            {/* Informasi Peserta */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-xs text-gray-500 sm:text-sm">
                Peserta: <span className="font-semibold text-[#25A783]">{name}</span>
              </p>

              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Soal {currentQuestion + 1} dari {questions.length}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#25A783] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Pertanyaan */}
            <div className="mb-5 rounded-2xl bg-[#D8F0E8] p-4 sm:p-5">
              <p className="text-sm font-medium leading-relaxed text-gray-800 sm:text-base">
                {activeQuestion.question}
              </p>
            </div>

            {/* Pilihan Jawaban */}
            <div className="space-y-3">

              {activeQuestion.options.map((option, index) => {

                const isSelected = selectedAnswer === index
                const isAnswerCorrect =
  answered &&
  ['A', 'B', 'C', 'D'][index] === feedback?.jawaban_benar

                let optionStyle = 'border-[#45B497] hover:bg-[#EAF8F2]'

                if (answered && isAnswerCorrect) {
                  optionStyle = 'border-green-500 bg-green-50 text-green-700'
                } else if (answered && isSelected && !isAnswerCorrect) {
                  optionStyle = 'border-red-500 bg-red-50 text-red-700'
                } else if (answered) {
                  optionStyle = 'border-gray-200 bg-gray-50 opacity-60'
                }

                return (
                  <button
                    key={index}
                    type="button"
                    disabled={answered || checkingAnswer}
                    onClick={() => handleAnswer(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-all duration-200 sm:gap-4 sm:p-4 ${optionStyle} disabled:cursor-default`}
                  >

                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white sm:h-9 sm:w-9 ${
                      answered && isAnswerCorrect
                        ? 'bg-green-500'
                        : answered && isSelected
                          ? 'bg-red-500'
                          : 'bg-[#25A783]'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1 text-xs font-medium leading-relaxed sm:text-sm">
                      {option}
                    </span>

                    {answered && isAnswerCorrect && (
                      <CheckCircle2 className="shrink-0 text-green-600" size={21} />
                    )}

                    {answered && isSelected && !isAnswerCorrect && (
                      <XCircle className="shrink-0 text-red-500" size={21} />
                    )}

                  </button>
                )
              })}

            </div>
            {checkingAnswer && (
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#25A783]">
                  <LoaderCircle size={18} className="animate-spin" />
                  Memeriksa jawaban...
                </div>
              )}

            {/* Feedback Jawaban */}
            {answered && (

              <div className={`mt-5 rounded-xl border p-4 ${
                isCorrect
                  ? 'border-green-200 bg-green-50'
                  : 'border-red-200 bg-red-50'
              }`}>

                <div className="flex items-center gap-2">

                  {isCorrect ? (
                    <CheckCircle2 className="text-green-600" size={22} />
                  ) : (
                    <XCircle className="text-red-500" size={22} />
                  )}

                  <p className={`text-sm font-bold ${
                    isCorrect ? 'text-green-700' : 'text-red-600'
                  }`}>
                    {isCorrect ? 'Jawaban Benar!' : 'Jawaban Kurang Tepat!'}
                  </p>

                </div>

                {!isCorrect && (
  <p className="mt-2 text-xs leading-relaxed text-gray-600">
    Jawaban yang benar adalah:
    <span className="ml-1 font-semibold text-green-700">
      {feedback?.jawaban_benar}
      {' : '}
      {activeQuestion.options[
        ['A', 'B', 'C', 'D'].indexOf(feedback?.jawaban_benar)
      ]}
    </span>
  </p>
)}

{feedback?.pembahasan && (
  <div className="mt-3 border-t border-gray-200/70 pt-3">
    <p className="text-xs font-bold text-gray-700">
      Pembahasan:
    </p>
    <p className="mt-1 text-xs leading-relaxed text-gray-600">
      {feedback.pembahasan}
    </p>
  </div>
)}

              </div>
            )}

{finishError && (
  <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
    <p className="text-sm text-red-600">
      {finishError}
    </p>

    <button
      type="button"
      onClick={() => finishQuiz(timeLeft === 0)}
      disabled={isFinishing}
      className="mt-3 rounded-lg bg-red-500 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
    >
      {isFinishing ? 'Menyimpan...' : 'Coba Simpan Hasil'}
    </button>
  </div>
)}


            {/* Tombol Selanjutnya */}
            {answered && (

              <button
                type="button"
                onClick={nextQuestion}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#36B994] to-[#168568] px-5 py-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                {currentQuestion === questions.length - 1
                  ? 'Lihat Hasil Quiz'
                  : 'Soal Selanjutnya'}

                <ArrowRight size={19} />
              </button>

            )}

          </div>
        )}

        {/* ================================== */}
        {/* HASIL QUIZ */}
        {/* ================================== */}

        {phase === 'result' && (

          <div className="w-full max-w-xl rounded-3xl bg-white p-6 text-center shadow-[0_12px_35px_rgba(0,0,0,0.15)] sm:p-10">

            {timeLeft === 0 && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <p className="text-sm font-bold text-red-600">
                  Waktu Habis!
                </p>
                <p className="mt-1 text-xs text-red-500">
                  Waktu pengerjaan 10 menit telah berakhir.
                  Quiz otomatis diselesaikan.
                </p>
              </div>
            )}

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF3D5]">
              <Trophy size={42} className="text-[#E6A72E]" />
            </div>

            <span className="rounded-full bg-[#E4F7EF] px-4 py-2 text-xs font-semibold text-[#25A783]">
              QUIZ SELESAI
            </span>

            <h2 className="mt-5 text-2xl font-bold text-gray-800 sm:text-3xl">
              Hebat, {name}!
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Kamu telah menyelesaikan Quiz Teks Deskripsi.
            </p>

            {/* Nilai */}
            <div className="my-7 rounded-2xl bg-gradient-to-br from-[#36B994] to-[#168568] p-6 text-white">
              <p className="text-sm font-medium text-white/90">
                Nilai Kamu
              </p>

              <h3 className="mt-2 text-5xl font-black">
                {nilaiAkhir}
              </h3>

              <p className="mt-2 text-xs text-white/80">
                dari 100 poin
              </p>
            </div>

            {/* Statistik */}
            <div className="grid grid-cols-3 gap-3">

              <div className="rounded-xl bg-green-50 p-3">
                <CheckCircle2 className="mx-auto mb-2 text-green-600" size={23} />
                <p className="text-xl font-bold text-green-700">
                  {score}
                </p>
                <p className="text-[10px] text-gray-500 sm:text-xs">
                  Benar
                </p>
              </div>

              <div className="rounded-xl bg-red-50 p-3">
                <XCircle className="mx-auto mb-2 text-red-500" size={23} />
                <p className="text-xl font-bold text-red-600">
                  {jumlahSalah}
                </p>
                <p className="text-[10px] text-gray-500 sm:text-xs">
                  Salah / Belum dijawab
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-3">
                <BookOpen className="mx-auto mb-2 text-blue-500" size={23} />
                <p className="text-xl font-bold text-blue-600">
                  {questions.length}
                </p>
                <p className="text-[10px] text-gray-500 sm:text-xs">
                  Total Soal
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={restartQuiz}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#36B994] to-[#168568] px-5 py-4 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <RotateCcw size={18} />
              Ulangi Quiz
            </button>

          </div>
        )}

      </div>

    </section>
  )
}

export default HeroQuiz
