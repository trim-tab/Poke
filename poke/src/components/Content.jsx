<>
  <div className="container">
    <div className="flex">
      <Auth />
      {/* <p>left: {typeColor}</p>{' '} */}
      <img className="pokemonLogo" src={img02} alt="pokemon" width="250px" height="92px"></img>
      <ul className="list-group list-group-horizontal ">
        <li onClick={handleLeftClick} className="list-group-item">
          <Pokemon
            typeColor={typeColor}
            onColorChange={handleColorChange}
            onLastColorChange={handleLastColorChange}
          />
        </li>
        <li className="list-group-item">
          <PieChart
            leftKey={leftKey}
            rightKey={rightKey}
            typeColor={typeColor}
            lastTypeColor={lastTypeColor}
            lefty={lefty}
            righty={righty}
            lastClickLeft={lastClickedLeft}
          />
        </li>
        <li onClick={handleRightClick} className="list-group-item">
          <Pokemon
            typeColor={typeColor}
            onColorChange={handleColorChange}
            onLastColorChange={handleLastColorChange}
          />
        </li>
      </ul>
    </div>
  </div>
</>;
