const BREEDS = [
  // 1단계 (1-25)
  {
    korean: '래브라도 리트리버', english: 'Labrador Retriever',
    apiPath: 'retriever/labrador', wikiTitle: 'Labrador Retriever',
    description: '다정하고 활발한 성격의 인기 최고 견종이에요! 지능이 높아 <span class="vocab" data-word="guide dog" data-meaning="안내견">guide dog</span>·<span class="vocab" data-word="rescue dog" data-meaning="구조견">rescue dog</span>으로 활약하고, 물을 정말 좋아한답니다. 아이들과 잘 놀아주는 든든한 친구예요. 🌊',
  },
  {
    korean: '골든 리트리버', english: 'Golden Retriever',
    apiPath: 'retriever/golden', wikiTitle: 'Golden Retriever',
    description: '온순하고 친근한 성격으로 온 가족의 사랑을 받아요! 인내심이 강하고 공 가져오기를 정말 좋아한답니다. <span class="vocab" data-word="golden coat" data-meaning="황금빛 털">golden coat</span>이 정말 아름다운 견종이에요. 🎾',
  },
  {
    korean: '저먼 셰퍼드', english: 'German Shepherd',
    apiPath: 'germanshepherd', wikiTitle: 'German Shepherd',
    description: '용감하고 충성스러운 <span class="vocab" data-word="police dog" data-meaning="경찰견">police dog</span>의 대표! 지능이 높아 <span class="vocab" data-word="training" data-meaning="훈련">training</span>이 잘 되고, 주인을 위해서라면 무엇이든 하는 헌신적인 성격이에요. 🛡️',
  },
  {
    korean: '프렌치 불독', english: 'French Bulldog',
    apiPath: 'bulldog/french', wikiTitle: 'French Bulldog',
    description: '명랑하고 애교 넘치는 아파트 인기 1위! 운동을 많이 안 해도 되고, 귀여운 <span class="vocab" data-word="bat ears" data-meaning="박쥐 귀">bat ears</span>가 특징이에요. <span class="vocab" data-word="snoring" data-meaning="코골이">snoring</span>을 하는 걸로도 유명해요. 😴',
  },
  {
    korean: '잉글리시 불독', english: 'English Bulldog',
    apiPath: 'bulldog/english', wikiTitle: 'Bulldog',
    description: '느긋하고 온순한 영국의 대표 견종이에요! 용감하지만 공격적이지 않아 아이들과 잘 어울려요. <span class="vocab" data-word="wrinkled face" data-meaning="주름진 얼굴">wrinkled face</span>이 매력 포인트랍니다. 😎',
  },
  {
    korean: '푸들', english: 'Poodle',
    apiPath: 'poodle', wikiTitle: 'Poodle',
    description: '지능이 매우 높은 멋쟁이 견종! <span class="vocab" data-word="curly coat" data-meaning="곱슬 털">curly coat</span>은 알레르기가 적어서 좋아요. <span class="vocab" data-word="toy" data-meaning="소형">toy</span>·중형·<span class="vocab" data-word="standard" data-meaning="대형">standard</span> 세 가지 크기로 있답니다. 💇',
  },
  {
    korean: '비글', english: 'Beagle',
    apiPath: 'beagle', wikiTitle: 'Beagle',
    description: '호기심 많고 활발한 <span class="vocab" data-word="scent hound" data-meaning="후각 사냥개">scent hound</span>예요! 코가 정말 좋아서 냄새를 따라다니기를 좋아해요. 명랑하고 사교적이라 가족견으로 인기가 높답니다. 🐾',
  },
  {
    korean: '로트와일러', english: 'Rottweiler',
    apiPath: 'rottweiler', wikiTitle: 'Rottweiler',
    description: '힘세고 용감한 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>이에요! 외모는 강해 보이지만 가족에게는 다정하고 충성스러워요. 올바른 <span class="vocab" data-word="socialization" data-meaning="사회화">socialization</span>이 중요한 견종이랍니다. 💪',
  },
  {
    korean: '닥스훈트', english: 'Dachshund',
    apiPath: 'dachshund', wikiTitle: 'Dachshund',
    description: '긴 몸과 짧은 다리를 가진 독특한 <span class="vocab" data-word="sausage dog" data-meaning="소시지 개">sausage dog</span>! 용감하고 호기심이 많아요. 원래는 <span class="vocab" data-word="badger hunting" data-meaning="오소리 사냥">badger hunting</span>을 위해 만들어진 견종이랍니다. 🌭',
  },
  {
    korean: '웰시 코기', english: 'Welsh Corgi',
    apiPath: 'corgi/cardigan', wikiTitle: 'Welsh Corgi',
    description: '짧은 다리와 큰 귀가 귀여운 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! 영국 여왕이 사랑한 견종으로 유명해요. 똑똑하고 활발하며 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>한 성격이랍니다. 👑',
  },
  {
    korean: '시베리안 허스키', english: 'Siberian Husky',
    apiPath: 'husky', wikiTitle: 'Siberian Husky',
    description: '늑대처럼 생긴 아름다운 <span class="vocab" data-word="sled dog" data-meaning="썰매견">sled dog</span>! 파란 눈이 신비로워요. 활발하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>한 성격이랍니다. ❄️',
  },
  {
    korean: '포메라니안', english: 'Pomeranian',
    apiPath: 'pomeranian', wikiTitle: 'Pomeranian',
    description: '폭신한 털의 작은 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! 여우처럼 생긴 얼굴이 귀여워요. <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 명랑한 성격입니다. 🦊',
  },
  {
    korean: '도베르만', english: 'Doberman Pinscher',
    apiPath: 'doberman', wikiTitle: 'Doberman Pinscher',
    description: '날렵하고 우아한 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! 지능이 높고 충성스러워요. <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 용감한 성격이랍니다. ⚔️',
  },
  {
    korean: '요크셔 테리어', english: 'Yorkshire Terrier',
    apiPath: 'terrier/yorkshire', wikiTitle: 'Yorkshire Terrier',
    description: '작지만 용감한 <span class="vocab" data-word="toy terrier" data-meaning="소형 테리어">toy terrier</span>! 긴 <span class="vocab" data-word="silky coat" data-meaning="비단결 털">silky coat</span>이 아름답고, 활발한 성격이에요. 🎀',
  },
  {
    korean: '복서', english: 'Boxer',
    apiPath: 'boxer', wikiTitle: 'Boxer',
    description: '근육질의 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! 장난기 많고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 아이들과 잘 어울리는 가족견입니다. 🥊',
  },
  {
    korean: '그레이트 데인', english: 'Great Dane',
    apiPath: 'greatdane', wikiTitle: 'Great Dane',
    description: '거대하지만 온순한 <span class="vocab" data-word="gentle giant" data-meaning="온순한 거인">gentle giant</span>! 세계에서 가장 큰 견종 중 하나예요. <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>하고 다정합니다. 🗼',
  },
  {
    korean: '보더 콜리', english: 'Border Collie',
    apiPath: 'collie/border', wikiTitle: 'Border Collie',
    description: '가장 똑똑한 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! 일하는 것을 좋아하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 운동량이 많이 필요합니다. 🧠',
  },
  {
    korean: '시츄', english: 'Shih Tzu',
    apiPath: 'shihtzu', wikiTitle: 'Shih Tzu',
    description: '중국 황실의 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! 긴 털이 우아하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 온순한 성격입니다. 👑',
  },
  {
    korean: '보스턴 테리어', english: 'Boston Terrier',
    apiPath: 'terrier/boston', wikiTitle: 'Boston Terrier',
    description: '턱시도를 입은 듯한 <span class="vocab" data-word="gentleman" data-meaning="신사">gentleman</span>! 명랑하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 아파트 생활에 적합합니다. 🎩',
  },
  {
    korean: '미니어처 슈나우저', english: 'Miniature Schnauzer',
    apiPath: 'schnauzer/miniature', wikiTitle: 'Miniature Schnauzer',
    description: '턱수염이 특징인 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! 지능이 높고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 활발하고 용감한 성격입니다. 🧔',
  },
  {
    korean: '퍼그', english: 'Pug',
    apiPath: 'pug', wikiTitle: 'Pug',
    description: '주름진 얼굴의 귀여운 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="charming" data-meaning="매력적인">charming</span>하고 장난기 많아요. 사람을 정말 좋아합니다. 😊',
  },
  {
    korean: '치와와', english: 'Chihuahua',
    apiPath: 'chihuahua', wikiTitle: 'Chihuahua',
    description: '세계에서 가장 작은 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! 작지만 <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 용감해요. 충성스러운 성격입니다. 🌮',
  },
  {
    korean: '말티즈', english: 'Maltese',
    apiPath: 'maltese', wikiTitle: 'Maltese',
    description: '순백색의 우아한 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! 긴 <span class="vocab" data-word="silky coat" data-meaning="비단결 털">silky coat</span>이 아름답고, <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>한 성격이에요. 🤍',
  },
  {
    korean: '잭 러셀 테리어', english: 'Jack Russell Terrier',
    apiPath: 'terrier/jackrussell', wikiTitle: 'Jack Russell Terrier',
    description: '활발한 <span class="vocab" data-word="hunting terrier" data-meaning="사냥 테리어">hunting terrier</span>! 에너지가 넘치고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 운동을 많이 시켜야 합니다. ⚡',
  },

  // 2단계 (26-50)
  {
    korean: '샤페이', english: 'Shar Pei',
    apiPath: 'sharpei', wikiTitle: 'Shar Pei',
    description: '주름진 피부가 특징인 중국 견종! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 독특한 외모입니다. 🥟',
  },
  {
    korean: '아메리칸 스태퍼드셔 테리어', english: 'American Staffordshire Terrier',
    apiPath: 'terrier/staffordshire', wikiTitle: 'American Staffordshire Terrier',
    description: '근육질의 강한 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! 용감하지만 가족에게 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>한 성격입니다. 💪',
  },
  {
    korean: '바셋 하운드', english: 'Basset Hound',
    apiPath: 'hound/basset', wikiTitle: 'Basset Hound',
    description: '긴 귀와 짧은 다리의 <span class="vocab" data-word="scent hound" data-meaning="후각 사냥개">scent hound</span>! 온순하고 <span class="vocab" data-word="patient" data-meaning="인내심 있는">patient</span>해요. 느긋한 성격입니다. 🐶',
  },
  {
    korean: '코커 스패니얼', english: 'Cocker Spaniel',
    apiPath: 'spaniel/cocker', wikiTitle: 'Cocker Spaniel',
    description: '긴 귀가 매력적인 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 명랑해요. 가족과 함께하길 좋아합니다. 🎾',
  },
  {
    korean: '불 테리어', english: 'Bull Terrier',
    apiPath: 'terrier/bull', wikiTitle: 'Bull Terrier',
    description: '계란 모양 머리의 독특한 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>하고 용감해요. 활발한 성격입니다. 🥚',
  },
  {
    korean: '카발리에 킹 찰스 스패니얼', english: 'Cavalier King Charles Spaniel',
    apiPath: 'spaniel/cavalier', wikiTitle: 'Cavalier King Charles Spaniel',
    description: '우아한 <span class="vocab" data-word="toy spaniel" data-meaning="소형 스패니얼">toy spaniel</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 온순해요. 무릎 위를 좋아합니다. 👑',
  },
  {
    korean: '차우차우', english: 'Chow Chow',
    apiPath: 'chow', wikiTitle: 'Chow Chow',
    description: '사자 같은 중국 견종! 파란 혀가 특징이고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>한 성격입니다. 👅',
  },
  {
    korean: '비숑 프리제', english: 'Bichon Frise',
    apiPath: 'bichon', wikiTitle: 'Bichon Frise',
    description: '솜사탕 같은 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="cheerful" data-meaning="명랑한">cheerful</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 알레르기가 적습니다. ☁️',
  },
  {
    korean: '마스티프', english: 'Mastiff',
    apiPath: 'mastiff/english', wikiTitle: 'English Mastiff',
    description: '거대하고 온순한 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하지만 용감해요. 가족을 보호합니다. 🐻',
  },
  {
    korean: '세인트 버나드', english: 'Saint Bernard',
    apiPath: 'stbernard', wikiTitle: 'St. Bernard',
    description: '거대하고 다정한 <span class="vocab" data-word="rescue dog" data-meaning="구조견">rescue dog</span>! 알프스 산악 구조로 유명해요. <span class="vocab" data-word="patient" data-meaning="인내심 있는">patient</span>하고 온순합니다. 🏔️',
  },
  {
    korean: '뉴펀들랜드', english: 'Newfoundland',
    apiPath: 'newfoundland', wikiTitle: 'Newfoundland',
    description: '거대한 <span class="vocab" data-word="water dog" data-meaning="수영견">water dog</span>! 수영을 잘하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 구조 본능이 강합니다. 🌊',
  },
  {
    korean: '불마스티프', english: 'Bullmastiff',
    apiPath: 'mastiff/bull', wikiTitle: 'Bullmastiff',
    description: '강력한 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! 용감하지만 가족에게 <span class="vocab" data-word="devoted" data-meaning="헌신적인">devoted</span>해요. <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>한 성격입니다. 🛡️',
  },
  {
    korean: '스프링어 스패니얼', english: 'English Springer Spaniel',
    apiPath: 'spaniel/springer', wikiTitle: 'English Springer Spaniel',
    description: '활발한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 사냥을 좋아합니다. 🦆',
  },
  {
    korean: '브리타니', english: 'Brittany',
    apiPath: 'brittany', wikiTitle: 'Brittany',
    description: '민첩한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 똑똑해요. 야외 활동을 좋아합니다. 🏃',
  },
  {
    korean: '아이리시 세터', english: 'Irish Setter',
    apiPath: 'setter/irish', wikiTitle: 'Irish Setter',
    description: '붉은 털의 아름다운 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 우아한 외모입니다. 🦊',
  },
  {
    korean: '잉글리시 세터', english: 'English Setter',
    apiPath: 'setter/english', wikiTitle: 'English Setter',
    description: '우아한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 사냥 본능이 강합니다. 🎯',
  },
  {
    korean: '와이마라너', english: 'Weimaraner',
    apiPath: 'weimaraner', wikiTitle: 'Weimaraner',
    description: '회색의 우아한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 똑똑해요. 운동량이 많이 필요합니다. 👻',
  },
  {
    korean: '비즐라', english: 'Vizsla',
    apiPath: 'vizsla', wikiTitle: 'Vizsla',
    description: '황금빛 헝가리 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 가족과 함께하길 좋아합니다. 🇭🇺',
  },
  {
    korean: '포인터', english: 'Pointer',
    apiPath: 'pointer', wikiTitle: 'Pointer',
    description: '우아한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! 사냥감을 가리키는 자세가 특징이에요. <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>합니다. 👉',
  },
  {
    korean: '저먼 쇼트헤어드 포인터', english: 'German Shorthaired Pointer',
    apiPath: 'pointer/german', wikiTitle: 'German Shorthaired Pointer',
    description: '다재다능한 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 사냥과 수영을 좋아합니다. 🦆',
  },
  {
    korean: '블러드하운드', english: 'Bloodhound',
    apiPath: 'hound/blood', wikiTitle: 'Bloodhound',
    description: '최고의 <span class="vocab" data-word="scent hound" data-meaning="후각 사냥개">scent hound</span>! 긴 귀와 주름진 얼굴이 특징이에요. <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="patient" data-meaning="인내심 있는">patient</span>합니다. 🔍',
  },
  {
    korean: '그레이하운드', english: 'Greyhound',
    apiPath: 'greyhound', wikiTitle: 'Greyhound',
    description: '가장 빠른 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! 날씬하고 우아해요. <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 조용한 성격입니다. 🏃‍♂️',
  },
  {
    korean: '휘핏', english: 'Whippet',
    apiPath: 'whippet', wikiTitle: 'Whippet',
    description: '작은 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! 빠르고 우아해요. <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>합니다. 💨',
  },
  {
    korean: '로디지안 리지백', english: 'Rhodesian Ridgeback',
    apiPath: 'ridgeback/rhodesian', wikiTitle: 'Rhodesian Ridgeback',
    description: '등에 역털이 있는 아프리카 <span class="vocab" data-word="hound" data-meaning="사냥개">hound</span>! 용감하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>한 성격입니다. 🦁',
  },

  // 3단계 (51-75)
  {
    korean: '아키타', english: 'Akita',
    apiPath: 'akita', wikiTitle: 'Akita',
    description: '일본의 대형 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>해요. 가족을 보호합니다. 🇯🇵',
  },
  {
    korean: '시바 이누', english: 'Shiba Inu',
    apiPath: 'shibainu', wikiTitle: 'Shiba Inu',
    description: '여우 같은 일본 견종! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 깨끗한 성격입니다. 🦊',
  },
  {
    korean: '사모예드', english: 'Samoyed',
    apiPath: 'samoyed', wikiTitle: 'Samoyed',
    description: '웃는 얼굴의 하얀 <span class="vocab" data-word="sled dog" data-meaning="썰매견">sled dog</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 폭신한 털이 특징입니다. 😊',
  },
  {
    korean: '알래스칸 말라뮤트', english: 'Alaskan Malamute',
    apiPath: 'malamute', wikiTitle: 'Alaskan Malamute',
    description: '거대한 <span class="vocab" data-word="sled dog" data-meaning="썰매견">sled dog</span>! 힘이 세고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 운동량이 많이 필요합니다. 🐺',
  },
  {
    korean: '버니즈 마운틴 독', english: 'Bernese Mountain Dog',
    apiPath: 'mountain/bernese', wikiTitle: 'Bernese Mountain Dog',
    description: '스위스의 대형 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 삼색 털이 아름답습니다. 🇨🇭',
  },
  {
    korean: '올드 잉글리시 쉽독', english: 'Old English Sheepdog',
    apiPath: 'sheepdog/english', wikiTitle: 'Old English Sheepdog',
    description: '털이 많은 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 눈이 보이지 않을 정도입니다. 🐑',
  },
  {
    korean: '오스트레일리안 셰퍼드', english: 'Australian Shepherd',
    apiPath: 'shepherd/australian', wikiTitle: 'Australian Shepherd',
    description: '똑똑한 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 일하는 것을 좋아합니다. 🐑',
  },
  {
    korean: '셰틀랜드 쉽독', english: 'Shetland Sheepdog',
    apiPath: 'sheepdog/shetland', wikiTitle: 'Shetland Sheepdog',
    description: '작은 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! 똑똑하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 콜리를 닮았습니다. 🐑',
  },
  {
    korean: '벨기에 말리노이즈', english: 'Belgian Malinois',
    apiPath: 'malinois', wikiTitle: 'Belgian Malinois',
    description: '뛰어난 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 군견·경찰견으로 활약합니다. 🚓',
  },
  {
    korean: '벨지언 셰퍼드', english: 'Belgian Shepherd',
    apiPath: 'shepherd/belgian', wikiTitle: 'Belgian Shepherd',
    description: '다재다능한 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 검은 털이 아름답습니다. 🐑',
  },
  {
    korean: '케인 코르소', english: 'Cane Corso',
    apiPath: 'corso', wikiTitle: 'Cane Corso',
    description: '이탈리아의 거대한 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 가족을 보호합니다. 🇮🇹',
  },
  {
    korean: '아프간 하운드', english: 'Afghan Hound',
    apiPath: 'hound/afghan', wikiTitle: 'Afghan Hound',
    description: '우아한 긴 털의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>하고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. 모델처럼 아름답습니다. 💅',
  },
  {
    korean: '아이리시 울프하운드', english: 'Irish Wolfhound',
    apiPath: 'wolfhound/irish', wikiTitle: 'Irish Wolfhound',
    description: '세계에서 가장 큰 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 거대하지만 다정합니다. 🗼',
  },
  {
    korean: '스코티시 테리어', english: 'Scottish Terrier',
    apiPath: 'terrier/scottish', wikiTitle: 'Scottish Terrier',
    description: '턱수염이 있는 작은 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>해요. 스코틀랜드 출신입니다. 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    korean: '웨스트 하이랜드 화이트 테리어', english: 'West Highland White Terrier',
    apiPath: 'terrier/wheaten', wikiTitle: 'West Highland White Terrier',
    description: '하얀 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 활발한 성격입니다. 🤍',
  },
  {
    korean: '에어데일 테리어', english: 'Airedale Terrier',
    apiPath: 'terrier/airedale', wikiTitle: 'Airedale Terrier',
    description: '가장 큰 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 다재다능한 성격입니다. 👑',
  },
  {
    korean: '케언 테리어', english: 'Cairn Terrier',
    apiPath: 'terrier/cairn', wikiTitle: 'Cairn Terrier',
    description: '작고 용감한 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="cheerful" data-meaning="명랑한">cheerful</span>해요. 영화 오즈의 마법사에 출연했습니다. 🎬',
  },
  {
    korean: '폭스 테리어', english: 'Fox Terrier',
    apiPath: 'terrier/fox', wikiTitle: 'Fox Terrier',
    description: '활발한 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 여우 사냥을 위해 만들어졌습니다. 🦊',
  },
  {
    korean: '래브라두들', english: 'Labradoodle',
    apiPath: 'labradoodle', wikiTitle: 'Labradoodle',
    description: '래브라도와 푸들의 <span class="vocab" data-word="crossbreed" data-meaning="교배종">crossbreed</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 알레르기가 적습니다. 🐩',
  },
  {
    korean: '골든두들', english: 'Goldendoodle',
    apiPath: 'goldendoodle', wikiTitle: 'Goldendoodle',
    description: '골든 리트리버와 푸들의 <span class="vocab" data-word="crossbreed" data-meaning="교배종">crossbreed</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 곱슬털이 귀엽습니다. 🎀',
  },
  {
    korean: '코카푸', english: 'Cockapoo',
    apiPath: 'cockapoo', wikiTitle: 'Cockapoo',
    description: '코커 스패니얼과 푸들의 <span class="vocab" data-word="crossbreed" data-meaning="교배종">crossbreed</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 가족견으로 인기입니다. 💕',
  },
  {
    korean: '페키니즈', english: 'Pekingese',
    apiPath: 'pekingese', wikiTitle: 'Pekingese',
    description: '중국 황실의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>해요. 사자처럼 생겼습니다. 🦁',
  },
  {
    korean: '라사 압소', english: 'Lhasa Apso',
    apiPath: 'lhasa', wikiTitle: 'Lhasa Apso',
    description: '티베트의 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 긴 털이 특징입니다. 🏔️',
  },
  {
    korean: '티베탄 마스티프', english: 'Tibetan Mastiff',
    apiPath: 'mastiff/tibetan', wikiTitle: 'Tibetan Mastiff',
    description: '거대한 티베트 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 사자 같은 외모입니다. 🦁',
  },

  // 4단계 (76-100)
  {
    korean: '티베탄 테리어', english: 'Tibetan Terrier',
    apiPath: 'terrier/tibetan', wikiTitle: 'Tibetan Terrier',
    description: '티베트의 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 행운의 상징입니다. 🍀',
  },
  {
    korean: '티베탄 스파니엘', english: 'Tibetan Spaniel',
    apiPath: 'spaniel/tibetan', wikiTitle: 'Tibetan Spaniel',
    description: '작은 티베트 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. 수도원을 지켰습니다. 🏔️',
  },
  {
    korean: '하바니즈', english: 'Havanese',
    apiPath: 'havanese', wikiTitle: 'Havanese',
    description: '쿠바의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 비단같은 털이 특징입니다. 🇨🇺',
  },
  {
    korean: '파피용', english: 'Papillon',
    apiPath: 'papillon', wikiTitle: 'Papillon',
    description: '나비 귀의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 우아한 외모입니다. 🦋',
  },
  {
    korean: '이탈리안 그레이하운드', english: 'Italian Greyhound',
    apiPath: 'greyhound/italian', wikiTitle: 'Italian Greyhound',
    description: '작은 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 우아하고 날씬합니다. 🇮🇹',
  },
  {
    korean: '차이니즈 크레스티드', english: 'Chinese Crested',
    apiPath: 'crested/chinese', wikiTitle: 'Chinese Crested',
    description: '독특한 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! 털이 없거나 부분적으로만 있어요. <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>합니다. 🦴',
  },
  {
    korean: '아메리칸 에스키모', english: 'American Eskimo Dog',
    apiPath: 'eskimo', wikiTitle: 'American Eskimo Dog',
    description: '하얀 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 눈처럼 하얀 털입니다. ☃️',
  },
  {
    korean: '키스혼드', english: 'Keeshond',
    apiPath: 'keeshond', wikiTitle: 'Keeshond',
    description: '네덜란드의 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 안경 무늬가 특징입니다. 🇳🇱',
  },
  {
    korean: '핀란드 스피츠', english: 'Finnish Spitz',
    apiPath: 'spitz/finnish', wikiTitle: 'Finnish Spitz',
    description: '핀란드의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. 붉은 여우 같습니다. 🦊',
  },
  {
    korean: '노르웨이 엘크하운드', english: 'Norwegian Elkhound',
    apiPath: 'elkhound', wikiTitle: 'Norwegian Elkhound',
    description: '노르웨이의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 무스 사냥을 했습니다. 🦌',
  },
  {
    korean: '스웨디시 발훈트', english: 'Swedish Vallhund',
    apiPath: 'vallhund', wikiTitle: 'Swedish Vallhund',
    description: '바이킹의 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 코기를 닮았습니다. 🇸🇪',
  },
  {
    korean: '프렌치 브리타니', english: 'French Brittany',
    apiPath: 'brittany/french', wikiTitle: 'Brittany',
    description: '프랑스의 <span class="vocab" data-word="sporting dog" data-meaning="스포츠견">sporting dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 사냥을 좋아합니다. 🇫🇷',
  },
  {
    korean: '포르투기즈 워터 독', english: 'Portuguese Water Dog',
    apiPath: 'waterdog/portuguese', wikiTitle: 'Portuguese Water Dog',
    description: '포르투갈의 <span class="vocab" data-word="water dog" data-meaning="수영견">water dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 물갈퀴가 있습니다. 🌊',
  },
  {
    korean: '스패니시 워터 독', english: 'Spanish Water Dog',
    apiPath: 'waterdog/spanish', wikiTitle: 'Spanish Water Dog',
    description: '스페인의 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 곱슬털이 특징입니다. 🇪🇸',
  },
  {
    korean: '라고토 로마뇰로', english: 'Lagotto Romagnolo',
    apiPath: 'lagotto', wikiTitle: 'Lagotto Romagnolo',
    description: '이탈리아의 <span class="vocab" data-word="truffle dog" data-meaning="트러플 사냥개">truffle dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 트러플을 찾습니다. 🍄',
  },
  {
    korean: '아일랜드 테리어', english: 'Irish Terrier',
    apiPath: 'terrier/irish', wikiTitle: 'Irish Terrier',
    description: '붉은 털의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="brave" data-meaning="용감한">brave</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 아일랜드 출신입니다. 🇮🇪',
  },
  {
    korean: '스무스 폭스 테리어', english: 'Smooth Fox Terrier',
    apiPath: 'terrier/fox-smooth', wikiTitle: 'Fox Terrier',
    description: '매끈한 털의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 여우 사냥견입니다. 🦊',
  },
  {
    korean: '와이어 폭스 테리어', english: 'Wire Fox Terrier',
    apiPath: 'terrier/fox-wire', wikiTitle: 'Fox Terrier',
    description: '거친 털의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 활발한 성격입니다. 🐕',
  },
  {
    korean: '레이크랜드 테리어', english: 'Lakeland Terrier',
    apiPath: 'terrier/lakeland', wikiTitle: 'Lakeland Terrier',
    description: '영국 호수 지방의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 작지만 용감합니다. 🏔️',
  },
  {
    korean: '노리치 테리어', english: 'Norwich Terrier',
    apiPath: 'terrier/norwich', wikiTitle: 'Norwich Terrier',
    description: '작은 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>하고 <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>해요. 귀가 서 있습니다. 👂',
  },
  {
    korean: '노퍽 테리어', english: 'Norfolk Terrier',
    apiPath: 'terrier/norfolk', wikiTitle: 'Norfolk Terrier',
    description: '작은 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="fearless" data-meaning="두려움 없는">fearless</span>해요. 귀가 접혀있습니다. 👂',
  },
  {
    korean: '실리엄 테리어', english: 'Sealyham Terrier',
    apiPath: 'terrier/sealyham', wikiTitle: 'Sealyham Terrier',
    description: '웨일스의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="calm" data-meaning="차분한">calm</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 하얀 털이 특징입니다. 🏴󠁧󠁢󠁷󠁬󠁳󠁿',
  },
  {
    korean: '베들링턴 테리어', english: 'Bedlington Terrier',
    apiPath: 'terrier/bedlington', wikiTitle: 'Bedlington Terrier',
    description: '양처럼 생긴 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 독특한 외모입니다. 🐑',
  },
  {
    korean: '맨체스터 테리어', english: 'Manchester Terrier',
    apiPath: 'terrier/manchester', wikiTitle: 'Manchester Terrier',
    description: '날씬한 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 검은 털이 윤기납니다. 🐕',
  },

  // 5단계 (101-125)
  {
    korean: '미니어처 핀셔', english: 'Miniature Pinscher',
    apiPath: 'pinscher/miniature', wikiTitle: 'Miniature Pinscher',
    description: '작은 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>해요. 작은 도베르만 같습니다. 🐎',
  },
  {
    korean: '토이 폭스 테리어', english: 'Toy Fox Terrier',
    apiPath: 'terrier/toyfox', wikiTitle: 'Toy Fox Terrier',
    description: '작은 <span class="vocab" data-word="toy terrier" data-meaning="소형 테리어">toy terrier</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 활발한 성격입니다. 🦊',
  },
  {
    korean: '일본 친', english: 'Japanese Chin',
    apiPath: 'japanese', wikiTitle: 'Japanese Chin',
    description: '일본 황실의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="elegant" data-meaning="우아한">elegant</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 고양이 같은 성격입니다. 🇯🇵',
  },
  {
    korean: '브뤼셀 그리펀', english: 'Brussels Griffon',
    apiPath: 'griffon/brussels', wikiTitle: 'Brussels Griffon',
    description: '벨기에의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 인간 같은 표정입니다. 🇧🇪',
  },
  {
    korean: '잉글리시 토이 스패니얼', english: 'English Toy Spaniel',
    apiPath: 'spaniel/toy', wikiTitle: 'English Toy Spaniel',
    description: '영국 왕실의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 우아한 외모입니다. 👑',
  },
  {
    korean: '실키 테리어', english: 'Silky Terrier',
    apiPath: 'terrier/silky', wikiTitle: 'Silky Terrier',
    description: '호주의 <span class="vocab" data-word="toy terrier" data-meaning="소형 테리어">toy terrier</span>! <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 비단같은 털입니다. 🇦🇺',
  },
  {
    korean: '호주 테리어', english: 'Australian Terrier',
    apiPath: 'terrier/australian', wikiTitle: 'Australian Terrier',
    description: '호주의 <span class="vocab" data-word="terrier" data-meaning="테리어">terrier</span>! <span class="vocab" data-word="courageous" data-meaning="용감한">courageous</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 작지만 활발합니다. 🇦🇺',
  },
  {
    korean: '아펜핀셔', english: 'Affenpinscher',
    apiPath: 'affenpinscher', wikiTitle: 'Affenpinscher',
    description: '원숭이 얼굴의 <span class="vocab" data-word="toy dog" data-meaning="애완견">toy dog</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="playful" data-meaning="장난기 많은">playful</span>해요. 독특한 표정입니다. 🐵',
  },
  {
    korean: '슈나우저', english: 'Standard Schnauzer',
    apiPath: 'schnauzer/standard', wikiTitle: 'Standard Schnauzer',
    description: '중형 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 턱수염이 특징입니다. 🧔',
  },
  {
    korean: '자이언트 슈나우저', english: 'Giant Schnauzer',
    apiPath: 'schnauzer/giant', wikiTitle: 'Giant Schnauzer',
    description: '대형 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="powerful" data-meaning="힘센">powerful</span>해요. 경비견으로 활약합니다. 🦾',
  },
  {
    korean: '저먼 핀셔', english: 'German Pinscher',
    apiPath: 'pinscher/german', wikiTitle: 'German Pinscher',
    description: '중형 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 날렵한 외모입니다. 🇩🇪',
  },
  {
    korean: '오스트리안 핀셔', english: 'Austrian Pinscher',
    apiPath: 'pinscher/austrian', wikiTitle: 'Austrian Pinscher',
    description: '오스트리아의 <span class="vocab" data-word="farm dog" data-meaning="농장견">farm dog</span>! <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 다재다능합니다. 🇦🇹',
  },
  {
    korean: '호바와트', english: 'Hovawart',
    apiPath: 'hovawart', wikiTitle: 'Hovawart',
    description: '독일의 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 가족을 보호합니다. 🇩🇪',
  },
  {
    korean: '레온버거', english: 'Leonberger',
    apiPath: 'leonberger', wikiTitle: 'Leonberger',
    description: '거대한 독일 <span class="vocab" data-word="working dog" data-meaning="작업견">working dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 사자 같은 외모입니다. 🦁',
  },
  {
    korean: '쿠바츠', english: 'Kuvasz',
    apiPath: 'kuvasz', wikiTitle: 'Kuvasz',
    description: '헝가리의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 하얀 털입니다. 🇭🇺',
  },
  {
    korean: '코몬도르', english: 'Komondor',
    apiPath: 'komondor', wikiTitle: 'Komondor',
    description: '헝가리의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 걸레 같은 털입니다. 🧹',
  },
  {
    korean: '풀리', english: 'Puli',
    apiPath: 'puli', wikiTitle: 'Puli',
    description: '헝가리의 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 드레드락 같은 털입니다. 🧶',
  },
  {
    korean: '푸미', english: 'Pumi',
    apiPath: 'pumi', wikiTitle: 'Pumi',
    description: '헝가리의 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="alert" data-meaning="경계심 강한">alert</span>해요. 곱슬털이 특징입니다. 🇭🇺',
  },
  {
    korean: '폴리시 로랜드 쉽독', english: 'Polish Lowland Sheepdog',
    apiPath: 'sheepdog/polish', wikiTitle: 'Polish Lowland Sheepdog',
    description: '폴란드의 <span class="vocab" data-word="herding dog" data-meaning="목양견">herding dog</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 털이 많습니다. 🇵🇱',
  },
  {
    korean: '피레니안 마운틴 독', english: 'Pyrenean Mountain Dog',
    apiPath: 'mountain/pyrenean', wikiTitle: 'Pyrenean Mountain Dog',
    description: '프랑스의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 거대하고 우아합니다. 🏔️',
  },
  {
    korean: '그레이트 피레니즈', english: 'Great Pyrenees',
    apiPath: 'pyrenees', wikiTitle: 'Great Pyrenees',
    description: '피레네 산맥의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="patient" data-meaning="인내심 있는">patient</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 하얀 털이 아름답습니다. 🏔️',
  },
  {
    korean: '아나톨리안 셰퍼드', english: 'Anatolian Shepherd',
    apiPath: 'shepherd/anatolian', wikiTitle: 'Anatolian Shepherd',
    description: '터키의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 거대하고 강합니다. 🇹🇷',
  },
  {
    korean: '캉갈', english: 'Kangal',
    apiPath: 'kangal', wikiTitle: 'Kangal Shepherd Dog',
    description: '터키의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="powerful" data-meaning="힘센">powerful</span>해요. 물린 힘이 강합니다. 🐺',
  },
  {
    korean: '카라카찬', english: 'Karakachan',
    apiPath: 'karakachan', wikiTitle: 'Karakachan dog',
    description: '불가리아의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 늑대와 싸웁니다. 🇧🇬',
  },

  // 6단계 (126-150)
  {
    korean: '카르파티안 셰퍼드', english: 'Carpathian Shepherd',
    apiPath: 'shepherd/carpathian', wikiTitle: 'Carpathian Shepherd Dog',
    description: '루마니아의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 산악 지대를 지킵니다. 🏔️',
  },
  {
    korean: '코카시안 셰퍼드', english: 'Caucasian Shepherd',
    apiPath: 'shepherd/caucasian', wikiTitle: 'Caucasian Shepherd Dog',
    description: '코카서스의 거대 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="fearless" data-meaning="두려움 없는">fearless</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 곰과 싸웁니다. 🐻',
  },
  {
    korean: '센트럴 아시안 셰퍼드', english: 'Central Asian Shepherd',
    apiPath: 'shepherd/centralasian', wikiTitle: 'Central Asian Shepherd Dog',
    description: '중앙아시아의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="courageous" data-meaning="용감한">courageous</span>해요. 고대 견종입니다. 🏜️',
  },
  {
    korean: '토르냐크', english: 'Tornjak',
    apiPath: 'tornjak', wikiTitle: 'Tornjak',
    description: '발칸의 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="calm" data-meaning="차분한">calm</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 산악 지대를 지킵니다. ⛰️',
  },
  {
    korean: '사를로스 울프독', english: 'Saarloos Wolfdog',
    apiPath: 'wolfdog/saarloos', wikiTitle: 'Saarloos wolfdog',
    description: '늑대와 개의 <span class="vocab" data-word="hybrid" data-meaning="교배종">hybrid</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="reserved" data-meaning="신중한">reserved</span>해요. 야생미가 있습니다. 🐺',
  },
  {
    korean: '체코슬로바키안 울프독', english: 'Czechoslovakian Wolfdog',
    apiPath: 'wolfdog/czechoslovakian', wikiTitle: 'Czechoslovakian Wolfdog',
    description: '늑대와 개의 <span class="vocab" data-word="hybrid" data-meaning="교배종">hybrid</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 늑대처럼 생겼습니다. 🐺',
  },
  {
    korean: '태국 리지백', english: 'Thai Ridgeback',
    apiPath: 'ridgeback/thai', wikiTitle: 'Thai Ridgeback',
    description: '태국의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 등에 역털이 있습니다. 🇹🇭',
  },
  {
    korean: '파라오 하운드', english: 'Pharaoh Hound',
    apiPath: 'hound/pharaoh', wikiTitle: 'Pharaoh Hound',
    description: '몰타의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 고대 이집트 같습니다. 🏺',
  },
  {
    korean: '이비잔 하운드', english: 'Ibizan Hound',
    apiPath: 'hound/ibizan', wikiTitle: 'Ibizan Hound',
    description: '스페인의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 우아한 외모입니다. 🇪🇸',
  },
  {
    korean: '살루키', english: 'Saluki',
    apiPath: 'saluki', wikiTitle: 'Saluki',
    description: '중동의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>하고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. 가장 오래된 견종입니다. 🏜️',
  },
  {
    korean: '슬루기', english: 'Sloughi',
    apiPath: 'sloughi', wikiTitle: 'Sloughi',
    description: '북아프리카의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 날씬하고 우아합니다. 🐪',
  },
  {
    korean: '아자와크', english: 'Azawakh',
    apiPath: 'azawakh', wikiTitle: 'Azawakh',
    description: '서아프리카의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 매우 날씬합니다. 🏜️',
  },
  {
    korean: '바센지', english: 'Basenji',
    apiPath: 'basenji', wikiTitle: 'Basenji',
    description: '아프리카의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>하고 <span class="vocab" data-word="independent" data-meaning="독립적인">independent</span>해요. 짖지 않는 개입니다. 🤫',
  },
  {
    korean: '시르니코 델레트나', english: 'Cirneco dell\'Etna',
    apiPath: 'cirneco', wikiTitle: 'Cirneco dell\'Etna',
    description: '시칠리아의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="friendly" data-meaning="친근한">friendly</span>해요. 작고 우아합니다. 🇮🇹',
  },
  {
    korean: '포르투기즈 포덴고', english: 'Portuguese Podengo',
    apiPath: 'podengo', wikiTitle: 'Portuguese Podengo',
    description: '포르투갈의 <span class="vocab" data-word="sight hound" data-meaning="시각 사냥개">sight hound</span>! <span class="vocab" data-word="energetic" data-meaning="활동적인">energetic</span>하고 <span class="vocab" data-word="intelligent" data-meaning="똑똑한">intelligent</span>해요. 세 가지 크기가 있습니다. 🇵🇹',
  },
  {
    korean: '포르투기즈 마운틴 독', english: 'Estrela Mountain Dog',
    apiPath: 'mountain/estrela', wikiTitle: 'Estrela Mountain Dog',
    description: '포르투갈 최대 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 산악 지대를 지킵니다. ⛰️',
  },
  {
    korean: '스패니시 마스티프', english: 'Spanish Mastiff',
    apiPath: 'mastiff/spanish', wikiTitle: 'Spanish Mastiff',
    description: '스페인의 거대 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 늑대로부터 양을 지킵니다. 🐑',
  },
  {
    korean: '피레니안 마스티프', english: 'Pyrenean Mastiff',
    apiPath: 'mastiff/pyrenean', wikiTitle: 'Pyrenean Mastiff',
    description: '스페인 피레네의 거대 <span class="vocab" data-word="livestock guardian" data-meaning="가축 보호견">livestock guardian</span>! <span class="vocab" data-word="calm" data-meaning="차분한">calm</span>하고 <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>해요. 곰을 쫓았습니다. 🐻',
  },
  {
    korean: '나폴리탄 마스티프', english: 'Neapolitan Mastiff',
    apiPath: 'mastiff/neapolitan', wikiTitle: 'Neapolitan Mastiff',
    description: '이탈리아의 거대 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 주름이 많습니다. 🇮🇹',
  },
  {
    korean: '피라 브라질레이로', english: 'Fila Brasileiro',
    apiPath: 'fila', wikiTitle: 'Fila Brasileiro',
    description: '브라질의 거대 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="protective" data-meaning="보호하는">protective</span>해요. 추적 능력이 뛰어납니다. 🇧🇷',
  },
  {
    korean: '도고 아르헨티노', english: 'Dogo Argentino',
    apiPath: 'dogo', wikiTitle: 'Dogo Argentino',
    description: '아르헨티나의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="powerful" data-meaning="힘센">powerful</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 하얀 털입니다. 🇦🇷',
  },
  {
    korean: '보어보엘', english: 'Boerboel',
    apiPath: 'boerboel', wikiTitle: 'Boerboel',
    description: '남아공의 <span class="vocab" data-word="guard dog" data-meaning="경비견">guard dog</span>! <span class="vocab" data-word="confident" data-meaning="자신감 있는">confident</span>하고 <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>해요. 거대하고 강합니다. 🇿🇦',
  },
  {
    korean: '로디지안 리지백', english: 'Rhodesian Ridgeback',
    apiPath: 'ridgeback/rhodesian', wikiTitle: 'Rhodesian Ridgeback',
    description: '남아공의 <span class="vocab" data-word="hunting dog" data-meaning="사냥개">hunting dog</span>! <span class="vocab" data-word="loyal" data-meaning="충성스러운">loyal</span>하고 <span class="vocab" data-word="dignified" data-meaning="위엄있는">dignified</span>해요. 사자를 사냥했습니다. 🦁',
  },
  {
    korean: '아메리칸 불리', english: 'American Bully',
    apiPath: 'bully/american', wikiTitle: 'American Bully',
    description: '미국의 <span class="vocab" data-word="companion dog" data-meaning="반려견">companion dog</span>! <span class="vocab" data-word="gentle" data-meaning="온순한">gentle</span>하고 <span class="vocab" data-word="affectionate" data-meaning="애정 넘치는">affectionate</span>해요. 근육질입니다. 🇺🇸',
  },
];
