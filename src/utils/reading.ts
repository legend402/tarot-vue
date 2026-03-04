import type { SelectedCard, TarotCard } from '../types/tarot'

function getSuit(card: TarotCard): string {
  const num = card.number
  if (num === '0' || (num.startsWith('I') || num.startsWith('X'))) return 'major'
  if (num.startsWith('W')) return 'wands'
  if (num.startsWith('C')) return 'cups'
  if (num.startsWith('S')) return 'swords'
  if (num.startsWith('P')) return 'pentacles'
  return 'major'
}

function getSuitName(suit: string): string {
  const suitNames: Record<string, string> = {
    major: '大阿卡纳',
    wands: '权杖',
    cups: '圣杯',
    swords: '宝剑',
    pentacles: '星币'
  }
  return suitNames[suit] ?? '大阿卡纳'
}

function getSuitElement(suit: string): string {
  const elements: Record<string, string> = {
    major: '精神',
    wands: '火',
    cups: '水',
    swords: '风',
    pentacles: '土'
  }
  return elements[suit] ?? '精神'
}

function analyzeFlow(cards: SelectedCard[]): string {
  const past = cards[0]
  const present = cards[1]
  const future = cards[2]
  
  if (!past || !present || !future) return ''
  
  const pastSuit = getSuit(past)
  const presentSuit = getSuit(present)
  const futureSuit = getSuit(future)
  
  const suits = [pastSuit, presentSuit, futureSuit]
  const uniqueSuits = [...new Set(suits)]
  
  let flowAnalysis = ''
  
  if (uniqueSuits.length === 1) {
    const suitName = getSuitName(pastSuit)
    const element = getSuitElement(pastSuit)
    flowAnalysis = `\n\n从过去到未来，三张牌都散发着${element}能量的光芒——${suitName}的特质贯穿了你生命的这个阶段。这意味着你正在经历一个${suitName}能量高度集中的时期。无论是在行动创造力、情感体验、思维判断还是物质收获方面，这个能量都在主导着你当前的生命课题。`
  } else if (uniqueSuits.length === 2) {
    const suitPairs: Record<string, string> = {
      'wands,cups': '你的旅程从行动的火焰流向情感的海洋。行动的能量正在为情感让路，或者说你正在学习如何将热情转化为温情。',
      'wands,swords': '从行动到思想的转变正在发生。你不再只是盲目行动，而是开始用理性思维来指导你的方向。',
      'wands,pentacles': '你正在从理想的火焰走向现实的大地。梦想正在落地，创意正在转化为实际的成果。',
      'cups,wands': '情感的潮水被行动的火种点燃。你充满热情地投入到感情中，或是将情感转化为行动的动力。',
      'cups,swords': '内心感受与理性思维正在对话。你在情感与逻辑之间寻找平衡，试图用更清晰的方式理解自己的感受。',
      'cups,pentacles': '你正将情感的能量转化为可见的实际成果。爱情、友情或家庭正在给你带来实际的稳定感。',
      'swords,wands': '思想正在转化为行动。你的想法已经成熟，现在是时候将计划付诸实践了。',
      'swords,cups': '理性正在被情感所软化。你开始学会在保持清晰判断的同时，也倾听内心的声音。',
      'swords,pentacles': '你正在将抽象的想法具体化。思维正在转化为实际的成果，智慧正在带来物质的回报。',
      'pentacles,wands': '坚实的基础正在驱动你向前。务实的基础为你提供了行动的动力和信心。',
      'pentacles,cups': '物质的稳定正在滋养情感的成长。舒适的环境让你有能力去爱，也更容易感受到幸福。',
      'pentacles,swords': '务实的考量正在接受理性的审视。你在思考如何更聪明地管理现有的资源。'
    }
    
    const key = `${suits[0]},${suits[1]}`
    const reverseKey = `${suits[1]},${suits[0]}`
    flowAnalysis = '\n\n' + (suitPairs[key] || suitPairs[reverseKey] || '不同能量在你的人生中交织流动。')
  } else {
    flowAnalysis = '\n\n四种元素在你的人生中交织碰撞。这是一个充满变化和可能性的时刻，生命的多样性正在向你展开。每一张牌都带来了不同的视角和信息，需要你整合这些能量来找到前进的方向。'
  }
  
  return flowAnalysis
}

function generateNarrative(cards: SelectedCard[]): string {
  const past = cards[0]
  const present = cards[1]
  const future = cards[2]
  
  if (!past || !present || !future) return ''
  
  const pastSuit = getSuit(past)
  const presentSuit = getSuit(present)
  const futureSuit = getSuit(future)
  
  let narrative = ''
  
  if (pastSuit === 'major' && presentSuit === 'major' && futureSuit === 'major') {
    narrative = `\n\n这三张都是大阿卡纳——它们诉说着你生命中的重大转折。你的灵魂正在经历深刻的旅程，每一个章节都是成长的里程碑。这不是普通的生活事件，而是关于你本质的蜕变与觉醒。`
  } else if (pastSuit === 'major') {
    narrative = `\n\n过去的大阿卡纳牌揭示了一个深层的生命课题——那是灵魂层面的经历，正在影响着你的当下。无论那是什么，它已经深深地塑造了你。`
  } else if (futureSuit === 'major') {
    narrative = `\n\n未来即将迎来的大阿卡纳牌，预示着一个重要的转折点。生命中某个重大的变化正在等待着你，它将带来深刻的转变和新的开始。`
  } else {
    narrative = analyzeFlow(cards)
  }
  
  return narrative
}

function generateLifeGuidance(cards: SelectedCard[]): string {
  const past = cards[0]
  const present = cards[1]
  const future = cards[2]
  
  if (!past || !present || !future) return ''
  
  const positiveCards = ['I', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIV', 'XVII', 'XIX', 'XX', 'XXI', 'W1', 'W3', 'W4', 'W6', 'W9', 'C1', 'C2', 'C3', 'C6', 'C9', 'C10', 'P1', 'P3', 'P6', 'P9', 'P10']
  const challengingCards = ['XIII', 'XV', 'XVI', 'XVIII', 'XX', 'W5', 'W7', 'W10', 'C5', 'C7', 'C8', 'S3', 'S5', 'S7', 'S8', 'S9', 'S10', 'P4', 'P5', 'P7']
  
  const isPositive = (card: SelectedCard) => positiveCards.includes(card.number) || card.number === '0'
  const isChallenging = (card: SelectedCard) => challengingCards.includes(card.number)
  
  const positiveCount = cards.filter(isPositive).length
  const challengingCount = cards.filter(isChallenging).length
  
  let guidance = ''
  
  if (positiveCount >= 2) {
    guidance = '\n\n整体能量偏向积极。你目前正处在一个有利的时机，宇宙正在支持着你的前行。保持信心，继续前进，成功的可能性正在向你招手。'
  } else if (challengingCount >= 2) {
    guidance = '\n\n你需要做好准备——前方可能有一些挑战在等着你。但请记住，困难往往是成长的契机。保持坚韧和耐心，你会发现自己的力量比想象中更大。'
  } else {
    const suitCounts: Record<string, number> = { wands: 0, cups: 0, swords: 0, pentacles: 0, major: 0 }
    cards.forEach(card => {
      const suit = getSuit(card)
      if (suitCounts[suit] !== undefined) suitCounts[suit]++
    })
    
    if ((suitCounts.cups ?? 0) >= 2) {
      guidance = '\n\n情感的能量正在流动。关注你内心真实的感受，允许自己表达情感。与他人建立连接会带来疗愈和成长。'
    } else if ((suitCounts.swords ?? 0) >= 2) {
      guidance = '\n\n保持清晰的头脑很重要。在做决定之前，先让自己冷静下来。沟通和思考是你目前最有力的工具。'
    } else if ((suitCounts.wands ?? 0) >= 2) {
      guidance = '\n\n行动的能量正在涌动。把握机会，勇敢向前。时机已到，是时候展现你的热情和创造力了。'
    } else if ((suitCounts.pentacles ?? 0) >= 2) {
      guidance = '\n\n务实和稳定是你目前的主题。一步一步来，不要急于求成。耐心积累会带来长期的成功。'
    }
  }
  
  return guidance
}

export function generateOverallReading(cards: SelectedCard[]): string {
  const past = cards[0]
  const present = cards[1]
  const future = cards[2]
  
  if (!past || !present || !future) {
    return ''
  }

  const pastSuit = getSuit(past)
  const presentSuit = getSuit(present)
  const futureSuit = getSuit(future)

  const intro = `【故事的开始】
你的人生故事，从${past.name}（${getSuitName(pastSuit)}）拉开序幕。这张牌诉说着${past.meaning}——它是你生命历程中的一个重要章节，塑造了今天的你。<br />

【故事的现在】
来到此刻，${present.name}（${getSuitName(presentSuit)}）占据了你人生舞台的中心。它代表着${present.meaning}——这正是你当下正在经历的生命课题。这张牌既连接着过去的经历，也指向着未来的方向。<br />

【故事的走向】
而在前方，${future.name}（${getSuitName(futureSuit)}）正等待着你。它预示着${future.meaning}——这代表着即将到来的可能性和机遇。<br />

${generateNarrative(cards)}<br />

${generateLifeGuidance(cards)}<br />

【结语】
这三张牌共同编织出了一个完整的故事。它们不是孤立的片段，而是一个连续的生命的叙事。记住，塔罗牌不是宿命的预言，而是指引你理解自己、把握当下的智慧工具。你的未来始终掌握在你自己手中。`

  return intro
}

export function generateDetailedReading(cards: SelectedCard[]): string {
  const positionNames: Record<string, string> = {
    past: '📍 过去',
    present: '✨ 现在', 
    future: '🔮 未来'
  }

  const getDetailedPositionMeaning = (card: SelectedCard): string => {
    const suit = getSuit(card)
    const position = card.position
    
    if (position === 'past') {
      if (suit === 'wands') return '过去的行动和尝试正在影响你现在的方向。那些曾经付出的努力和冒险精神，为你奠定了基础。'
      if (suit === 'cups') return '过去的情感经历或人际关系塑造了你现在的状态。那些情感记忆仍在影响着你的内心。'
      if (suit === 'swords') return '过去的思考方式或沟通经历塑造了你现在的困境。回顾过去，能帮助你找到突破的线索。'
      if (suit === 'pentacles') return '过去的物质积累或实际经验为你创造了现在的条件。珍惜你已有的资源和基础。'
      return '过去的重要生命经历正在以某种方式影响着你的现在。'
    }
    
    if (position === 'present') {
      if (suit === 'wands') return '你目前充满行动的能量。现在正是发挥创造力、勇敢前行的时刻。把握当下，展现你的热情。'
      if (suit === 'cups') return '你目前处于情感的关键时刻。倾听内心的声音，关注你与他人的关系。'
      if (suit === 'swords') return '你目前需要清晰的思考。保持理性客观，不要让情绪影响你的判断。'
      if (suit === 'pentacles') return '你目前需要关注实际的事务。稳步前进，专注于你能控制的事情。'
      return '你现在正处于一个需要做出选择或行动的时刻。'
    }
    
    if (position === 'future') {
      if (suit === 'wands') return '前方有新的机遇在等着你。保持热情和行动力，你将迎来突破和成长。'
      if (suit === 'cups') return '情感上的收获或新的关系正在向你走来。保持开放的心态去接受。'
      if (suit === 'swords') return '未来需要你保持清晰的思维和诚实的沟通。用智慧引导你的方向。'
      if (suit === 'pentacles') return '务实的努力将会带来回报。保持耐心，你将看到成果。'
      return '未来的可能性正在向你展开。保持信心，宇宙会支持你。'
    }
    
    return ''
  }

  const detailedMeanings = cards.map(card => {
    const suit = getSuit(card)
    const suitName = getSuitName(suit)
    const positionLabel = positionNames[card.position]
    const positionMeaning = getDetailedPositionMeaning(card)

    return `<div style="margin-bottom: 16px;">
      <div style="font-size: 16px; font-weight: bold; color: #ffffff; margin-bottom: 8px;">${positionLabel} - ${card.name}（${suitName}）</div>
      <div style="color: #666; line-height: 1.6;">${card.meaning}</div>
      <div style="color: #4a90a4; font-style: italic; margin-top: 8px; padding-left: 12px; border-left: 3px solid #4a90a4;">${positionMeaning}</div>
    </div>`
  })

  return detailedMeanings.join('<div style="margin: 20px 0; border-top: 1px dashed #ddd;"></div>')
}

export function generateGuidance(): string {
  const guidances = [
    '🌟 相信你自己的直觉。你内心的声音正在给你指引。有时候，最答案就在你心里，只需要安静下来去倾听。',
    '🌱 保持开放和好奇的心态。生命中每一个经历都是有意义的，宇宙正在用它的方式教导你成长。',
    '💪 现在就是采取行动的时刻。不要等待完美的时机，因为完美时机就在你勇敢迈出第一步的那一刻出现。',
    '🧘 给自己一些安静的时间和空间。在喧嚣中保持内心的平静，你就能更清晰地看到前方的道路。',
    '🔄 学会放下过去，向前看。过去的经历是宝贵的财富，但不应该成为你前进的枷锁。',
    '⏳ 保持耐心。生命的成长需要时间，就像种子发芽需要季节的更替。不要急于看到结果，享受过程。',
    '💫 信任生命的过程。你现在走的每一步都是有意义的，即使看起来不完美，也是在引领你走向更完整的自己。',
    '❤️ 好好照顾自己的身心健康。这是所有其他美好事物的基础，是你能够爱他人、爱世界的前提。',
    '🔍 保持学习和探索的精神。世界很大，还有很多美好的事物等待你去发现。好奇心会让你的生命更加丰富。',
    '🤝 珍惜身边的人。真正的幸福来自于与他人的连接。用心经营每一段关系，它们是你生命中最宝贵的财富。',
    '🌈 接受生命中的变化。变化是成长的标志，离开舒适区才能遇见更好的自己。',
    '✨ 你比自己想象的更强大。你的内在有无限的可能相信自己，你有创造美好生活的能力。'
  ]

  const selectedGuidance = guidances[Math.floor(Math.random() * guidances.length)]

  return `【今日指引】\n\n${selectedGuidance}<br />💭 记住：塔罗牌不是预言未来，而是帮助你更好地理解自己和当前处境的工具。每一张牌都是一面镜子，映照出你内心的力量和潜能。你有能力创造自己想要的生活。相信自己，宇宙会支持你走向光明。`
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = shuffled[i] as T
    shuffled[i] = shuffled[j] as T
    shuffled[j] = temp
  }
  return shuffled
}
