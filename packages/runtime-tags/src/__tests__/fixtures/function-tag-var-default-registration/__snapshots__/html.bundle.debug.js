// template.marko
const updateText = $updateText;
function $updateText(ev) {
	ev.target.textContent = "after";
}
_resume("__tests__/template.marko/fn/$updateText#0", $updateText);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const { onClick: $onClick } = {};
	const onClick = void 0 !== $onClick ? $onClick : updateText;
	_html(`<button>before</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/onClick#1");
	_scope($scope0_id, { onClick }, "__tests__/template.marko", 0, { onClick: "6:3" });
}, 1);
