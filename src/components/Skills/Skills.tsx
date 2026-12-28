import type { SkillGroup } from "../../types";
import "./Skills.css";

interface SkillGroupsProp {
  skillGroups: SkillGroup[];
}

export function Skills({ skillGroups }: SkillGroupsProp) {
  return (
    <section className="skills" id="skills">
      <h2 className="skills__title">Skills</h2>
      <ul className="skills__groups">
        {skillGroups.map((group) => (
          <li className="skills__group" key={group.category}>
            <h3 className="skills__category">{group.category}</h3>
            <ul className="skills__items">
              {group.items.map((item) => (
                <li className="skills__item" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
