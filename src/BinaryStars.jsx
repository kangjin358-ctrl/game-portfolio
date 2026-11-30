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
    tools: "Unity",
    description: chinese
      ? "同屏双人合作，共享一条命。玩家可以拉近或推开搭档，也能对关卡锚点使用同样的能力，让自己的角色腾跃。两人需要配合才能通关。"
      : "Two players share a screen and one life. Pull your partner closer or push them away. Use the same actions on level anchors to launch your own character, and coordinate to reach the finish together.",
    contributions: chinese
      ? ["制作角色美术与动画", "制作关卡美术素材", "设计早期界面概念，最终版本未采用"]
      : ["Created character artwork and animations.", "Produced level art assets.", "Designed early UI concepts that were cut from the final build."],
    teamLabel: chinese ? "团队分工与联系" : "Team contributions & contact",
    team: [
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
        heading: chinese ? "设计参考" : "Design references",
        items: [
          ["forest-temple.png", "Fireboy and Watergirl: The Forest Temple"],
          ["unravel-two.jpg", "Unravel Two"],
          ["dead-cells.jpg", "Dead Cells"],
          ["hollow-knight.jpg", "Hollow Knight"],
        ],
      },
      {
        heading: chinese ? "角色动画与美术贡献" : "Character animation and art contribution",
        items: [
          ["art.png", chinese ? "美术贡献总览" : "Art contribution overview"],
          ["animation.png", chinese ? "第二版角色动画" : "V2 character animation"],
        ],
      },
      ...[1, 2, 3].map(version => ({
        heading: chinese ? `第 ${version} 轮美术草图` : `Pencil studies · V${version}`,
        items: [
          [`v${version}-characters.png`, chinese ? "角色" : "Characters"],
          [`v${version}-backgrounds.png`, chinese ? "场景背景" : "Backgrounds"],
          [`v${version}-components.png`, chinese ? "关卡组件" : "Level components"],
        ],
      })),
      {
        heading: chinese ? "原始作品集排版" : "Original portfolio boards",
        items: [
          ["board.png", chinese ? "项目排版稿" : "Portfolio draft"],
          ["poster.png", chinese ? "项目海报" : "Project poster"],
        ],
      },
    ],
  }
}

export function BinaryStarsCaseStudy({ project, assetPath }) {
  return (
    <div className="case-study">
      <section className="team-contributions">
        <h3>{project.teamLabel}</h3>
        <div className="case-grid">
          {project.team.map(({ name, role, contribution, email }) => (
            <article key={email}>
              <span className="credit-role">{role}</span>
              <h4>{name}</h4>
              <p>{contribution}</p>
              <a style={{ overflowWrap: "anywhere", color: "inherit" }} href={`mailto:${email}`}>{email}</a>
            </article>
          ))}
        </div>
      </section>
      {project.sections.map(({ heading, items }) => (
        <section key={heading}>
          <h3>{heading}</h3>
          <div className="case-image-grid">
            {items.map(([file, label]) => {
              const src = assetPath(`/binary-stars/${file}`)
              return (
                <figure className="case-image" key={file}>
                  <a href={src} target="_blank" rel="noreferrer">
                    <img src={src} alt={label} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{label}</figcaption>
                </figure>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
