export const exercises = [
  //Грудь
    {
      id: '1',
      name: 'Жим штанги лёжа',
      muscleGroup: 'Грудь',
      description: 'Базовое упражнение для грудных мышц',
      videoUrl: "/videos/bench-press.mp4",
      posterUrl: "/posters/breast/bench-press.png",
      equipment: ['Штанга', 'Скамья'],
      difficulty: 'Средняя'
    },
    {
      id: '2',
      name: 'Жим гантелей на наклонной',
      muscleGroup: 'Грудь',
      description: 'Для верхней части груди',
      videoUrl: "/videos/incline-dumbbell-press.mp4",
      posterUrl: "/posters/breast/incline-dumbbell-press.png",
      equipment: ['Гантели', 'Наклонная скамья'],
      difficulty: 'Начальная'
    },
    {
      id: '3',
      name: 'Разводка гантелей',
      muscleGroup: 'Грудь',
      description: 'Изолирующее упражнение',
      videoUrl: "/videos/incline-dumbbell-flyes.mp4",
      posterUrl: "/posters/breast/incline-dumbbell-flyes.png",
      equipment: ['Гантели', 'Скамья'],
      difficulty: 'Начальная'
    },
    {
      id: '4',
      name: 'Отжимания на брусьях',
      muscleGroup: 'Грудь',
      description: 'Для нижней части груди',
      videoUrl: "/videos/dips-on-the-bars.mp4",
      posterUrl: "/posters/breast/dips-on-the-bars.png",
      equipment: ['Брусья'],
      difficulty: 'Средняя'
    },
    {
      id: '5',
      name: 'Сведение рук в кроссовере',
      muscleGroup: 'Грудь',
      description: 'Для детализации грудных',
      videoUrl: "/videos/cable-crossover.mp4",
      posterUrl: "/posters/breast/cable-crossover.png",
      equipment: ['Кроссовер'],
      difficulty: 'Начальная'
    },
  
    // СПИНА
    {
      id: '6',
      name: 'Тяга верхнего блока',
      muscleGroup: 'Спина',
      videoUrl: "/videos/Lat-pulldown.mp4",
      posterUrl: "/posters/back/Lat-pulldown.png",
      description: 'Для ширины спины',
      equipment: ['Тренажёр'],
      difficulty: 'Начальная'
    },
    {
      id: '7',
      name: 'Тяга штанги в наклоне',
      muscleGroup: 'Спина',
      videoUrl: "/videos/Bent-over-barbell-row.mp4",
      posterUrl: "/posters/back/Bent-over-barbell-row.png",
      description: 'Для толщины спины',
      equipment: ['Штанга'],
      difficulty: 'Средняя'
    },
    {
      id: '8',
      name: 'Тяга гантели одной рукой',
      muscleGroup: 'Спина',
      videoUrl: "/videos/One-arm-dumbbell-row.mp4",
      posterUrl: "/posters/back/One-arm-dumbbell-row.png",
      description: 'Для детализации',
      equipment: ['Гантель', 'Скамья'],
      difficulty: 'Начальная'
    },
    {
      id: '9',
      name: 'Гиперэкстензия',
      muscleGroup: 'Спина',
      videoUrl: "/videos/Hyperextension.mp4",
      posterUrl: "/posters/back/Hyperextension.png",
      description: 'Для поясницы',
      equipment: ['Скамья'],
      difficulty: 'Начальная'
    },
    {
      id: '10',
      name: 'Шраги со штангой',
      muscleGroup: 'Спина',
      videoUrl: "/videos/Barbell-shrugs.mp4",
      posterUrl: "/posters/back/Barbell-shrugs.png",
      description: 'Для трапеций',
      equipment: ['Штанга'],
      difficulty: 'Начальная'
    },
  
    // НОГИ
    {
      id: '11',
      name: 'Приседания со штангой',
      muscleGroup: 'Ноги',
      videoUrl: "/videos/Barbell-squats.mp4",
      posterUrl: "/posters/legs/Barbell-squats.png",
      description: 'Базовое упражнение для ног',
      equipment: ['Штанга'],
      difficulty: 'Высокая'
    },
    {
      id: "12",
      name: 'Жим ногами',
      muscleGroup: 'Ноги',
      videoUrl: "/videos/Bench-press-legs.mp4",
      posterUrl: "/posters/legs/Bench-press-legs.png",
      description: 'Для квадрицепсов',
      equipment: ['Тренажёр'],
      difficulty: 'Средняя'
    },
    {
      id: '13',
      name: 'Румынская тяга',
      muscleGroup: 'Ноги',
      videoUrl: "/videos/Romanian-deadlift.mp4",
      posterUrl: "/posters/legs/Romanian-deadlift.png",
      description: 'Для бицепса бедра',
      equipment: ['Штанга'],
      difficulty: 'Средняя'
    },
    {
      id: '14',
      name: 'Выпады с гантелями',
      muscleGroup: 'Ноги',
      videoUrl: "/videos/Dumbbell-lunges.mp4",
      posterUrl: "/posters/legs/Dumbbell-lunges.png",
      description: 'Для ягодиц и бёдер',
      equipment: ['Гантели'],
      difficulty: 'Начальная'
    },
    {
      id: '15',
      name: 'Подъём на носки стоя',
      muscleGroup: 'Ноги',
      videoUrl: "/videos/Standing-calf-raises.mp4",
      posterUrl: "/posters/legs/Standing-calf-raises.png",
      description: 'Для икр',
      equipment: ['Тренажёр'],
      difficulty: 'Начальная'
    },
  
    // ПЛЕЧИ (5 упражнений)
    {
      id: '16',
      name: 'Жим штанги с груди стоя',
      muscleGroup: 'Плечи',
      videoUrl: "/videos/Standing-barbell-chest-press.mp4",
      posterUrl: "/posters/shoulders/Standing-barbell-chest-press.png",
      description: 'Базовое для дельт',
      equipment: ['Штанга'],
      difficulty: 'Средняя'
    },
    {
      id: '17',
      name: 'Махи гантелями в стороны',
      muscleGroup: 'Плечи',
      videoUrl: "/videos/Dumbbell-lateral-raises.mp4",
      posterUrl: "/posters/shoulders/Dumbbell-lateral-raises.png",
      description: 'Для средних пучков',
      equipment: ['Гантели'],
      difficulty: 'Начальная'
    },
    {
      id: '18',
      name: 'Тяга штанги к подбородку',
      muscleGroup: 'Плечи',
      videoUrl: "/videos/Barbell-chin-ups.mp4",
      posterUrl: "/posters/shoulders/Barbell-chin-ups.png",
      description: 'Для трапеций и дельт',
      equipment: ['Штанга'],
      difficulty: 'Начальная'
    },
    {
      id: '19',
      name: 'Жим гантелей сидя',
      muscleGroup: 'Плечи',
      videoUrl: "/videos/Seated-dumbbell-press.mp4",
      posterUrl: "/posters/shoulders/Seated-dumbbell-press.png",
      description: 'Для всех пучков дельт',
      equipment: ['Гантели'],
      difficulty: 'Средняя'
    },
    {
      id: '20',
      name: 'Разводка в наклоне',
      muscleGroup: 'Плечи',
      videoUrl: "/videos/Slanted-wiring.mp4",
      posterUrl: "/posters/shoulders/Slanted-wiring.png",
      description: 'Для задних дельт',
      equipment: ['Гантели'],
      difficulty: 'Начальная'
    },
  
    // РУКИ (5 упражнений)
    {
      id: '21',
      name: 'Подъём штанги на бицепс',
      muscleGroup: 'Руки',
      videoUrl: "/videos/Barbell-bicep-curls.mp4",
      posterUrl: "/posters/arms/Barbell-bicep-curls.png",
      description: 'Для бицепса',
      equipment: ['Штанга'],
      difficulty: 'Начальная'
    },
    {
      id: '22',
      name: 'Французский жим',
      muscleGroup: 'Руки',
      videoUrl: "/videos/French-press.mp4",
      posterUrl: "/posters/arms/French-press.png",
      description: 'Для трицепса',
      equipment: ['Штанга', 'Скамья'],
      difficulty: 'Средняя'
    },
    {
      id: '23',
      name: 'Молотки с гантелями',
      muscleGroup: 'Руки',
      videoUrl: "/videos/Hammer-curls-with-dumbbells.mp4",
      posterUrl: "/posters/arms/Hammer-curls-with-dumbbells.png",
      description: 'Для плечевой мышцы',
      equipment: ['Гантели'],
      difficulty: 'Начальная'
    },
    {
      id: '24',
      name: 'Разгибание рук на блоке',
      muscleGroup: 'Руки',
      videoUrl: "/videos/Triceps-extension-on-the-block.mp4",
      posterUrl: "/posters/arms/Triceps-extension-on-the-block.png",
      description: 'Для трицепса',
      equipment: ['Кроссовер'],
      difficulty: 'Начальная'
    },
    {
      id: '25',
      name: 'Концентрированный подъём',
      muscleGroup: 'Руки',
      videoUrl: "/videos/Concentrated-lift.mp4",
      posterUrl: "/posters/arms/Concentrated-lift.png",
      description: 'Для пика бицепса',
      equipment: ['Гантель'],
      difficulty: 'Начальная'
    },
  
    // ПРЕСС (5 упражнений)
    {
      id: '26',
      name: 'Скручивания на полу',
      muscleGroup: 'Пресс',
      videoUrl: "/videos/Floor-crunches.mp4",
      posterUrl: "/posters/press/Floor-crunches.png",
      description: 'Базовое для пресса',
      equipment: ['Коврик'],
      difficulty: 'Начальная'
    },
    {
      id: '27',
      name: 'Подъём ног в висе',
      muscleGroup: 'Пресс',
      videoUrl: "/videos/Hanging-leg-raises.mp4",
      posterUrl: "/posters/press/Hanging-leg-raises.png",
      description: 'Для нижнего пресса',
      equipment: ['Турник'],
      difficulty: 'Средняя'
    },
    {
      id: '28',
      name: 'Планка',
      muscleGroup: 'Пресс',
      videoUrl: "/videos/Plank.mp4",
      posterUrl: "/posters/press/Plank.png",
      description: 'Для стабилизации корпуса',
      equipment: ['Коврик'],
      difficulty: 'Начальная'
    },
    {
      id: '29',
      name: 'Русские скручивания',
      muscleGroup: 'Пресс',
      videoUrl: "/videos/Russian-twists.mp4",
      posterUrl: "/posters/press/Russian-twists.png",
      description: 'Для косых мышц',
      equipment: ['Мяч', 'Коврик'],
      difficulty: 'Средняя'
    },
    {
      id: '30',
      name: 'Велосипед',
      muscleGroup: 'Пресс',
      videoUrl: "/videos/bicycle.mp4",
      posterUrl: "/posters/press/bicycle.png",
      description: 'Комплексное упражнение',
      equipment: ['Коврик'],
      difficulty: 'Начальная'
    }
  ];