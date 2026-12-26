// 第一题的线索也在 HTML 中，关闭脚本时仍可阅读、揭晓答案。
const demo = document.querySelector('.demo')
const promptWord = demo.querySelector('.prompt strong')
const suspects = [...demo.querySelectorAll('.suspects button')]
const verdict = demo.querySelector('.verdict')
const change = demo.querySelector('.change')
const rounds = [
  {
    word: promptWord.textContent, spyWord: '牛奶', spy: 1,
    clues: suspects.map(button => button.querySelector('.clue').textContent),
  },
  {
    word: '雨伞', spyWord: '雨衣', spy: 2,
    clues: ['人挤人的时候，它容易戳到别人。', '我用它的时候，得腾出一只手。', '穿上它，我就能双手骑车了。'],
  },
  {
    word: '高铁', spyWord: '地铁', spy: 0,
    clues: ['早高峰能挤上去就不错了。', '我买票时喜欢选靠窗的座位。', '坐它去外地，我常带个行李箱。'],
  },
  {
    word: '牙刷', spyWord: '梳子', spy: 2,
    clues: ['我一般三个月就换一支。', '我用完会把它放回漱口杯。', '用完总要把缠在上面的头发捡干净。'],
  },
  {
    word: '饺子', spyWord: '馄饨', spy: 1,
    clues: ['包的时候，我喜欢在边上捏一排褶。', '我喜欢在汤里加紫菜和虾皮。', '过年时，家里人会一起包很多。'],
  },
]

let index = 0
let answered = false

function deal() {
  const round = rounds[index]
  answered = false
  promptWord.textContent = round.word
  suspects.forEach((button, i) => {
    button.disabled = false
    button.removeAttribute('aria-disabled')
    button.querySelector('.clue').textContent = round.clues[i]
    button.querySelector('.choice').textContent = 'ABC'[i]
    button.classList.remove('spy', 'miss')
  })
  verdict.textContent = '选出你怀疑的那个人'
}

suspects.forEach((button, i) => {
  button.addEventListener('click', () => {
    if (answered) return
    answered = true
    const round = rounds[index]
    const correct = round.spy === i
    suspects.forEach((item, j) => {
      item.setAttribute('aria-disabled', 'true')
      item.querySelector('.choice').textContent = round.spy === j ? '卧底' : '平民'
    })
    suspects[round.spy].classList.add('spy')
    if (!correct) button.classList.add('miss')
    const name = suspects[round.spy].querySelector('b').textContent
    verdict.textContent = (correct ? '猜对了！' : '猜错了！') + name + '是卧底，拿到的是「' + round.spyWord + '」。'
  })
})
change.addEventListener('click', () => {
  index = (index + 1) % rounds.length
  deal()
})
change.hidden = false
deal()
