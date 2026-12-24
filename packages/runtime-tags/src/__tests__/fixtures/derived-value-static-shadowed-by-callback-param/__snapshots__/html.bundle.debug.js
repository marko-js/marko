// template.marko
const sizes = {
	s: "Small",
	l: "Large"
};
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let size = "s";
	const label = sizes[size];
	_html(`<button>Grow</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", ["Small", "Large"].map((sizes) => sizes === label ? `[${sizes}]` : sizes).join(" "))}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
