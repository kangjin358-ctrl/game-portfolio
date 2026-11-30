const videos = {
  gameplay: "",
  detail: "",
}

export function binaryStarsProject(lang) {
  const chinese = lang === "zh"
  return {
    id: "binary-stars",
    title: "BINARY STARS",
    cover: "/binary-stars/cover-textless.png",
    video: videos.gameplay,
    detailVideo: videos.detail,
    type: chinese ? "双人合作平台游戏 · Game Jam" : "Two-player co-op platformer · Game Jam",
    role: chinese ? "角色美术、动画与关卡素材" : "Character Art, Animation & Level Assets",
    tools: "Unity · Figma · Procreate",
    description: chinese
      ? "同屏双人合作，共享一条命。玩家可以拉近或推开搭档，也能对关卡锚点使用同样的能力，让自己的角色腾跃。两人需要配合才能通关。"
      : "Two players share a screen and one life. Pull your partner closer or push them away. Use the same actions on level anchors to launch your own character, and coordinate to reach the finish together.",
    contributions: chinese
      ? ["制作角色美术与动画", "制作关卡美术素材", "设计早期界面概念，最终版本未采用"]
      : ["Created character artwork and animations.", "Produced level art assets.", "Designed early UI concepts that were cut from the final build."],
    teamContributions: [
      {
        name: "Jin Kang",
        role: chinese ? "游戏美术" : "Game Art",
        contribution: chinese ? "制作角色美术、角色动画和关卡美术素材。" : "Created the character artwork, character animations, and level art assets.",
        email: "m13701714139@163.com",
      },
      {
        name: "Yu HuaiGu",
        role: chinese ? "游戏策划与关卡设计" : "Game & Level Design",
        contribution: chinese ? "负责双人合作玩法的设计，以及关卡布局与挑战设计。" : "Designed the two-player co-op gameplay, level layouts, and challenges.",
        email: "paddy521@qq.com",
      },
      {
        name: "Lyu Pinyi",
        role: chinese ? "游戏开发与前端" : "Game Development & Front End",
        contribution: chinese ? "负责游戏功能的开发，以及前端界面和交互的实现。" : "Implemented game functionality, front-end interfaces, and interactions.",
        email: "lvpinyitony@163.com",
      },
    ],
    sections: [
      {
        heading: chinese ? "游戏介绍" : "Game overview",
        fullWidth: true,
        items: [["cover-textless.png", chinese ? "红、蓝角色与城市屋顶" : "The red and blue characters on the city rooftops"]],
        body: chinese
          ? "BINARY STARS 是一款为 Game Jam 制作的同屏双人平台游戏。两名玩家分别控制红、蓝角色，共享一条生命。城市屋顶之间的落差与间隙，让两人必须把彼此的站位纳入每次移动的计划。"
          : "BINARY STARS is a same-screen co-op platformer made for a game jam. Players control the red and blue characters and share one life. Gaps and changes in height across the city rooftops make each player's position part of the other's route.",
      },
      {
        heading: chinese ? "游戏机制" : "Game mechanics",
        body: chinese
          ? "推与拉是核心操作。对搭档使用时，可以把对方拉近或推远，帮他们调整位置。对固定锚点使用时，移动的是自己的角色，可以借力跃过平台间隙。两人共享生命，因此需要先确认对方站稳，再执行有风险的移动。"
          : "Push and pull are the core actions. Target your partner to bring them closer or send them farther away. Target a fixed anchor to launch your own character across a gap. With one shared life, both players need to check each other's position before attempting a risky move.",
      },
      {
        heading: chinese ? "游戏流程" : "Gameplay flow",
        body: chinese
          ? "观察前方平台和锚点 → 商量谁先行动 → 用推拉移动搭档，或借锚点完成跳跃 → 两人在下一处平台会合 → 一起到达终点。"
          : "Read the platforms and anchors ahead → decide who moves first → push or pull your partner, or launch from an anchor → regroup on the next platform → reach the finish together.",
      },
      {
        heading: chinese ? "游戏灵感" : "Game inspiration",
        body: chinese
          ? "《森林冰火人》的颜色区分让两名玩家容易辨认各自的角色。《毛线小精灵 2》用一根线把搭档变成可以借力的支点，启发了角色间的推拉配合。美术参考了《死亡细胞》清晰的平台轮廓，以及《空洞骑士》泪水之城的冷色光线与层叠建筑。"
          : "Fireboy and Watergirl uses colour to distinguish the two players, while Unravel Two turns a partner into an anchor through its shared thread. For the city artwork, Dead Cells informed the clear platform silhouettes, and Hollow Knight's City of Tears informed the cool lighting and layered architecture.",
        items: [
          ["forest-temple.png", "Fireboy and Watergirl: The Forest Temple", chinese ? "用颜色提示两位玩家各自的路线与任务。" : "Colour coding gives each player a distinct route and job."],
          ["unravel-two.jpg", "Unravel Two", chinese ? "共享线绳让两位玩家轮流成为对方的支点。" : "The shared thread lets either player anchor the other."],
          ["dead-cells.jpg", "Dead Cells", chinese ? "前景平台与远处建筑分层，帮助玩家辨认落脚点。" : "Distinct foreground edges separate safe footing from the skyline."],
          ["hollow-knight.jpg", "Hollow Knight", chinese ? "冷色灯光和层叠建筑衬出角色轮廓。" : "Cool lighting and layered buildings frame the character silhouette."],
        ],
      },
      {
        heading: chinese ? "角色动画与美术贡献" : "Character animation and art contribution",
        body: chinese
          ? "用红蓝配色区分两个角色，让玩家在深色背景上能快速找到自己和搭档。三轮草图分别探索了角色轮廓、屋顶背景和平台组件，下面保留了第三轮草图和第二版角色动画。"
          : "Red and blue silhouettes help players track themselves and their partner against the dark city. Three rounds of pencil studies explored character shapes, rooftop backgrounds, and platform components. The gallery shows the third round alongside the second character animation pass.",
        items: [
          ["animation.png", chinese ? "第二版角色动画" : "V2 character animation", chinese ? "角色动作以连续帧展示，便于对照动作变化。" : "The frame sequence shows how the character pose changes through the animation."],
          ["v3-characters.png", chinese ? "角色草图" : "Character studies", chinese ? "用头部造型与轮廓区分两个角色。" : "Head shapes and silhouettes distinguish the two characters."],
          ["v3-backgrounds.png", chinese ? "场景草图" : "Background studies", chinese ? "用远近建筑层次探索屋顶关卡的城市背景。" : "Building layers explore depth behind the rooftop play space."],
          ["v3-components.png", chinese ? "平台组件草图" : "Platform component studies", chinese ? "整理构成屋顶关卡的平台和场景组件。" : "The studies document the platforms and props that make up the rooftops."],
        ],
      },
      {
        heading: chinese ? "Figma 作品集排版" : "Figma portfolio layout",
        body: chinese ? "原稿把玩法概览、个人贡献和团队名单集中在一页。" : "The original board brings the gameplay overview, individual contributions, and team credits together on one page.",
        boardLink: chinese ? "查看 Figma 排版稿原图 ↗" : "View the original Figma layout ↗",
      },
    ],
  }
}

export function BinaryStarsCaseStudy({ project, assetPath }) {
  return (
    <div className="case-study binary-case-study">
      {project.sections.map(({ heading, body, items, fullWidth, boardLink }) => (
        <section key={heading}>
          <h3>{heading}</h3>
          {body && <p className="binary-case-copy">{body}</p>}
          {boardLink && <p><a href={assetPath("/binary-stars/board.png")} target="_blank" rel="noreferrer">{boardLink}</a></p>}
          {items && <div className={fullWidth ? "binary-case-board" : "case-image-grid"}>
            {items.map(([file, label, note]) => {
              const src = assetPath(`/binary-stars/${file}`)
              return (
                <figure className="case-image" key={file}>
                  <a href={src} target="_blank" rel="noreferrer">
                    <img src={src} alt={label} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>
                    <strong>{label}</strong>
                    {note && <p className="binary-figure-note">{note}</p>}
                  </figcaption>
                </figure>
              )
            })}
          </div>}
        </section>
      ))}
    </div>
  )
}
