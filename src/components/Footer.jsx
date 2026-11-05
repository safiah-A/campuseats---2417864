function Footer() {
  //custom component start with capital letter
  return (
    //React use className to assign CSS classes
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} CampusEats &middot; BICS 3301, IIUM
      </p>
    </footer>
  );
}

export default Footer;
//{} ==> telling React: "Pause reading this as HTML text, and run the JavaScript inside here instead!"
// can pass var, state, math,expression,function calls, method, ternary operators,looping to render item (ada li key?)
// dan event onClick={minusQuanty}
//// ✅ CORRECT: Print the specific property
//<p>{user.name}</p>
