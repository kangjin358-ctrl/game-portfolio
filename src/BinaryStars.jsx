const videos = {
  gameplay: "https://youtu.be/ANIkwfPfcKQ",
  detail: "https://youtu.be/9kNwXgHKpcw",
}

const figmaPortfolio = "https://www.figma.com/design/Kz078osXlaRYe1DS7l7FeH/?node-id=975-75"

const actionLoops = {
  "action-v1-idle.png": { frames: 3, width: 146, height: 156, duration: 0.75 },
  "action-v1-run.png": { frames: 8, width: 396, height: 156, duration: 0.8 },
  "action-v2-idle.png": { frames: 2, width: 138, height: 168, duration: 0.7 },
  "action-v2-run.png": { frames: 4, width: 274, height: 168, duration: 0.5 },
  "action-v2-jump.png": { frames: 1, width: 66, height: 168 },
  "action-v2-fall.png": { frames: 1, width: 66, height: 168 },
}

export function binaryStarsProject(lang) {
  const chinese = lang === "zh"
  return {
    id: "binary-stars",
    title: "BINARY STARS",
    cover: "/binary-stars/cover-textless.png",
    video: videos.gameplay,
    detailVideo: videos.detail,
    portfolioHeading: chinese ? "Figma 作品集排版" : "Figma portfolio layout",
    portfolioLink: chinese ? "在 Figma 打开原始排版 ↗" : "Open the original layout in Figma ↗",
    portfolioHint: chinese ? "点击排版图查看原尺寸。" : "Click a board to view it full size.",
    portfolioBoards: [
      ["portfolio-01-overview.png", chinese ? "项目概览" : "Project overview"],
      ["portfolio-02-inspiration.png", chinese ? "灵感与参考" : "Inspiration & references"],
      ["portfolio-03-mechanics.png", chinese ? "游戏机制与流程" : "Game mechanics & flow"],
      ["portfolio-04-art.png", chinese ? "美术贡献" : "Art contribution"],
      ["portfolio-05-playtesting.png", chinese ? "试玩与反馈" : "Playtesting & feedback"],
    ],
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
        items: [["chapter-1-gameplay.png", chinese ? "第一章实机 · 红蓝角色与屋顶平台" : "Chapter 1 gameplay · Two players on the rooftop"]],
        body: chinese
          ? "BINARY STARS 是一款为 Game Jam 制作的同屏双人平台游戏。两名玩家分别控制红、蓝角色，共享一条生命。城市屋顶之间的落差与间隙，让两人必须把彼此的站位纳入每次移动的计划。"
          : "BINARY STARS is a same-screen co-op platformer made for a game jam. Players control the red and blue characters and share one life. Gaps and changes in height across the city rooftops make each player's position part of the other's route.",
      },
      {
        heading: chinese ? "游戏机制" : "Game mechanics",
        items: [
          ["Chapter01-anchor.png", chinese ? "固定锚点的作用范围" : "A fixed anchor and its interaction range"],
          ["Chapter01-interactives.png", chinese ? "按钮、机关平台和存档点" : "Button, moving platforms, and checkpoint"],
        ],
        body: chinese
          ? "推与拉是核心操作。对搭档使用时，可以把对方拉近或推远，帮他们调整位置。对固定锚点使用时，移动的是自己的角色，可以借力跃过平台间隙。两人共享生命，因此需要先确认对方站稳，再执行有风险的移动。"
          : "Push and pull are the core actions. Target your partner to bring them closer or send them farther away. Target a fixed anchor to launch your own character across a gap. With one shared life, both players need to check each other's position before attempting a risky move.",
      },
      {
        heading: chinese ? "游戏流程" : "Gameplay flow",
        fullWidth: true,
        items: [["chapter-1-overview.png", chinese ? "第一章全景" : "Chapter 1 level overview", chinese ? "从起始平台观察锚点、机关平台、存档点与出口的相对位置。" : "The overview shows how the starting platform, anchors, moving platforms, checkpoint, and exit relate to one another."]],
        body: chinese
          ? "观察前方平台和锚点 → 商量谁先行动 → 用推拉移动搭档，或借锚点完成跳跃 → 两人在下一处平台会合 → 一起到达终点。"
          : "Read the platforms and anchors ahead → decide who moves first → push or pull your partner, or launch from an anchor → regroup on the next platform → reach the finish together.",
      },
      {
        heading: chinese ? "游戏灵感" : "Game inspiration",
        referenceGallery: true,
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
        heading: chinese ? "美术迭代" : "Art iterations",
        body: chinese
          ? "从角色轮廓和配色的迭代，到 Unity 中的成品角色动画。"
          : "From character silhouette and colour iterations to the production animations in Unity.",
      },
      ...[1, 2].map(version => ({
        heading: chinese ? `V${version} 角色动作` : `V${version} character animations`,
        body: chinese ? "待机和跑步循环播放，点击可查看原始帧序列。" : "Idle and run loop automatically. Click a preview to inspect the original frames.",
        items: [
          ["idle", "待机", "Idle"],
          ["run", "跑步", "Run"],
          ...(version === 2 ? [["jump", "跳跃", "Jump"], ["fall", "下落", "Fall"]] : []),
        ].map(([action, zh, en]) => {
          const file = `action-v${version}-${action}.png`
          const name = chinese ? zh : en
          const frames = actionLoops[file].frames
          return [file, chinese ? `${name} · ${frames} 帧` : `${name} · ${frames} ${frames === 1 ? "frame" : "frames"}`]
        }),
      })),
      {
        heading: chinese ? "成品角色动画" : "Production character animations",
        body: chinese
          ? "以 Unity 导出的红蓝角色透明帧制作循环预览。跳跃和下落展示姿势，实际位移由游戏控制。"
          : "Looping previews use the original transparent Unity sprites for both players. Jump and fall show the poses, while the game controls movement.",
        items: [
          ["animation-idle.gif", chinese ? "待机 · 4 帧" : "Idle · 4 frames"],
          ["animation-run.gif", chinese ? "跑步 · 8 帧" : "Run · 8 frames"],
          ["animation-jump.gif", chinese ? "跳跃 · 2 帧" : "Jump · 2 frames"],
          ["animation-fall.gif", chinese ? "下落 · 2 帧" : "Fall · 2 frames"],
        ],
      },
      {
        heading: chinese ? "关卡组件" : "Level components",
        compact: true,
        body: chinese
          ? "屋顶路线由平台、栏杆和管道组成。固定锚点、按钮、红色机关平台、存档灯柱和出口门框各自承担不同的交互功能。"
          : "Platforms, railings, and pipes form the rooftop environment. Anchors, buttons, red moving platforms, checkpoints, and exit doors each serve a distinct gameplay purpose.",
        comparison: true,
        items: [
          ["foreground_platform.png", chinese ? "屋顶平台" : "Rooftop platform"],
          ["foreground_railing.png", chinese ? "栏杆" : "Railing"],
          ["foreground_pipe.png", chinese ? "管道" : "Pipe"],
          ["anchor.png", chinese ? "固定锚点" : "Fixed anchor"],
          ["interactive_button-pressed.png", chinese ? "按钮按下状态" : "Pressed button"],
          ["interactive_red-platform.png", chinese ? "红色机关平台" : "Red moving platform"],
          ["interactive_checkpoint.png", chinese ? "存档灯柱" : "Checkpoint lamp"],
          ["interactive_exit-door.png", chinese ? "出口门框" : "Exit door"],
        ],
      },
      {
        heading: chinese ? "成品美术与实机效果" : "Production art and gameplay captures",
        compact: true,
        body: chinese
          ? "红蓝角色动画、城市前景组件和交互物件已导入 Unity。第一章截图展示了固定锚点、按钮、红色机关平台与存档灯柱，第二章截图展示场景整体效果。"
          : "The red and blue character animations, foreground art, and interactive props were integrated into Unity. Chapter 1 captures show the anchor, button, red moving platform, and checkpoint lamp. Chapter 2 shows the wider environment.",
        items: [
          ["Chapter02-applied.png", chinese ? "第二章实机 · 城市场景" : "Chapter 2 capture · City environment"],
        ],
      },
    ],
  }
}

export function BinaryStarsCaseStudy({ project, assetPath }) {
  return (
    <div className="case-study binary-case-study">
      {project.sections.map(({ heading, body, items, fullWidth, comparison, compact, referenceGallery }) => (
        <section key={heading}>
          <h3>{heading}</h3>
          {body && <p className="binary-case-copy">{body}</p>}
          {items && <div className={fullWidth ? "binary-case-board" : `case-image-grid${comparison ? " binary-iteration-grid" : ""}${compact ? " binary-compact-grid" : ""}${referenceGallery ? " binary-reference-grid" : ""}`}>
            {items.map(([file, label, note]) => {
              const src = assetPath(`/binary-stars/${file}`)
              const loop = actionLoops[file]
              return (
                <figure className={`case-image${file.startsWith("chapter-1-gameplay") ? " binary-focus-shot" : ""}${file === "Chapter02-applied.png" ? " binary-wide-shot" : ""}`} key={file}>
                  {loop ? (
                    <a href={src} target="_blank" rel="noreferrer" aria-label={label}>
                      <div className="binary-action-panel">
                        {[0, 100].map(row => (
                          <div key={row} className={loop.frames > 1 ? "binary-action-loop" : "binary-action-pose"} style={{
                            "--sprite-row": `${row}%`,
                            "--sprite-width": `${104 * loop.width / (loop.frames * loop.height)}cqw`,
                            aspectRatio: `${loop.width / loop.frames} / ${loop.height / 2}`,
                            backgroundImage: `url("${src}")`,
                            backgroundSize: `${loop.frames * 100}% 200%`,
                            animationTimingFunction: loop.frames > 1 ? `steps(${loop.frames}, jump-none)` : undefined,
                            animationDuration: loop.duration ? `${loop.duration}s` : undefined,
                          }} />
                        ))}
                      </div>
                    </a>
                  ) : file.endsWith(".gif") ? (
                    <div className="binary-animation-preview">
                      <img src={src} alt={label} loading="lazy" decoding="async" />
                    </div>
                  ) : (
                    <a href={src} target="_blank" rel="noreferrer">
                      <img className={file.startsWith("idle-v") ? "binary-pixel-preview" : undefined} src={src} alt={label} loading="lazy" decoding="async" />
                    </a>
                  )}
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
      <section className="nexus-boards" aria-label={project.portfolioHeading}>
        <div className="nexus-boards-heading">
          <span className="kicker">{project.portfolioHeading}</span>
          <p>{project.portfolioHint}</p>
        </div>
        {project.portfolioBoards.map(([file, label]) => {
          const src = assetPath(`/binary-stars/${file}`)
          return (
            <figure key={file}>
              <a href={src} target="_blank" rel="noreferrer">
                <img src={src} alt={label} loading="lazy" decoding="async" />
              </a>
              <figcaption>{label}</figcaption>
            </figure>
          )
        })}
        <a href={figmaPortfolio} target="_blank" rel="noreferrer">{project.portfolioLink}</a>
      </section>
    </div>
  )
}
